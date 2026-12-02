/* CĐS Academy — e-learning engine (no dependencies) */
(function () {
  'use strict';
  var C = window.COURSE;
  var KEY = 'cds-elearning-v1';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- state ---------- */
  function today() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function fresh() { return { start: today(), ses: {}, gates: {}, journal: [], check: {} }; }
  function load() { try { var v = JSON.parse(localStorage.getItem(KEY)); if (v && v.ses) return v; } catch (e) {} return fresh(); }
  var S = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function ses(id) { return S.ses[id] || (S.ses[id] = { read: {}, crit: {}, practice: '' }); }
  function gate(w) { return S.gates[w] || (S.gates[w] = { attempts: [], k: null, s: null, t: null, draft: { cov: {}, scn: '', rate: {}, topic: '', draw: null } }); }

  /* ---------- helpers on course ---------- */
  var SES = C.sessions;
  Object.keys(C.deep || {}).forEach(function (k) { var d = C.deep[k]; if (SES[k] && d && d.length) { SES[k].recap = SES[k].theory; SES[k].theory = d; } });
  var IDS = Object.keys(SES).map(Number).sort(function (a, b) { return a - b; });
  function weekOf(w) { return C.weeks.filter(function (x) { return x.n === w; })[0]; }
  function gateSession(w) { return weekOf(w).sessions.filter(function (i) { return SES[i].gate; })[0]; }
  function gateCfg(w) { return C.gates[w]; }
  function gateParts(w) { var g = gateCfg(w); return g.scn ? ['k', 's', 't'] : ['k', 't']; }
  function gatePassed(w) { var g = gate(w); return gateParts(w).every(function (p) { return g[p] && g[p].pass; }); }
  function sessionDone(id) {
    var s = SES[id], st = ses(id);
    if (s.gate) return gatePassed(s.week);
    var read = (s.theory || []).every(function (_, i) { return st.read[i]; });
    var prac = (st.practice || '').trim().length >= 80;
    var quiz = s.baseline ? st.quizBest != null : (st.quizPct != null && st.quizPct >= 0.8);
    return read && prac && quiz;
  }
  function sessionStarted(id) {
    var st = S.ses[id]; var s = SES[id];
    if (s.gate) { var g = S.gates[s.week]; return !!(g && (g.attempts.length || g.s || g.t)); }
    return !!(st && (Object.keys(st.read).length || (st.practice || '').length || st.quizBest != null));
  }
  function doneCount() { return IDS.filter(sessionDone).length; }
  function prevGateOpen(w) { return w <= 1 || gatePassed(w - 1); }
  function hpQ(sid) { return SES[sid].hp; }

  /* ---------- question pools ---------- */
  function qid(sid, i) { return sid + '.' + i; }
  function sessionQs(sid) { return (SES[sid].quiz || []).map(function (q, i) { return mk(q, SES[sid].hp, qid(sid, i)); }); }
  function extraQs(w) { return (C.extra[w] || []).map(function (q, i) { return mk(q, weekOf(w).hp, 'x' + w + '.' + i); }); }
  function mk(q, hp, id) { return { id: id, t: q[0], q: q[1], opts: q[2], a: q[3], why: q[4], hp: hp }; }
  function weekPool(w) {
    var out = [];
    weekOf(w).sessions.forEach(function (sid) { if (!SES[sid].gate && !SES[sid].baseline) out = out.concat(sessionQs(sid)); });
    return out.concat(extraQs(w));
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function prep(q) { var o = shuffle(q.opts.map(function (t, i) { return { t: t, ok: i === q.a }; })); return { id: q.id, t: q.t, q: q.q, o: o, why: q.why, hp: q.hp }; }
  function sampleBalanced(pool, n) {
    var groups = {}; pool.forEach(function (q) { (groups[q.t] = groups[q.t] || []).push(q); });
    var keys = shuffle(Object.keys(groups)); keys.forEach(function (k) { groups[k] = shuffle(groups[k]); });
    var out = [];
    while (out.length < n) { var any = false; for (var i = 0; i < keys.length && out.length < n; i++) { var g = groups[keys[i]]; if (g.length) { out.push(g.shift()); any = true; } } if (!any) break; }
    return shuffle(out);
  }
  function capstoneQs(cfg) {
    var byHp = {}; ['HP1', 'HP2', 'HP3', 'HP4'].forEach(function (h) { byHp[h] = []; });
    IDS.forEach(function (sid) { var s = SES[sid]; if (!s.gate && !s.baseline && !s.review) sessionQs(sid).forEach(function (q) { byHp[q.hp].push(q); }); });
    [1, 2, 3, 4].forEach(function (w) { var h = weekOf(w).hp; if (h && byHp[h]) byHp[h] = byHp[h].concat(extraQs(w)); });
    var out = [], used = {};
    ['HP1', 'HP2', 'HP3', 'HP4'].forEach(function (h) { sampleBalanced(byHp[h], cfg.perHpN).forEach(function (q) { out.push(q); used[q.id] = 1; }); });
    var rest = []; ['HP1', 'HP2', 'HP3', 'HP4'].forEach(function (h) { byHp[h].forEach(function (q) { if (!used[q.id]) rest.push(q); }); });
    out = out.concat(shuffle(rest).slice(0, cfg.n - out.length));
    return shuffle(out);
  }

  /* ---------- quiz component ---------- */
  var QZ = {};
  function newQuiz(key, qs) { QZ[key] = { qs: qs.map(prep), done: false }; }
  function quizHTML(key) {
    var z = QZ[key]; if (!z) return '';
    return z.qs.map(function (q, i) {
      return '<div class="q" data-qi="' + i + '"><div class="tag">Câu ' + (i + 1) + ' · ' + esc(q.t) + '</div><div class="qt">' + esc(q.q) + '</div>' +
        q.o.map(function (o, j) { return '<label><input type="radio" name="' + key + '-' + i + '" value="' + j + '"> <span>' + esc(o.t) + '</span></label>'; }).join('') +
        '<div class="why hide"></div></div>';
    }).join('');
  }
  function gradeQuiz(key, root) {
    var z = QZ[key], raw = 0, per = {}, unanswered = 0;
    z.qs.forEach(function (q, i) {
      var box = $('[data-qi="' + i + '"]', root); var chosen = $('input:checked', box);
      per[q.hp] = per[q.hp] || { raw: 0, tot: 0 }; per[q.hp].tot++;
      if (!chosen) unanswered++;
      var ci = chosen ? +chosen.value : -1; var ok = ci >= 0 && q.o[ci].ok;
      if (ok) { raw++; per[q.hp].raw++; }
      $$('label', box).forEach(function (lb, j) { var inp = $('input', lb); inp.disabled = true; if (q.o[j].ok) lb.classList.add('right'); else if (j === ci) lb.classList.add('wrong'); });
      var w = $('.why', box); w.classList.remove('hide'); w.innerHTML = (ok ? '<b style="color:var(--ok)">Đúng.</b> ' : '<b style="color:var(--bad)">' + (ci < 0 ? 'Chưa trả lời.' : 'Sai.') + '</b> ') + esc(q.why);
    });
    z.done = true;
    return { raw: raw, tot: z.qs.length, per: per, unanswered: unanswered };
  }

  /* ---------- timers ---------- */
  var TIMERS = {};
  function clearTimers() { Object.keys(TIMERS).forEach(function (k) { clearInterval(TIMERS[k].iv); }); TIMERS = {}; }
  function fmt(sec) { sec = Math.max(0, Math.round(sec)); var m = Math.floor(sec / 60), s = sec % 60; return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0'); }
  function timerHTML(id, secs, label) {
    return '<div class="row"><span class="timer" id="tm-' + id + '">' + fmt(secs) + '</span><button class="sec" data-a="tstart" data-id="' + id + '" data-s="' + secs + '">▶ Bắt đầu</button><button class="sec" data-a="tstop" data-id="' + id + '">⏸ Dừng</button><button class="sec" data-a="treset" data-id="' + id + '" data-s="' + secs + '">↺ Đặt lại</button>' + (label ? '<span class="meta">' + esc(label) + '</span>' : '') + '</div>';
  }
  function tstart(id, secs) {
    var el = $('#tm-' + id); if (!el) return;
    var t = TIMERS[id] || (TIMERS[id] = { left: secs });
    if (t.iv) return;
    t.iv = setInterval(function () { t.left--; el.textContent = fmt(t.left); el.classList.toggle('low', t.left <= 60); if (t.left <= 0) { clearInterval(t.iv); t.iv = null; el.textContent = '00:00'; el.classList.add('low'); } }, 1000);
  }

  /* ---------- layout / nav ---------- */
  function renderSide(route) {
    var q = ($('#sideQ') && $('#sideQ').value) || '';
    var h = '<input id="sideQ" class="search" type="search" placeholder="Tìm buổi học / chuyên đề…" value="' + esc(q) + '">';
    h += '<a href="#/" class="' + (route === '/' ? 'active' : '') + '"><span class="st">🏠</span><span class="nm">Tổng quan & tiến độ</span></a>';
    h += '<a href="#/plan" class="' + (route === '/plan' ? 'active' : '') + '"><span class="st">📅</span><span class="nm">Lịch 20 buổi</span></a>';
    C.weeks.forEach(function (w) {
      var done = w.sessions.filter(sessionDone).length;
      h += '<div class="wk"><span>Tuần ' + w.n + ' — ' + esc(w.short) + '</span><small>' + done + '/' + w.sessions.length + '</small></div>';
      w.sessions.forEach(function (sid) {
        var s = SES[sid];
        var text = ('buổi ' + sid + ' ' + s.title + ' ' + (s.topics || []).map(function (t) { return t.name; }).join(' ')).toLowerCase();
        if (q && text.indexOf(q.toLowerCase()) < 0) return;
        var ic = sessionDone(sid) ? '✅' : (sessionStarted(sid) ? '◐' : (s.gate ? '⚑' : '○'));
        var lock = !prevGateOpen(w.n) && !sessionDone(sid) ? ' ⚠' : '';
        h += '<a href="#/s/' + sid + '" class="' + (s.gate ? 'gate ' : '') + (route === '/s/' + sid ? 'active' : '') + '"><span class="st">' + ic + '</span><span class="nm">Buổi ' + sid + ' · ' + esc(s.title) + lock + '</span></a>';
      });
    });
    h += '<h4>Công cụ</h4>';
    [['/assess', '🎯', 'Hệ thống đánh giá & rubric'], ['/glossary', '📖', 'Thuật ngữ'], ['/resources', '🔗', 'Tài liệu tham khảo'], ['/checklist', '☑', 'Checklist sẵn sàng đứng lớp'], ['/journal', '📝', 'Nhật ký “5 ý chính”']].forEach(function (x) {
      h += '<a href="#' + x[0] + '" class="' + (route === x[0] ? 'active' : '') + '"><span class="st">' + x[1] + '</span><span class="nm">' + x[2] + '</span></a>';
    });
    var el = $('#side'); el.innerHTML = h;
    var inp = $('#sideQ'); if (inp) { inp.addEventListener('input', function () { var pos = inp.value; renderSide(route); var n = $('#sideQ'); n.focus(); n.setSelectionRange(pos.length, pos.length); }); }
  }
  function updateTop() { var p = Math.round(doneCount() / IDS.length * 100); $('#topBar').style.width = p + '%'; $('#topPct').textContent = p + '%'; }

  /* ---------- pages ---------- */
  function weekdaysBetween(a, b) {
    var d = new Date(a + 'T00:00:00'), e = new Date(b + 'T00:00:00'), n = 0;
    if (e < d) return 0;
    for (; d <= e; d.setDate(d.getDate() + 1)) { var g = d.getDay(); if (g !== 0 && g !== 6) n++; }
    return n;
  }
  function pageHome() {
    var done = doneCount(), sched = Math.min(IDS.length, weekdaysBetween(S.start, today()));
    var next = IDS.filter(function (i) { return !sessionDone(i); })[0];
    var coach;
    if (done >= IDS.length) coach = '<div class="result pass"><h3>Hoàn thành 20/20 buổi</h3>Hãy kiểm tra Checklist sẵn sàng đứng lớp trước khi nhận lịch triển khai thật.</div>';
    else if (sched === 0) coach = '<div class="callout"><b class="t">Chưa tới ngày bắt đầu</b>Ngày bắt đầu của bạn là ' + esc(S.start) + '. Có thể chỉnh bên dưới.</div>';
    else if (done + 1 < sched) coach = '<div class="result fail"><h3>Bạn đang TRỄ tiến độ</h3>Theo lịch (5 buổi/tuần, tính từ ' + esc(S.start) + '), hôm nay lẽ ra phải ở Buổi ' + sched + '. Bạn mới hoàn thành ' + done + ' buổi — chậm ' + (sched - done - 1) + ' buổi. Bù ngay trong cuối tuần; không rút ngắn phần thực hành hay gate.</div>';
    else coach = '<div class="result pass"><h3>Đúng tiến độ</h3>Theo lịch hôm nay là Buổi ' + sched + '. Đã hoàn thành ' + done + ' buổi. Giữ nhịp, đừng chủ quan với Tuần 4.</div>';
    var h = '<h1>' + esc(C.meta.title) + '</h1><p class="meta">' + esc(C.meta.sub) + '</p>' + coach;
    h += '<div class="grid"><div class="card"><div class="stat">' + done + '/20</div>buổi hoàn thành</div>';
    h += '<div class="card"><div class="stat">' + [1, 2, 3, 4].filter(gatePassed).length + '/4</div>gate đã đạt</div>';
    h += '<div class="card"><div class="stat">' + (S.journal || []).length + '</div>mục nhật ký</div></div>';
    if (next) h += '<div class="card"><h3 style="margin-top:0">Buổi tiếp theo</h3><p><b>Buổi ' + next + ' · ' + esc(SES[next].title) + '</b></p><a class="btn" href="#/s/' + next + '">Vào học →</a></div>';
    h += '<h2>Mục tiêu & cách học</h2>' + C.meta.intro;
    h += '<h2>Bốn tuần, bốn gate</h2><div class="grid">' + C.weeks.map(function (w) {
      var g = gatePassed(w.n);
      return '<div class="card"><span class="chip ' + (g ? 'ok' : 'gate') + '">' + (g ? 'Gate đạt' : 'Gate chưa đạt') + '</span><h3 style="margin-top:8px">Tuần ' + w.n + ' · ' + esc(w.short) + '</h3><p class="meta">' + esc(w.goal) + '</p><a href="#/s/' + w.sessions[0] + '">Bắt đầu tuần →</a></div>';
    }).join('') + '</div>';
    h += '<h2>Thiết lập</h2><div class="card"><label>Ngày bắt đầu lộ trình <input type="text" id="startDate" value="' + esc(S.start) + '" placeholder="YYYY-MM-DD" style="max-width:180px"></label><p class="meta">Dùng để tính bạn đang đúng hay trễ tiến độ (chỉ tính thứ 2–6).</p>' +
      '<div class="row"><button class="sec" data-a="export">⬇ Xuất tiến độ (JSON)</button><label class="btn sec">⬆ Nhập tiến độ<input type="file" id="importFile" accept="application/json" class="hide"></label><button class="danger" data-a="reset">Xoá toàn bộ tiến độ</button></div><p class="meta">Tiến độ lưu trong trình duyệt này (localStorage). Hãy xuất file để sao lưu.</p></div>';
    return h;
  }

  function pagePlan() {
    var h = '<h1>Lịch 20 buổi / 4 tuần</h1><p class="meta">⚑ = buổi gate: kiểm tra + dạy thử, bắt buộc đạt trước khi coi tuần đó là hoàn thành.</p>';
    C.weeks.forEach(function (w) {
      h += '<h2>Tuần ' + w.n + ' — ' + esc(w.title) + '</h2><div class="tw"><table><tr><th>Buổi</th><th>Nội dung</th><th>Phân bổ</th><th>Trạng thái</th></tr>';
      w.sessions.forEach(function (sid) {
        var s = SES[sid];
        h += '<tr><td><a href="#/s/' + sid + '">' + sid + (s.gate ? ' ⚑' : '') + '</a></td><td>' + esc(s.title) + '</td><td>' + s.min.map(function (m) { return esc(m[0]) + ' ' + m[1] + "'"; }).join(' · ') + '</td><td>' + (sessionDone(sid) ? '<span class="chip ok">Xong</span>' : sessionStarted(sid) ? '<span class="chip">Đang học</span>' : '<span class="chip">Chưa học</span>') + '</td></tr>';
      });
      h += '</table></div>';
    });
    return h;
  }

  function timeline(s) {
    var tot = s.min.reduce(function (a, m) { return a + m[1]; }, 0);
    var cls = { lt: 0, th: 1, kt: 2, dt: 3, on: 4 };
    return '<div class="timeline">' + s.min.map(function (m) { return '<div class="seg' + (cls[m[2]] != null ? cls[m[2]] : 4) + '" style="flex:' + m[1] + '" title="' + esc(m[0]) + ' ' + m[1] + ' phút">' + esc(m[0]) + ' ' + m[1] + "'" + '</div>'; }).join('') + '</div><p class="meta">Tổng ' + tot + ' phút · <span class="chip">LT = lý thuyết</span> <span class="chip av">TH = thực hành</span> <span class="chip gate">KT = kiểm tra</span></p>';
  }

  function pageSession(id) {
    var s = SES[id]; if (!s) return '<h1>Không tìm thấy buổi học</h1>';
    var w = weekOf(s.week), st = ses(id);
    var h = '<p class="meta"><a href="#/plan">Lịch</a> › Tuần ' + w.n + ' › Buổi ' + id + '</p><h1>Buổi ' + id + ' · ' + esc(s.title) + '</h1><div class="chips"><span class="chip">Tuần ' + w.n + '</span>' + (s.hp ? '<span class="chip av">' + esc(s.hp) + '</span>' : '') + (s.gate ? '<span class="chip gate">⚑ Buổi gate</span>' : '') + '<span id="doneChip" class="chip ok' + (sessionDone(id) ? '' : ' hide') + '">Đã hoàn thành</span></div>';
    if (!prevGateOpen(s.week)) h += '<div class="callout warn"><b class="t">⚠ Gate Tuần ' + (s.week - 1) + ' chưa đạt</b>Lịch vẫn trôi nên bạn được xem nội dung, nhưng tiến độ chính thức của tuần này không được tính cho tới khi ôn lại và vượt gate Tuần ' + (s.week - 1) + ' (<a href="#/s/' + gateSession(s.week - 1) + '">đến buổi gate</a>).</div>';
    h += timeline(s);
    h += '<div class="card" style="margin-top:6px"><b>Đồng hồ buổi học</b>' + timerHTML('ses' + id, 90 * 60, 'Tổng 90 phút') + '</div>';
    if (s.topics && s.topics.length) h += '<h2>Chuyên đề của khách hàng trong buổi này</h2><ul>' + s.topics.map(function (t) { return '<li><b>' + esc(t.code) + '</b> ' + esc(t.name) + '</li>'; }).join('') + '</ul>';
    h += '<h2>Mục tiêu học tập</h2><ul>' + s.obj.map(function (o) { return '<li>' + o + '</li>'; }).join('') + '</ul><p class="meta">Tiêu chuẩn của huấn luyện viên: cuối buổi bạn phải <b>giảng lại được</b> các mục tiêu trên bằng lời của mình, không nhìn tài liệu.</p>';
    if (s.gate) h += pageGateBody(id);
    else {
      if ((s.theory || []).length) {
        var words = s.theory.reduce(function (a, t) { return a + t.h.replace(/<[^>]+>/g, ' ').split(/\s+/).length; }, 0);
        h += '<h2>Lý thuyết<span class="rt">≈ ' + Math.max(5, Math.round(words / 170)) + ' phút đọc kỹ · ' + s.theory.length + ' mục</span></h2>';
        if (s.theory.length > 2) h += '<div class="toc"><b>Mục lục</b>' + s.theory.map(function (t, i) { return '<a href="#" data-a="goto" data-i="' + i + '">' + (i + 1) + '. ' + esc(t.t) + '</a>'; }).join('') + '</div><div class="row"><button class="sec" data-a="toggleall">Mở / thu gọn tất cả</button></div>';
        h += s.theory.map(function (t, i) {
          return '<details class="sec ' + (st.read[i] ? 'read' : '') + '" id="th' + i + '"' + (i === 0 ? ' open' : '') + '><summary>' + (i + 1) + '. ' + esc(t.t) + '<span class="rd">' + (st.read[i] ? '✓ đã đọc' : '') + '</span></summary><div class="body">' + t.h + '<label class="check"><input type="checkbox" data-a="read" data-i="' + i + '"' + (st.read[i] ? ' checked' : '') + '> <span>Tôi đã đọc, hiểu và có thể giảng lại mục này.</span></label></div></details>';
        }).join('');
        if (s.recap && s.recap.length) h += '<details class="sec"><summary>⚡ Phiếu ôn nhanh (bản rút gọn, dùng để ôn trước khi thi)</summary><div class="body">' + s.recap.map(function (t) { return '<h3>' + esc(t.t) + '</h3>' + t.h; }).join('') + '</div></details>';
      }
      if (s.practice) {
        var p = s.practice;
        h += '<h2>Thực hành</h2><div class="card"><h3 style="margin-top:0">' + esc(p.title) + '</h3>' + p.brief + '<ol>' + p.steps.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol><p><b>Sản phẩm nộp:</b> ' + p.deliver + '</p>' +
          '<textarea id="practiceTx" placeholder="Viết bài thực hành của bạn tại đây (tự động lưu). Tối thiểu 80 ký tự mới tính hoàn thành.">' + esc(st.practice || '') + '</textarea><p class="meta" id="practiceCount"></p>' +
          '<h4>Tự chấm theo tiêu chí (phải đạt đủ trước khi sang buổi sau)</h4>' + p.criteria.map(function (c, i) { return '<label class="check"><input type="checkbox" data-a="crit" data-i="' + i + '"' + (st.crit[i] ? ' checked' : '') + '> <span>' + c + '</span></label>'; }).join('') + '</div>';
      }
      h += '<h2>' + (s.baseline ? 'Bài tự đánh giá đầu vào (baseline)' : s.review ? 'Bài ôn tập tổng hợp HP1 + HP2' : 'Quiz cuối buổi') + '</h2><div class="card">';
      if (s.baseline) h += '<p>Không tính đạt/trượt. Làm nghiêm túc và <b>không tra cứu</b> để có baseline thật, rồi ghi mục tiêu cá nhân hoá ở phần Thực hành.</p>';
      else h += '<p>Ngưỡng “theo kịp”: <b>≥ 80%</b> số câu đúng. Có thể làm lại nhiều lần (câu và thứ tự đáp án được xáo).</p>';
      var key = 'ses' + id;
      if (!QZ[key]) newQuiz(key, s.review ? sampleBalanced(weekPoolMulti(s.reviewWeeks), s.reviewN || 10) : sessionQs(id));
      h += '<div id="quizBox">' + quizHTML(key) + '</div><div class="row"><button data-a="qsubmit" data-key="' + key + '">Nộp bài</button><button class="sec" data-a="qretry" data-key="' + key + '">Làm lại (đề mới)</button></div><div id="quizRes"></div>';
      if (st.quizBest != null) h += '<p class="meta">Điểm tốt nhất: ' + st.quizBest + '/' + st.quizTot + ' (' + Math.round(st.quizPct * 100) + '%)</p>';
      h += '</div>';
    }
    if ((s.home || []).length) h += '<h2>Tự học ngoài giờ (bắt buộc)</h2><ul>' + s.home.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><p class="meta">Quy tắc: 30–45 phút ôn chủ động mỗi ngày + ghi 5 ý chính vào <a href="#/journal">nhật ký</a>.</p>';
    h += '<div class="nav2">' + (id > 1 ? '<a class="btn sec" href="#/s/' + (id - 1) + '">← Buổi ' + (id - 1) + '</a>' : '<span></span>') + (id < IDS.length ? '<a class="btn" href="#/s/' + (id + 1) + '">Buổi ' + (id + 1) + ' →</a>' : '') + '</div>';
    return h;
  }
  function weekPoolMulti(ws) { var o = []; ws.forEach(function (w) { o = o.concat(weekPool(w)); }); return o; }

  /* ---------- gate ---------- */
  var EX = null;
  function pageGateBody(id) {
    var s = SES[id], w = s.week, cfg = gateCfg(w), g = gate(w), isCap = !!cfg.capstone;
    var h = '';
    h += '<div id="gateBanner">' + gateBannerHTML(w) + '</div>';
    h += '<div class="callout warn"><b class="t">Điều kiện đạt</b>' + cfg.rule + '</div>';
    if (s.theory && s.theory.length) h += '<h2>Ôn nhanh trước khi thi</h2>' + s.theory.map(function (t) { return '<details class="sec"><summary>' + esc(t.t) + '</summary><div class="body">' + t.h + '</div></details>'; }).join('');
    h += '<h2>Phần A — Bài kiểm tra kiến thức (' + cfg.n + ' câu, ' + cfg.minutes + ' phút)</h2><div class="card" id="examBox">';
    if (EX && EX.w === w && !EX.done) h += examLive();
    else {
      h += '<p>Làm một lần liền mạch, <b>không mở tài liệu</b>. Hết giờ hệ thống tự nộp. Đề lấy cân bằng theo chuyên đề và xáo mỗi lần.</p><button data-a="exstart" data-w="' + w + '">▶ Bắt đầu làm bài</button>';
      if (g.attempts.length) h += '<h4>Lịch sử</h4><ul>' + g.attempts.map(function (a) { return '<li>' + esc(a.date) + ' — ' + a.raw + '/' + a.tot + ' (' + Math.round(a.raw / a.tot * 100) + '%) ' + (a.pass ? '✅' : '❌') + '</li>'; }).join('') + '</ul>';
    }
    h += '</div><div id="examRes"></div>';
    if (cfg.scn) {
      var sc = cfg.scn;
      h += '<h2>Phần B — Câu tình huống (tự luận ' + sc.words + ' từ)</h2><div class="card"><div class="callout case"><b class="t">Tình huống</b>' + sc.prompt + '</div><textarea id="scnTx" placeholder="Viết câu trả lời của bạn (tự động lưu)…">' + esc(g.draft.scn) + '</textarea>' +
        '<div class="row"><button data-a="scnreveal">Xem đáp án tham chiếu & tự chấm</button></div><div id="scnBox" class="' + (g.draft.revealed ? '' : 'hide') + '">' + scnHTML(w) + '</div></div>';
    }
    h += '<h2>Phần ' + (cfg.scn ? 'C' : 'B') + ' — Dạy thử (teach-back)</h2><div class="card">' + teachHTML(w) + '</div>';
    return h;
  }
  function gateBannerHTML(w) {
    var g = gate(w);
    return '<div class="result ' + (gatePassed(w) ? 'pass' : 'fail') + '"><h3>' + (gatePassed(w) ? 'GATE ĐÃ ĐẠT' : 'GATE CHƯA ĐẠT') + '</h3>' +
      gateParts(w).map(function (p) { var r = g[p]; var nm = { k: 'Bài kiểm tra kiến thức', s: 'Câu tình huống', t: 'Dạy thử (teach-back)' }[p]; return '<div class="kv"><span>' + nm + '</span><span>' + (r ? (r.pass ? '✅ Đạt — ' : '❌ Chưa đạt — ') + esc(r.label) : '— chưa làm') + '</span></div>'; }).join('') +
      '<p class="meta">Mỗi phần phải đạt riêng, không bù trừ lẫn nhau. Chưa đạt: ôn đúng phần yếu cuối tuần rồi làm lại.</p></div>';
  }
  function examLive() {
    var key = 'ex' + EX.w;
    return '<div class="row" style="position:sticky;top:60px;background:var(--panel);padding:6px 0;z-index:5"><span class="timer" id="exTimer">' + fmt((EX.end - Date.now()) / 1000) + '</span><span class="meta">còn lại</span><button data-a="exsubmit">Nộp bài</button></div>' + quizHTML(key);
  }
  function startExam(w) {
    var cfg = gateCfg(w), qs = cfg.capstone ? capstoneQs(cfg) : sampleBalanced(weekPool(w), cfg.n);
    EX = { w: w, end: Date.now() + cfg.minutes * 60000, done: false };
    newQuiz('ex' + w, qs);
    var box = $('#examBox'); box.innerHTML = examLive();
    TIMERS.ex = { iv: setInterval(function () { var left = (EX.end - Date.now()) / 1000; var t = $('#exTimer'); if (t) { t.textContent = fmt(left); t.classList.toggle('low', left <= 120); } if (left <= 0) submitExam(true); }, 1000) };
  }
  function submitExam(auto) {
    if (!EX || EX.done) return; var w = EX.w, cfg = gateCfg(w), key = 'ex' + w;
    var root = $('#examBox'); var r = gradeQuiz(key, root); EX.done = true; if (TIMERS.ex) { clearInterval(TIMERS.ex.iv); delete TIMERS.ex; }
    var need = Math.ceil(cfg.n * cfg.passPct - 1e-9), ok = r.raw >= need, why = [];
    if (!ok) why.push('cần ≥ ' + need + '/' + r.tot);
    if (cfg.perHp) Object.keys(r.per).forEach(function (h) { var p = r.per[h]; if (p.raw / p.tot < cfg.perHp - 1e-9) { ok = false; why.push(h + ' chỉ ' + p.raw + '/' + p.tot + ' (cần ≥ ' + Math.round(cfg.perHp * 100) + '%)'); } });
    var g = gate(w); var rec = { date: new Date().toLocaleString('vi-VN'), raw: r.raw, tot: r.tot, pass: ok }; g.attempts.push(rec);
    var label = r.raw + '/' + r.tot + ' (' + Math.round(r.raw / r.tot * 100) + '%)';
    if (ok) g.k = { pass: true, label: label }; else if (!g.k || !g.k.pass) g.k = { pass: false, label: label };
    save();
    var perTxt = Object.keys(r.per).sort().map(function (h) { return h + ': ' + r.per[h].raw + '/' + r.per[h].tot; }).join(' · ');
    $('#examRes').innerHTML = '<div class="result ' + (ok ? 'pass' : 'fail') + '"><h3>' + (ok ? 'ĐẠT' : 'CHƯA ĐẠT') + ' — ' + label + (auto ? ' (hết giờ, tự nộp)' : '') + '</h3>' + (r.unanswered ? 'Bỏ trống ' + r.unanswered + ' câu. ' : '') + esc(perTxt) + (ok ? '' : '<p><b>Không được bỏ qua:</b> ' + esc(why.join('; ')) + '. Xem lại các câu sai bên trên, ôn đúng chuyên đề yếu cuối tuần rồi làm lại (đề mới) trước buổi học kế tiếp.</p>') + '</div><div class="row"><button class="sec" data-a="exstart" data-w="' + w + '">Làm lại với đề mới</button></div>';
    refreshChrome();
  }
  function scnHTML(w) {
    var sc = gateCfg(w).scn, g = gate(w);
    return '<h4>Đáp án tham chiếu — các ý then chốt</h4><p class="meta">Tick từng ý mà bài của bạn đã nêu <b>rõ ràng</b> (không tick “gần giống”).</p>' + sc.points.map(function (p, i) { return '<label class="check"><input type="checkbox" data-a="scnpt" data-i="' + i + '"' + (g.draft.cov[i] ? ' checked' : '') + '> <span>' + p + '</span></label>'; }).join('') + '<div class="row"><button data-a="scnscore">Chấm điểm</button></div><div id="scnRes"></div>';
  }
  function scnScore(w) {
    var sc = gateCfg(w).scn, g = gate(w), n = sc.points.filter(function (_, i) { return g.draft.cov[i]; }).length, r = n / sc.points.length;
    var sc4 = r >= 0.9 ? 4 : r >= 0.7 ? 3 : r >= 0.4 ? 2 : 1; var long = (g.draft.scn || '').trim().length >= 200;
    var ok = sc4 >= 3 && long; g.s = { pass: ok, label: sc4 + '/4 (' + n + '/' + sc.points.length + ' ý)' }; save();
    $('#scnRes').innerHTML = '<div class="result ' + (ok ? 'pass' : 'fail') + '"><h3>' + (ok ? 'ĐẠT' : 'CHƯA ĐẠT') + ' — ' + sc4 + '/4</h3>Nêu đủ ' + n + '/' + sc.points.length + ' ý then chốt.' + (long ? '' : ' Bài viết quá ngắn (cần viết thật ra ít nhất ~200 ký tự).') + (ok ? '' : ' Cần ≥ 3/4 (nêu ≥ 70% ý). Viết lại bài sau khi ôn.') + '</div>'; refreshChrome();
  }
  function teachHTML(w) {
    var cfg = gateCfg(w), t = cfg.teach, g = gate(w), topics = t.topics(), h = '';
    h += '<p>Giảng thử <b>' + t.minutes + ' phút</b> như đang đứng lớp thật (quay video hoặc nhờ đồng nghiệp đóng vai học viên). Sau đó chấm thang 1–4 theo rubric ở <a href="#/assess">Hệ thống đánh giá</a>. Chấm trung thực — người chấm là bạn của 1 tháng sau.</p>' + timerHTML('teach' + w, t.minutes * 60, 'Đồng hồ dạy thử');
    if (t.draw) {
      if (!g.draft.draw) h += '<div class="row"><button data-a="draw" data-w="' + w + '">🎲 Bốc thăm chuyên đề (mỗi học phần 1 chuyên đề)</button></div>';
      else h += '<div class="callout"><b class="t">Chuyên đề bốc thăm</b><ul>' + g.draft.draw.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div><div class="row"><button class="sec" data-a="draw" data-w="' + w + '">Bốc lại (làm lại cả phần dạy thử)</button></div>';
    } else {
      h += '<label>Chuyên đề bạn chọn dạy thử:<select id="teachTopic"><option value="">— chọn —</option>' + topics.map(function (x) { return '<option' + (g.draft.topic === x ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') + '</select></label>';
    }
    var blocks = t.draw ? (g.draft.draw || []) : [g.draft.topic || 'Chuyên đề đã chọn'];
    if (t.draw && !g.draft.draw) return h + '<p class="meta">Bốc thăm xong mới hiện phiếu chấm.</p>';
    blocks.forEach(function (name, bi) {
      h += '<h4>Phiếu chấm: ' + esc(name) + '</h4><div class="rate">' + C.rubric.map(function (r, ri) {
        var k = bi + '-' + ri, v = g.draft.rate[k] || '';
        return '<span>' + (ri + 1) + '. <b>' + esc(r.name) + '</b><br><span class="meta">' + esc(r.hint) + '</span></span><select data-a="rate" data-k="' + k + '"><option value="">—</option>' + [1, 2, 3, 4].map(function (n) { return '<option' + (String(v) === String(n) ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select>';
      }).join('') + '</div>';
    });
    h += '<div class="row"><button data-a="teachscore" data-w="' + w + '">Tính kết quả dạy thử</button></div><div id="teachRes"></div>';
    return h;
  }
  function teachScore(w) {
    var cfg = gateCfg(w), t = cfg.teach, g = gate(w), n = t.draw ? (g.draft.draw || []).length : 1;
    if (t.draw && !n) return alert('Hãy bốc thăm chuyên đề trước.');
    if (!t.draw && !g.draft.topic) return alert('Hãy chọn chuyên đề dạy thử.');
    var vals = [], miss = 0, min = 4;
    for (var bi = 0; bi < n; bi++) for (var ri = 0; ri < C.rubric.length; ri++) { var v = +g.draft.rate[bi + '-' + ri]; if (!v) miss++; else { vals.push(v); if (v < min) min = v; } }
    if (miss) return alert('Còn ' + miss + ' tiêu chí chưa chấm.');
    var avg = vals.reduce(function (a, b) { return a + b; }, 0) / vals.length;
    var ok = avg >= t.avg - 1e-9 && min >= t.minEach; g.t = { pass: ok, label: 'TB ' + avg.toFixed(2) + '/4, thấp nhất ' + min }; save();
    $('#teachRes').innerHTML = '<div class="result ' + (ok ? 'pass' : 'fail') + '"><h3>' + (ok ? 'ĐẠT' : 'CHƯA ĐẠT') + ' — TB ' + avg.toFixed(2) + '/4</h3>Yêu cầu: TB ≥ ' + t.avg + ' và không tiêu chí nào &lt; ' + t.minEach + ' (thấp nhất của bạn: ' + min + ').' + (ok ? '' : ' Dạy lại, tập trung vào tiêu chí điểm thấp nhất; ghi âm/quay lại để chấm lần sau khách quan hơn.') + '</div>'; refreshChrome();
  }

  /* ---------- static pages ---------- */
  function pageAssess() {
    var h = '<h1>Hệ thống đánh giá & tiêu chí đạt</h1>' + C.assessIntro;
    h += '<h2>Rubric dạy thử — 6 tiêu chí (thang 1–4)</h2><div class="tw"><table><tr><th>#</th><th>Tiêu chí</th><th>1 — Yếu</th><th>2 — Cần cải thiện</th><th>3 — Đạt</th><th>4 — Tốt</th></tr>' + C.rubric.map(function (r, i) { return '<tr><td>' + (i + 1) + '</td><td><b>' + esc(r.name) + '</b></td><td>' + esc(r.l[0]) + '</td><td>' + esc(r.l[1]) + '</td><td>' + esc(r.l[2]) + '</td><td>' + esc(r.l[3]) + '</td></tr>'; }).join('') + '</table></div>';
    h += '<h2>Ngưỡng đạt từng gate</h2><div class="tw"><table><tr><th>Gate</th><th>Bài kiểm tra</th><th>Tình huống</th><th>Dạy thử</th></tr>' + [1, 2, 3, 4].map(function (w) { var c = gateCfg(w); return '<tr><td>' + (c.capstone ? 'Capstone' : 'Tuần ' + w) + '</td><td>' + c.n + ' câu / ' + c.minutes + "'" + ' — ≥ ' + Math.round(c.passPct * 100) + '%' + (c.perHp ? ', mỗi HP ≥ ' + Math.round(c.perHp * 100) + '%' : '') + '</td><td>' + (c.scn ? '≥ 3/4' : '—') + '</td><td>TB ≥ ' + c.teach.avg + ', không tiêu chí &lt; ' + c.teach.minEach + '</td></tr>'; }).join('') + '</table></div>';
    h += C.assessRules;
    h += '<h2>Tình trạng của bạn</h2>' + [1, 2, 3, 4].map(function (w) { var g = gate(w); return '<div class="card"><b>Gate Tuần ' + w + '</b> — ' + (gatePassed(w) ? '<span class="chip ok">Đạt</span>' : '<span class="chip bad">Chưa đạt</span>') + '<div class="meta">' + gateParts(w).map(function (p) { var r = g[p]; return ({ k: 'Kiến thức', s: 'Tình huống', t: 'Dạy thử' })[p] + ': ' + (r ? esc(r.label) + (r.pass ? ' ✅' : ' ❌') : '—'); }).join(' · ') + '</div></div>'; }).join('');
    return h;
  }
  function pageGlossary() {
    var h = '<h1>Thuật ngữ</h1><input type="text" id="glQ" placeholder="Tìm thuật ngữ…"><dl class="gl" id="glList">' + C.glossary.map(function (g) { return '<div data-t="' + esc((g[0] + ' ' + g[1]).toLowerCase()) + '"><dt>' + esc(g[0]) + '</dt><dd>' + esc(g[1]) + '</dd></div>'; }).join('') + '</dl>';
    return h;
  }
  function pageResources() { return '<h1>Tài liệu tham khảo bổ sung</h1>' + C.resources; }
  function pageChecklist() {
    var h = '<h1>Checklist sẵn sàng đứng lớp</h1><p>Chỉ nhận lịch triển khai thật khi <b>tất cả</b> các mục được tick.</p>', n = 0, d = 0;
    C.checklist.forEach(function (grp) { h += '<h2>' + esc(grp.t) + '</h2>' + grp.items.map(function (it) { var k = grp.t + '|' + it; n++; if (S.check[k]) d++; return '<label class="check"><input type="checkbox" data-a="chk" data-k="' + esc(k) + '"' + (S.check[k] ? ' checked' : '') + '> <span>' + esc(it) + '</span></label>'; }).join(''); });
    return h + '<div class="result ' + (d === n ? 'pass' : 'fail') + '"><h3>' + d + '/' + n + ' mục</h3>' + (d === n ? 'Bạn đã sẵn sàng.' : 'Chưa sẵn sàng triển khai thật.') + '</div>';
  }
  function pageJournal() {
    var h = '<h1>Nhật ký “5 ý chính”</h1><p>Mỗi tối ghi 5 ý quan trọng nhất trong ngày và 1 câu hỏi còn băn khoăn.</p><div class="card"><textarea id="jTx" placeholder="1) …&#10;2) …&#10;3) …&#10;4) …&#10;5) …&#10;Câu hỏi còn băn khoăn: …"></textarea><div class="row"><button data-a="jadd">Lưu mục nhật ký</button></div></div>';
    h += (S.journal || []).slice().reverse().map(function (j, i) { return '<div class="card"><div class="meta">' + esc(j.d) + ' <button class="danger" data-a="jdel" data-i="' + (S.journal.length - 1 - i) + '" style="float:right;padding:2px 8px">xoá</button></div><div style="white-space:pre-wrap">' + esc(j.t) + '</div></div>'; }).join('');
    return h;
  }

  /* ---------- router ---------- */
  var current = '/';
  function refreshChrome() {
    renderSide(current); updateTop();
    var m = current.match(/^\/s\/(\d+)$/);
    if (m) {
      var id = +m[1], gb = $('#gateBanner'); if (gb) gb.innerHTML = gateBannerHTML(SES[id].week);
      var dc = $('#doneChip'); if (dc) dc.classList.toggle('hide', !sessionDone(id));
    }
  }
  function route() {
    clearTimers(); EX = null; QZ = {};
    var r = (location.hash || '#/').slice(1) || '/'; current = r;
    var m = r.match(/^\/s\/(\d+)$/), h;
    if (m) h = pageSession(+m[1]);
    else if (r === '/plan') h = pagePlan();
    else if (r === '/assess') h = pageAssess();
    else if (r === '/glossary') h = pageGlossary();
    else if (r === '/resources') h = pageResources();
    else if (r === '/checklist') h = pageChecklist();
    else if (r === '/journal') h = pageJournal();
    else { current = '/'; h = pageHome(); }
    $('#main').innerHTML = h; window.scrollTo(0, 0); document.body.classList.remove('menu');
    refreshChrome();
    var pc = $('#practiceTx'); if (pc) updPracticeCount();
  }
  function updPracticeCount() { var t = $('#practiceTx'), c = $('#practiceCount'); if (t && c) { var n = t.value.trim().length; c.textContent = n + ' ký tự' + (n >= 80 ? ' ✓' : ' (cần ≥ 80)'); } }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    if (e.target.id === 'menuBtn') document.body.classList.toggle('menu');
    if (e.target.id === 'scrim') document.body.classList.remove('menu');
    var b = e.target.closest('[data-a]'); if (!b) return; var a = b.dataset.a, id = current.match(/\/s\/(\d+)/); id = id ? +id[1] : null;
    if (a === 'goto') { e.preventDefault(); var dd = $('#th' + b.dataset.i); if (dd) { dd.open = true; dd.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }
    else if (a === 'toggleall') { var ds = $$('details.sec[id^=th]'); var anyClosed = ds.some(function (d) { return !d.open; }); ds.forEach(function (d) { d.open = anyClosed; }); }
    else if (a === 'tstart') tstart(b.dataset.id, +b.dataset.s);
    else if (a === 'tstop') { var t = TIMERS[b.dataset.id]; if (t && t.iv) { clearInterval(t.iv); t.iv = null; } }
    else if (a === 'treset') { var t2 = TIMERS[b.dataset.id]; if (t2) { clearInterval(t2.iv); delete TIMERS[b.dataset.id]; } var el = $('#tm-' + b.dataset.id); if (el) { el.textContent = fmt(+b.dataset.s); el.classList.remove('low'); } }
    else if (a === 'qsubmit') {
      var key = b.dataset.key, z = QZ[key]; if (!z || z.done) return; var r = gradeQuiz(key, $('#quizBox')), s = SES[id], st = ses(id), pct = r.raw / r.tot;
      st.quizBest = Math.max(st.quizBest || 0, r.raw); st.quizTot = r.tot; st.quizPct = Math.max(st.quizPct || 0, pct); save();
      var ok = s.baseline || pct >= 0.8;
      $('#quizRes').innerHTML = '<div class="result ' + (ok ? 'pass' : 'fail') + '"><h3>' + r.raw + '/' + r.tot + ' (' + Math.round(pct * 100) + '%) — ' + (s.baseline ? 'đã ghi nhận baseline' : ok ? 'THEO KỊP' : 'CHƯA THEO KỊP') + '</h3>' + (s.baseline ? 'Ghi lại các chuyên đề sai để cá nhân hoá kế hoạch.' : ok ? '' : 'Cần ≥ 80%. Đọc lại phần giải thích, ôn lại mục liên quan rồi làm lại.') + '</div>'; refreshChrome();
    }
    else if (a === 'qretry') { var s2 = SES[id], key2 = b.dataset.key; newQuiz(key2, s2.review ? sampleBalanced(weekPoolMulti(s2.reviewWeeks), s2.reviewN || 10) : shuffle(sessionQs(id))); $('#quizBox').innerHTML = quizHTML(key2); $('#quizRes').innerHTML = ''; }
    else if (a === 'exstart') startExam(+b.dataset.w);
    else if (a === 'exsubmit') { if (confirm('Nộp bài ngay?')) submitExam(false); }
    else if (a === 'scnreveal') { var g = gate(SES[id].week); g.draft.revealed = true; save(); $('#scnBox').classList.remove('hide'); }
    else if (a === 'scnscore') scnScore(SES[id].week);
    else if (a === 'draw') {
      var w = +b.dataset.w, g2 = gate(w), tps = gateCfg(w).teach.drawPool(); g2.draft.draw = ['HP1', 'HP2', 'HP3', 'HP4'].map(function (h) { var l = tps[h]; return l[Math.floor(Math.random() * l.length)]; }); g2.draft.rate = {}; save(); route();
    }
    else if (a === 'teachscore') teachScore(+b.dataset.w);
    else if (a === 'chk') { S.check[b.dataset.k] = b.checked; save(); route(); }
    else if (a === 'jadd') { var tx = $('#jTx').value.trim(); if (tx) { S.journal.push({ d: new Date().toLocaleString('vi-VN'), t: tx }); save(); route(); } }
    else if (a === 'jdel') { S.journal.splice(+b.dataset.i, 1); save(); route(); }
    else if (a === 'export') { var blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' }); var an = document.createElement('a'); an.href = URL.createObjectURL(blob); an.download = 'cds-tien-do-' + today() + '.json'; an.click(); }
    else if (a === 'reset') { if (confirm('Xoá toàn bộ tiến độ trong trình duyệt này?')) { S = fresh(); save(); route(); } }
  });
  document.addEventListener('change', function (e) {
    var t = e.target, a = t.dataset && t.dataset.a, id = current.match(/\/s\/(\d+)/); id = id ? +id[1] : null;
    if (a === 'read') { ses(id).read[t.dataset.i] = t.checked; save(); var d = t.closest('details'); d.classList.toggle('read', t.checked); $('.rd', d).textContent = t.checked ? '✓ đã đọc' : ''; refreshChrome(); }
    else if (a === 'crit') { ses(id).crit[t.dataset.i] = t.checked; save(); }
    else if (a === 'scnpt') { gate(SES[id].week).draft.cov[t.dataset.i] = t.checked; save(); }
    else if (a === 'rate') { gate(SES[id].week).draft.rate[t.dataset.k] = t.value; save(); }
    else if (t.id === 'teachTopic') { var g = gate(SES[id].week); g.draft.topic = t.value; save(); }
    else if (t.id === 'startDate') { if (/^\d{4}-\d{2}-\d{2}$/.test(t.value)) { S.start = t.value; save(); route(); } }
    else if (t.id === 'importFile') { var f = t.files[0]; if (!f) return; var rd = new FileReader(); rd.onload = function () { try { var v = JSON.parse(rd.result); if (!v.ses) throw 0; S = v; save(); route(); } catch (x) { alert('File không hợp lệ.'); } }; rd.readAsText(f); }
  });
  document.addEventListener('input', function (e) {
    var t = e.target, id = current.match(/\/s\/(\d+)/); id = id ? +id[1] : null;
    if (t.id === 'practiceTx') { ses(id).practice = t.value; save(); updPracticeCount(); refreshChrome(); }
    else if (t.id === 'scnTx') { gate(SES[id].week).draft.scn = t.value; save(); }
    else if (t.id === 'glQ') { var q = t.value.toLowerCase(); $$('#glList>div').forEach(function (d) { d.classList.toggle('hide', d.dataset.t.indexOf(q) < 0); }); }
  });
  window.addEventListener('hashchange', route);
  route();
})();

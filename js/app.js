/* Hatua app: routing, learner profiles, lessons, practice, assessments, reports, teacher view. */
(function () {
  'use strict';
  const H = window.H;
  const app = document.getElementById('app');
  const APPV = 1;
  const QPER = 8; // questions per topic assessment

  /* ---------------- helpers ---------------- */
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
  const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
  const seed32 = () => (crypto.getRandomValues(new Uint32Array(1))[0] >>> 0) || 1;
  const fmtDate = (t) => new Date(t).toLocaleString('en-KE', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);
  const topicById = (id) => H.TOPICS.find((t) => t.id === id);

  /** stacked fractions and superscripts for display (text segments only, never inside tags) */
  function pretty(html) {
    return String(html).split(/(<svg[\s\S]*?<\/svg>)/).map((block) => (block.startsWith('<svg') ? block : prettySeg(block))).join('');
  }
  function prettySeg(html) {
    return String(html).split(/(<[^>]+>)/).map((seg) => {
      if (seg.startsWith('<')) return seg;
      return seg
        .replace(/(^|[^\d.\/])(\d+) (\d+)\/(\d+)(?![\d.\/])/g, '$1$2<span class="fr"><span>$3</span><span>$4</span></span>')
        .replace(/(^|[^\d.\/])(\d+)\/(\d+)(?![\d.\/])/g, '$1<span class="fr"><span>$2</span><span>$3</span></span>')
        .replace(/\^(-?\d+)/g, '<sup>$1</sup>')
        .replace(/(\d)-(?=\d)/g, '$1 − ')
        .replace(/(^|[\s(=])-(?=[\d(a-z])/g, '$1−');
    }).join('');
  }
  /** escape user text, then prettify */
  const prettyText = (s) => pretty(esc(s));

  /* ---------------- storage ---------------- */
  const KEY = 'hatua.v1';
  let DB;
  function load() {
    try { DB = JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { DB = null; }
    if (!DB || typeof DB !== 'object') DB = {};
    DB.profiles = DB.profiles || [];
    DB.attempts = DB.attempts || {};
    DB.practice = DB.practice || {};
    DB.marks = DB.marks || {};
    DB.drafts = DB.drafts || {};
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(DB)); return true; }
    catch (e) { toast('This device is out of storage space. Download your report, then delete old attempts in “My work”.', true); return false; }
  }
  load();
  const me = () => DB.profiles.find((p) => p.id === DB.current) || null;

  /* ---------------- question factory ---------------- */
  function makeQ(topicId, genIndex, seed) {
    const t = topicById(topicId);
    if (!t || !t.gens[genIndex]) return null;
    const q = t.gens[genIndex](H.rng(seed));
    q.topicId = topicId; q.genIndex = genIndex; q.seed = seed;
    return q;
  }
  const plainQ = (q) => q.q.replace(/<svg[\s\S]*?<\/svg>/g, ' [diagram] ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

  /* ---------------- UI bits ---------------- */
  function toast(msg, bad) {
    const t = document.createElement('div');
    t.className = 'toast' + (bad ? ' bad' : '');
    t.setAttribute('role', 'status');
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.classList.add('show'), 10);
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 4200);
  }
  function setNav(name) { $$('[data-nav]').forEach((a) => a.classList.toggle('on', a.dataset.nav === name)); }
  function updateWho() {
    const p = me();
    $('#who').textContent = p ? p.name.split(' ')[0] + ' · G' + p.grade : 'Sign in';
  }
  $('#who').addEventListener('click', () => { location.hash = '#/learners'; });

  const KEYS = ['×', '÷', '−', '+', '=', '(', ')', '/', '²', '³', '√', 'π', '≈', '≤', '≥', '<', '>', '°'];
  let lastField = null;
  document.addEventListener('focusin', (e) => { if (e.target.matches('textarea.work, input.ans')) lastField = e.target; });
  function keypad() {
    return `<div class="keys" role="toolbar" aria-label="Maths symbols">${KEYS.map((k) => `<button type="button" class="k" data-k="${esc(k)}" tabindex="-1">${esc(k)}</button>`).join('')}<button type="button" class="k nl" data-k="\n" tabindex="-1" title="New line">↵</button></div>`;
  }
  document.addEventListener('mousedown', (e) => { if (e.target.closest('.k')) e.preventDefault(); });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.k'); if (!b) return;
    const scope = b.closest('.qcard');
    let f = lastField && scope && scope.contains(lastField) ? lastField : scope && $('textarea.work', scope);
    if (!f) return;
    const k = b.dataset.k;
    const s = f.selectionStart ?? f.value.length, en = f.selectionEnd ?? f.value.length;
    f.value = f.value.slice(0, s) + k + f.value.slice(en);
    f.selectionStart = f.selectionEnd = s + k.length;
    f.focus();
    f.dispatchEvent(new Event('input', { bubbles: true }));
  });

  function answerField(q, prefix, value) {
    const a = q.ans;
    const v = value == null ? '' : value;
    if (a.type === 'mcq') {
      return `<fieldset class="mcq"><legend class="sr">Choose one answer</legend>${a.options.map((o, i) => `<label class="opt"><input type="radio" name="${prefix}-mcq" value="${i}" ${String(v) === String(i) ? 'checked' : ''}><span>${pretty(o)}</span></label>`).join('')}</fieldset>`;
    }
    if (a.type === 'pair') {
      const vals = Array.isArray(v) ? v : ['', ''];
      return `<div class="pair">${a.labels.map((l, i) => `<label>${esc(l)} = <input class="ans" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-i="${i}" value="${esc(vals[i] || '')}" aria-label="${esc(l)}"></label>`).join('')}</div>`;
    }
    return `<label class="ansrow"><span>Answer</span><input class="ans" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(q.inputHint || 'Type your final answer')}" value="${esc(v)}">${q.unit ? `<em>${esc(q.unit)}</em>` : ''}</label>`;
  }
  function readAnswer(card, q) {
    if (q.ans.type === 'mcq') { const c = $('input[type=radio]:checked', card); return c ? c.value : ''; }
    if (q.ans.type === 'pair') return $$('input.ans', card).map((i) => i.value);
    const i = $('input.ans', card); return i ? i.value : '';
  }
  const answerShown = (q, a) => {
    if (q.ans.type === 'mcq') return a === '' || a == null ? '—' : q.ans.options[Number(a)] || '—';
    if (q.ans.type === 'pair') return (a || []).map((x, i) => q.ans.labels[i] + ' = ' + esc(x)).join(', ');
    return esc(a || '—');
  };

  function workingReport(text, q) {
    const res = H.checkWorking(text, q.ctx || { kind: 'arith' });
    const rows = res.filter((r) => r.line.trim());
    if (!rows.length) return '<p class="muted">No working written.</p>';
    const n = { ok: 0, warn: 0, bad: 0, skip: 0 };
    rows.forEach((r) => n[r.status]++);
    const icon = { ok: '✓', warn: '≈', bad: '✗', skip: '·' };
    const title = { ok: 'This step checks out', warn: 'Rounded step', bad: 'This step has a mistake', skip: 'Not a calculation the checker can test' };
    return `<div class="wcheck"><p class="wsum">${n.ok ? `<b class="g">${n.ok} step${n.ok > 1 ? 's' : ''} correct</b>` : ''}${n.warn ? ` <b class="y">${n.warn} rounded</b>` : ''}${n.bad ? ` <b class="r">${n.bad} with a mistake</b>` : ''}${n.skip ? ` <span class="muted">${n.skip} not checked</span>` : ''}</p>
      <ol>${rows.map((r) => `<li class="w-${r.status}" title="${title[r.status]}"><i>${icon[r.status]}</i><code>${prettyText(r.line)}</code>${r.msg ? `<small>${esc(r.msg)}</small>` : ''}</li>`).join('')}</ol></div>`;
  }
  function modelWorking(q) {
    return `<div class="model"><h5>Model working</h5><ol>${q.steps.map((s) => `<li>${pretty(esc(s))}</li>`).join('')}</ol><p class="final">Answer: <b>${pretty(q.answerText)}</b></p></div>`;
  }

  /* ---------------- routes ---------------- */
  const routes = [
    [/^#?\/?$/, home],
    [/^#\/learners$/, learners],
    [/^#\/t\/([\w-]+)(?:\/(learn|practice|assess))?$/, topic],
    [/^#\/test\/(7|8)$/, termTest],
    [/^#\/r\/([\w-]+)$/, result],
    [/^#\/progress$/, progress],
    [/^#\/teacher$/, teacher],
    [/^#\/help$/, help],
    [/^#\/about$/, about],
  ];
  let leaveGuard = null;
  window.addEventListener('beforeunload', (e) => { if (leaveGuard && leaveGuard()) { e.preventDefault(); e.returnValue = ''; } });
  function route() {
    const h = location.hash || '#/';
    for (const [re, fn] of routes) {
      const m = re.exec(h);
      if (m) {
        if (!me() && fn !== learners && fn !== teacher && fn !== help && fn !== about) { learners(); return; }
        leaveGuard = null;
        fn(...m.slice(1));
        app.focus({ preventScroll: true });
        window.scrollTo(0, 0);
        updateWho();
        return;
      }
    }
    home();
  }
  window.addEventListener('hashchange', route);

  /* ---------------- learners ---------------- */
  function learners() {
    setNav('');
    const list = DB.profiles;
    app.innerHTML = `
      <section class="hero small"><h1>Who is learning?</h1><p>Each learner’s work is kept separately on this device.</p></section>
      ${list.length ? `<div class="grid people">${list.map((p) => `<button class="card person ${p.id === DB.current ? 'cur' : ''}" data-id="${p.id}"><b>${esc(p.name)}</b><span>Grade ${p.grade}${p.cls ? ' · ' + esc(p.cls) : ''}</span></button>`).join('')}</div>` : ''}
      <form class="card form" id="newp">
        <h2>${list.length ? 'Add a learner' : 'Start here'}</h2>
        <label>Full name<input name="name" required maxlength="60" autocomplete="name" placeholder="e.g. Achieng Wanjiru"></label>
        <fieldset class="seg"><legend>Grade</legend><label><input type="radio" name="grade" value="7" checked> Grade 7</label><label><input type="radio" name="grade" value="8"> Grade 8</label></fieldset>
        <label>Class / stream <small>(optional)</small><input name="cls" maxlength="30" placeholder="e.g. 7 Blue"></label>
        <label>School <small>(optional)</small><input name="school" maxlength="80"></label>
        <button class="btn primary" type="submit">Continue</button>
        <p class="muted small">Your name is stored only on this device and in reports you choose to download.</p>
      </form>`;
    const go = () => { sessionStorage.removeItem('hatua.grade'); if (location.hash === '#/' || location.hash === '') route(); else location.hash = '#/'; };
    $$('.person').forEach((b) => b.addEventListener('click', () => { DB.current = b.dataset.id; save(); go(); }));
    $('#newp').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const name = String(fd.get('name')).trim().replace(/\s+/g, ' ');
      if (!name) return;
      const p = { id: uid(), name, grade: Number(fd.get('grade')), cls: String(fd.get('cls') || '').trim(), school: String(fd.get('school') || '').trim(), created: Date.now() };
      DB.profiles.push(p); DB.current = p.id; save();
      go();
    });
  }

  /* ---------------- home ---------------- */
  function topicStats(pid, tid) {
    const at = (DB.attempts[pid] || []).filter((a) => a.kind === 'topic' && a.topicId === tid);
    const best = at.reduce((m, a) => Math.max(m, pct(a.score, a.max)), -1);
    const pr = (DB.practice[pid] || {})[tid] || { tried: 0, correct: 0 };
    return { best, attempts: at.length, pr };
  }
  function home() {
    setNav('home');
    const p = me();
    const g = Number(sessionStorage.getItem('hatua.grade')) || p.grade;
    const topics = H.TOPICS.filter((t) => t.grade === g);
    const strands = [...new Set(topics.map((t) => t.strand))];
    app.innerHTML = `
      <section class="hero">
        <p class="eyebrow">Hujambo, ${esc(p.name.split(' ')[0])}</p>
        <h1>Grade ${g} Mathematics</h1>
        <p>Learn a topic, practise with instant feedback, then take the assessment. <b>Show every step</b> — Hatua checks your working line by line.</p>
        <div class="row">
          <div class="seg tabs" role="tablist" aria-label="Grade">${[7, 8].map((x) => `<button role="tab" aria-selected="${x === g}" class="${x === g ? 'on' : ''}" data-g="${x}">Grade ${x}</button>`).join('')}</div>
          <a class="btn" href="#/test/${g}">Grade ${g} mixed test</a>
        </div>
      </section>
      ${strands.map((s) => `<section class="strand"><h2>${esc(s)}</h2><div class="grid topics">${topics.filter((t) => t.strand === s).map((t) => {
        const st = topicStats(p.id, t.id);
        return `<a class="card topic" href="#/t/${t.id}"><span class="sub">${t.sub}</span><b>${esc(t.title)}</b>
          <span class="meta">${st.best >= 0 ? `Best test: <strong>${st.best}%</strong>` : 'Not tested yet'}${st.pr.tried ? ` · ${st.pr.correct}/${st.pr.tried} practice` : ''}</span>
          <span class="bar"><i style="width:${Math.max(0, st.best)}%"></i></span></a>`;
      }).join('')}</div></section>`).join('')}`;
    $$('[data-g]').forEach((b) => b.addEventListener('click', () => { sessionStorage.setItem('hatua.grade', b.dataset.g); home(); }));
  }

  /* ---------------- topic ---------------- */
  function topic(id, tab = 'learn') {
    const t = topicById(id);
    if (!t) return home();
    setNav('home');
    app.innerHTML = `
      <nav class="crumbs"><a href="#/">Grade ${t.grade}</a> › ${esc(t.strand)}</nav>
      <header class="thead"><span class="sub big">${t.sub}</span><h1>${esc(t.title)}</h1></header>
      <div class="seg tabs wide" role="tablist">
        ${[['learn', 'Learn'], ['practice', 'Practice'], ['assess', 'Assessment']].map(([k, l]) => `<a role="tab" aria-selected="${k === tab}" class="${k === tab ? 'on' : ''}" href="#/t/${id}/${k}">${l}</a>`).join('')}
      </div>
      <div id="pane"></div>`;
    const pane = $('#pane');
    if (tab === 'learn') {
      pane.innerHTML = `<article class="card lesson">${t.lesson}</article><div class="row end"><a class="btn primary" href="#/t/${id}/practice">Start practising →</a></div>`;
    } else if (tab === 'practice') practice(t, pane);
    else assessIntro(t, pane);
  }

  /* ---------------- practice ---------------- */
  function practice(t, pane) {
    const p = me();
    let gi = Math.floor(Math.random() * t.gens.length);
    let streak = 0;
    function next() {
      gi = (gi + 1 + Math.floor(Math.random() * Math.max(1, t.gens.length - 1))) % t.gens.length;
      const q = makeQ(t.id, gi, seed32());
      let tries = 0;
      pane.innerHTML = `
        <div class="card qcard">
          <div class="qtop"><span class="pill">Practice</span><span class="muted">${streak ? '🔥 ' + streak + ' in a row' : 'Show your working, then check'}</span></div>
          <div class="qtext">${pretty(q.q)}</div>
          ${workBox(q)}
          ${answerField(q, 'p')}
          <div class="row"><button class="btn primary" id="chk" type="button">Check</button><button class="btn ghost" id="skip" type="button">New question</button></div>
          <div id="fb" aria-live="polite"></div>
        </div>`;
      const card = $('.qcard', pane);
      const sk = mountSketch(card, q);
      $('#skip').addEventListener('click', next);
      $('#chk').addEventListener('click', () => {
        const work = $('textarea.work', card).value;
        const ans = readAnswer(card, q);
        if (!H.workingIsEnough(work, q.ans) && !(sk && !sk.isEmpty())) {
          $('#fb').innerHTML = `<p class="note warn">Show your working first — write at least one step in the working box${q.needsSketch ? ' or draw on the sketch pad' : ''}.</p>`;
          $('textarea.work', card).focus();
          return;
        }
        const r = H.checkAnswer(q.ans, ans);
        if (r.ok === false && r.msg === 'No answer given.') { $('#fb').innerHTML = `<p class="note warn">Type your final answer in the answer box.</p>`; return; }
        tries++;
        const st = (DB.practice[p.id] = DB.practice[p.id] || {});
        const s = (st[t.id] = st[t.id] || { tried: 0, correct: 0 });
        if (tries === 1) { s.tried++; if (r.ok) s.correct++; save(); }
        streak = r.ok ? streak + 1 : 0;
        $('#fb').innerHTML = `
          <div class="note ${r.ok ? 'good' : 'bad'}"><b>${r.ok ? 'Correct! ' + (tries > 1 ? '(on try ' + tries + ')' : '') : 'Not quite.'}</b> ${esc(r.msg)}</div>
          <h4>Your working, checked</h4>${workingReport(work, q)}
          ${r.ok || tries >= 2 ? modelWorking(q) : `<p class="muted">Look at any ✗ lines above, fix your working and try again — or <button class="linkbtn" id="show" type="button">show the model working</button>.</p>`}
          ${r.ok || tries >= 2 ? `<div class="row"><button class="btn primary" id="nxt" type="button">Next question →</button></div>` : ''}`;
        const nx = $('#nxt'); if (nx) { nx.addEventListener('click', next); nx.focus(); }
        const sh = $('#show'); if (sh) sh.addEventListener('click', () => { sh.closest('p').outerHTML = modelWorking(q) + `<div class="row"><button class="btn primary" id="nxt2" type="button">Next question →</button></div>`; $('#nxt2').addEventListener('click', next); });
      });
    }
    next();
  }
  function workBox(q, value) {
    const mcq = q.ans.type === 'mcq';
    return `<div class="workwrap">
      <label class="wlabel" for="w-${q.seed}">Your working <small>${mcq ? '— explain how you chose your answer' : '— one step per line'}</small></label>
      ${keypad()}
      <textarea class="work" id="w-${q.seed}" rows="${mcq ? 3 : 6}" spellcheck="false" autocapitalize="off" placeholder="${mcq ? 'e.g. I compared … because …' : 'e.g.\n3/4 + 1/6\n= 9/12 + 2/12\n= 11/12'}">${esc(value || '')}</textarea>
      <details class="skd" ${q.needsSketch ? 'open' : ''}><summary>${q.needsSketch ? 'Sketch pad — draw your construction' : 'Sketch pad (optional)'}</summary><div class="skhost"></div></details>
    </div>`;
  }
  function mountSketch(card, q, image, onChange) {
    const host = $('.skhost', card);
    if (!host) return null;
    return H.sketchPad(host, { image, onChange });
  }

  /* ---------------- assessments ---------------- */
  function assessIntro(t, pane) {
    const p = me();
    const prev = (DB.attempts[p.id] || []).filter((a) => a.topicId === t.id && a.kind === 'topic').slice(-5).reverse();
    const draft = DB.drafts[p.id + ':' + t.id];
    pane.innerHTML = `
      <div class="card">
        <h2>Topic assessment</h2>
        <ul class="ticks"><li>${QPER} questions on ${esc(t.title)}</li><li>Every question needs <b>working</b>. You cannot submit a question with an empty working box.</li><li>No hints and no checking until you submit.</li><li>After submitting you see your score, your working checked line by line, and the model working.</li></ul>
        <div class="row">${draft ? `<button class="btn primary" id="resume" type="button">Continue where you stopped</button>` : ''}<button class="btn ${draft ? '' : 'primary'}" id="go" type="button">${draft ? 'Start a new assessment' : 'Start assessment'}</button></div>
      </div>
      ${prev.length ? `<div class="card"><h3>Your recent attempts</h3><ul class="list">${prev.map((a) => `<li><a href="#/r/${a.id}">${fmtDate(a.at)}</a><b>${a.score}/${a.max}</b></li>`).join('')}</ul></div>` : ''}`;
    $('#go').addEventListener('click', () => {
      const order = [];
      const gens = [...t.gens.keys()];
      const R = H.rng(seed32());
      while (order.length < QPER) order.push(...R.shuffle(gens));
      const items = order.slice(0, QPER).map((gi) => ({ topicId: t.id, genIndex: gi, seed: seed32(), answer: '', working: '', sketch: null }));
      runAssessment({ id: uid(), kind: 'topic', topicId: t.id, title: t.sub + ' ' + t.title, grade: t.grade, items, started: Date.now() });
    });
    if (draft) $('#resume').addEventListener('click', () => runAssessment(draft));
  }
  function termTest(g) {
    g = Number(g);
    setNav('home');
    const ts = H.TOPICS.filter((t) => t.grade === g);
    const p = me();
    const draft = DB.drafts[p.id + ':test' + g];
    app.innerHTML = `<nav class="crumbs"><a href="#/">Grade ${g}</a> › Mixed test</nav>
      <div class="card"><h1>Grade ${g} mixed test</h1>
      <ul class="ticks"><li>${ts.length} questions — one from every sub-strand</li><li>Show your working for every question</li><li>Scores are worked out when you submit</li></ul>
      <div class="row">${draft ? `<button class="btn primary" id="resume" type="button">Continue where you stopped</button>` : ''}<button class="btn ${draft ? '' : 'primary'}" id="go" type="button">${draft ? 'Start a new test' : 'Start test'}</button></div></div>`;
    $('#go').addEventListener('click', () => {
      const items = ts.map((t) => ({ topicId: t.id, genIndex: Math.floor(Math.random() * t.gens.length), seed: seed32(), answer: '', working: '', sketch: null }));
      runAssessment({ id: uid(), kind: 'test', topicId: 'test' + g, title: 'Grade ' + g + ' mixed test', grade: g, items, started: Date.now() });
    });
    if (draft) $('#resume').addEventListener('click', () => runAssessment(draft));
  }

  function runAssessment(A) {
    const p = me();
    const dkey = p.id + ':' + A.topicId;
    const qs = A.items.map((it) => makeQ(it.topicId, it.genIndex, it.seed));
    let i = 0, sk = null;
    let dirty = false;
    leaveGuard = () => dirty;
    function stash() {
      const card = $('.qcard', app); if (!card) return;
      const it = A.items[i];
      it.answer = readAnswer(card, qs[i]);
      it.working = $('textarea.work', card).value;
      if (sk && !sk.isEmpty()) it.sketch = sk.toDataURL();
      else if (sk && sk.isEmpty()) it.sketch = null;
      DB.drafts[dkey] = A; save();
    }
    const done = (it, q) => H.workingIsEnough(it.working, q.ans) || !!it.sketch;
    const answered = (it, q) => (Array.isArray(it.answer) ? it.answer.every((x) => String(x).trim()) : String(it.answer).trim() !== '');
    function show() {
      const q = qs[i], it = A.items[i];
      setNav('home');
      app.innerHTML = `
        <nav class="crumbs"><span>${esc(A.title)}</span></nav>
        <div class="dots" role="navigation" aria-label="Questions">${qs.map((qq, k) => `<button type="button" class="dot ${k === i ? 'cur' : ''} ${answered(A.items[k], qq) && done(A.items[k], qq) ? 'done' : answered(A.items[k], qq) || A.items[k].working ? 'half' : ''}" data-k="${k}" aria-label="Question ${k + 1}">${k + 1}</button>`).join('')}</div>
        <div class="card qcard">
          <div class="qtop"><span class="pill">Question ${i + 1} of ${qs.length}</span>${A.kind === 'test' ? `<span class="muted">${esc(topicById(q.topicId).sub + ' ' + topicById(q.topicId).title)}</span>` : ''}</div>
          <div class="qtext">${pretty(q.q)}</div>
          ${workBox(q, it.working)}
          ${answerField(q, 'a' + i, it.answer)}
          <div class="row between"><button class="btn ghost" id="prev" type="button" ${i === 0 ? 'disabled' : ''}>← Back</button>
          ${i < qs.length - 1 ? `<button class="btn primary" id="next" type="button">Next →</button>` : `<button class="btn primary" id="submit" type="button">Finish &amp; submit</button>`}</div>
        </div>
        <p class="muted small center">Your answers are saved on this device as you go.</p>`;
      const card = $('.qcard', app);
      sk = mountSketch(card, q, it.sketch, () => { dirty = true; });
      let tmr = null;
      card.addEventListener('input', () => { dirty = true; clearTimeout(tmr); tmr = setTimeout(stash, 1200); });
      card.addEventListener('change', () => { dirty = true; stash(); });
      $$('.dot').forEach((d) => d.addEventListener('click', () => { stash(); i = Number(d.dataset.k); show(); }));
      $('#prev').addEventListener('click', () => { stash(); i--; show(); });
      const nx = $('#next'); if (nx) nx.addEventListener('click', () => { stash(); i++; show(); });
      const sb = $('#submit'); if (sb) sb.addEventListener('click', () => { stash(); trySubmit(); });
      window.scrollTo(0, 0);
    }
    function trySubmit() {
      const missing = [], noAns = [];
      A.items.forEach((it, k) => { if (!done(it, qs[k])) missing.push(k + 1); if (!answered(it, qs[k])) noAns.push(k + 1); });
      if (missing.length) {
        toast('Show your working for question' + (missing.length > 1 ? 's ' : ' ') + missing.join(', ') + ' before submitting.', true);
        i = missing[0] - 1; show(); return;
      }
      if (noAns.length) { confirmBox(`You have not given a final answer for question${noAns.length > 1 ? 's' : ''} ${noAns.join(', ')}. Submit anyway?`, 'Submit', 'Go back').then((ok) => { if (ok) finish(); else { i = noAns[0] - 1; show(); } }); return; }
      finish();
    }
    function finish() {
      let score = 0, max = 0;
      A.items.forEach((it, k) => {
        const q = qs[k];
        const r = H.checkAnswer(q.ans, it.answer);
        it.ok = r.ok; it.msg = r.msg; it.qText = plainQ(q);
        if (r.ok !== null) { max++; if (r.ok) score++; }
        const wc = H.checkWorking(it.working, q.ctx || { kind: 'arith' });
        it.wc = { ok: wc.filter((x) => x.status === 'ok').length, bad: wc.filter((x) => x.status === 'bad').length };
      });
      Object.assign(A, { score, max, at: Date.now(), v: APPV, learner: { name: p.name, grade: p.grade, cls: p.cls, school: p.school } });
      (DB.attempts[p.id] = DB.attempts[p.id] || []).push(A);
      delete DB.drafts[dkey];
      dirty = false;
      if (!save()) { (DB.attempts[p.id] || []).pop(); return; }
      leaveGuard = null;
      location.hash = '#/r/' + A.id;
    }
    show();
  }
  function confirmBox(msg, yes = 'Yes', no = 'Cancel') {
    return new Promise((res) => {
      const d = document.createElement('div');
      d.className = 'modal';
      d.innerHTML = `<div class="mbox" role="dialog" aria-modal="true" aria-labelledby="mtxt"><p id="mtxt">${esc(msg)}</p><div class="row end"><button class="btn ghost" type="button" data-v="0">${esc(no)}</button><button class="btn primary" type="button" data-v="1">${esc(yes)}</button></div></div>`;
      document.body.appendChild(d);
      const close = (v) => { d.remove(); document.removeEventListener('keydown', key); res(v); };
      const key = (e) => { if (e.key === 'Escape') close(false); };
      document.addEventListener('keydown', key);
      d.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) close(b.dataset.v === '1'); else if (e.target === d) close(false); });
      $('[data-v="1"]', d).focus();
    });
  }

  /* ---------------- results ---------------- */
  function findAttempt(id) {
    for (const pid in DB.attempts) { const a = DB.attempts[pid].find((x) => x.id === id); if (a) return { a, pid }; }
    return null;
  }
  function renderAttempt(a, opts = {}) {
    const marks = DB.marks[a.id] || {};
    return a.items.map((it, k) => {
      const q = makeQ(it.topicId, it.genIndex, it.seed);
      if (!q) return `<div class="card"><p>Question ${k + 1} could not be rebuilt.</p></div>`;
      const r = H.checkAnswer(q.ans, it.answer);
      const mismatch = it.qText && plainQ(q) !== it.qText;
      const sketchOk = it.sketch && /^data:image\/(jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(it.sketch);
      const m = marks[k] || {};
      return `<section class="card rq ${r.ok ? 'ok' : r.ok === false ? 'no' : ''}">
        <div class="qtop"><span class="pill ${r.ok ? 'g' : 'r'}">${k + 1}. ${r.ok ? '✓ Correct' : '✗ Incorrect'}</span><span class="muted small">${esc(topicById(it.topicId).sub + ' ' + topicById(it.topicId).title)}</span></div>
        ${mismatch ? `<p class="note warn small">This question was made by an older version of Hatua. The learner saw: “${esc(it.qText)}”</p>` : ''}
        <div class="qtext">${pretty(q.q)}</div>
        <p><b>Answer given:</b> ${pretty(answerShown(q, it.answer))} ${r.msg ? `<small class="muted">(${esc(r.msg)})</small>` : ''}</p>
        <h5>Working</h5>${workingReport(it.working || '', q)}
        ${sketchOk ? `<img class="sk-img" alt="Learner's sketch" src="${it.sketch}">` : ''}
        ${opts.teacher ? `<div class="tmark" data-k="${k}"><label>Method marks <select data-f="m"><option value="">—</option>${[0, 1, 2].map((v) => `<option ${String(m.m) === String(v) ? 'selected' : ''}>${v}</option>`).join('')}</select> / 2</label><label>Comment <input data-f="c" maxlength="200" value="${esc(m.c || '')}"></label></div>`
          : m.m !== undefined || m.c ? `<p class="note">Teacher: ${m.m !== undefined && m.m !== '' ? `<b>${esc(m.m)}/2 method marks</b> ` : ''}${esc(m.c || '')}</p>` : ''}
        <details ${r.ok ? '' : 'open'}><summary>Show model working</summary>${modelWorking(q)}</details>
      </section>`;
    }).join('');
  }
  function rescore(a) {
    let score = 0, max = 0;
    a.items.forEach((it) => { const q = makeQ(it.topicId, it.genIndex, it.seed); if (!q) return; const r = H.checkAnswer(q.ans, it.answer); if (r.ok !== null) { max++; if (r.ok) score++; } });
    return { score, max };
  }
  function result(id) {
    setNav('progress');
    const f = findAttempt(id);
    if (!f) { app.innerHTML = `<div class="card"><p>That attempt was not found on this device.</p><a class="btn" href="#/progress">My work</a></div>`; return; }
    const a = f.a; const { score, max } = rescore(a);
    const P = pct(score, max);
    const steps = a.items.reduce((s, it) => s + ((it.wc && it.wc.ok) || 0), 0), bad = a.items.reduce((s, it) => s + ((it.wc && it.wc.bad) || 0), 0);
    app.innerHTML = `
      <nav class="crumbs"><a href="#/progress">My work</a> › ${esc(a.title)}</nav>
      <section class="card scorecard">
        <div class="ring" style="--p:${P}"><b>${P}%</b></div>
        <div><h1>${score} / ${max} correct</h1><p>${esc(a.learner.name)} · ${esc(a.title)} · ${fmtDate(a.at)}</p>
        <p class="muted">Working: ${steps} step${steps === 1 ? '' : 's'} checked correct${bad ? `, ${bad} step${bad > 1 ? 's' : ''} with a mistake` : ''}.</p>
        <p>${P >= 80 ? 'Excellent work — try the next topic or a mixed test.' : P >= 50 ? 'Good effort. Look at the ✗ lines in your working and the model working, then practise again.' : 'Keep going. Re-read the lesson, practise a few questions, then try again.'}</p>
        <div class="row noprint"><button class="btn primary" id="dl" type="button">Download for teacher</button><button class="btn" id="pr" type="button">Print / Save as PDF</button>${a.kind === 'topic' ? `<a class="btn ghost" href="#/t/${a.topicId}/practice">Practise more</a>` : ''}</div></div>
      </section>
      ${renderAttempt(a)}`;
    $('#dl').addEventListener('click', () => downloadReport([a], a.learner));
    $('#pr').addEventListener('click', () => window.print());
  }

  /* ---------------- reports ---------------- */
  function downloadReport(attempts, learner) {
    const data = { app: 'hatua', v: APPV, made: Date.now(), learner, attempts };
    const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
    const a = document.createElement('a');
    const safe = String(learner.name || 'learner').replace(/[^\w]+/g, '-').replace(/^-|-$/g, '');
    a.href = URL.createObjectURL(blob);
    a.download = `Hatua-${safe}-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast('Report downloaded. Send the file to your teacher (WhatsApp, email or flash disk).');
  }

  /* ---------------- progress ---------------- */
  function progress() {
    setNav('progress');
    const p = me();
    const at = (DB.attempts[p.id] || []).slice().reverse();
    const pr = DB.practice[p.id] || {};
    const tried = Object.values(pr).reduce((s, x) => s + x.tried, 0), correct = Object.values(pr).reduce((s, x) => s + x.correct, 0);
    app.innerHTML = `
      <section class="hero small"><h1>My work</h1><p>${esc(p.name)} · Grade ${p.grade}${p.cls ? ' · ' + esc(p.cls) : ''}</p></section>
      <div class="grid stats"><div class="card stat"><b>${at.length}</b><span>assessments done</span></div><div class="card stat"><b>${tried}</b><span>practice questions</span></div><div class="card stat"><b>${pct(correct, tried)}%</b><span>practice accuracy</span></div></div>
      <div class="card"><div class="row between"><h2>Assessments</h2>${at.length ? `<button class="btn" id="dlall" type="button">Download all for teacher</button>` : ''}</div>
      ${at.length ? `<table class="tbl"><thead><tr><th>Date</th><th>Assessment</th><th>Score</th><th></th></tr></thead><tbody>${at.map((a) => `<tr><td>${fmtDate(a.at)}</td><td>${esc(a.title)}</td><td><b>${a.score}/${a.max}</b></td><td><a href="#/r/${a.id}">Open</a> · <button class="linkbtn del" data-id="${a.id}" type="button">Delete</button></td></tr>`).join('')}</tbody></table>` : '<p class="muted">No assessments yet. Open a topic and take its assessment.</p>'}</div>`;
    const d = $('#dlall'); if (d) d.addEventListener('click', () => downloadReport(DB.attempts[p.id], { name: p.name, grade: p.grade, cls: p.cls, school: p.school }));
    $$('.del').forEach((b) => b.addEventListener('click', () => {
      confirmBox('Delete this attempt from this device? Download it first if your teacher needs it.', 'Delete').then((ok) => {
        if (!ok) return;
        DB.attempts[p.id] = DB.attempts[p.id].filter((a) => a.id !== b.dataset.id); save(); progress();
      });
    }));
  }

  /* ---------------- teacher ---------------- */
  const TKEY = 'hatua.teacher.v1';
  let T = (() => { try { return JSON.parse(localStorage.getItem(TKEY)) || { reports: [] }; } catch (e) { return { reports: [] }; } })();
  const saveT = () => { try { localStorage.setItem(TKEY, JSON.stringify(T)); } catch (e) { toast('Teacher storage is full. Remove some reports.', true); } };
  function validReport(d) {
    if (!d || d.app !== 'hatua' || !Array.isArray(d.attempts) || !d.learner) return null;
    const L = { name: String(d.learner.name || 'Unknown').slice(0, 60), grade: Number(d.learner.grade) || '', cls: String(d.learner.cls || '').slice(0, 30), school: String(d.learner.school || '').slice(0, 80) };
    const attempts = d.attempts.filter((a) => a && typeof a.id === 'string' && Array.isArray(a.items)).map((a) => ({
      id: String(a.id).slice(0, 40).replace(/[^\w-]/g, ''), kind: a.kind === 'test' ? 'test' : 'topic', topicId: String(a.topicId || ''), title: String(a.title || '').slice(0, 80), grade: Number(a.grade) || '', at: Number(a.at) || 0,
      items: a.items.slice(0, 40).filter((it) => it && topicById(it.topicId) && topicById(it.topicId).gens[Number(it.genIndex)]).map((it) => ({
        topicId: it.topicId, genIndex: Number(it.genIndex), seed: Number(it.seed) >>> 0,
        answer: Array.isArray(it.answer) ? it.answer.slice(0, 2).map((x) => String(x).slice(0, 80)) : String(it.answer == null ? '' : it.answer).slice(0, 200),
        working: String(it.working || '').slice(0, 5000), qText: String(it.qText || '').slice(0, 2000),
        sketch: typeof it.sketch === 'string' && /^data:image\/(jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(it.sketch) && it.sketch.length < 600000 ? it.sketch : null,
      })),
      learner: L,
    }));
    return { learner: L, attempts };
  }
  function teacher() {
    setNav('teacher');
    const rows = [];
    for (const rep of T.reports) for (const a of rep.attempts) { const s = rescore(a); rows.push({ rep, a, s }); }
    rows.sort((x, y) => (x.rep.learner.name + x.a.at).localeCompare(y.rep.learner.name + y.a.at));
    const methodTotal = (a) => { const m = DB.marks[a.id] || {}; const vals = Object.values(m).map((x) => x.m).filter((x) => x !== '' && x !== undefined); return vals.length ? vals.reduce((s, x) => s + Number(x), 0) + '/' + a.items.length * 2 : '—'; };
    app.innerHTML = `
      <section class="hero small"><h1>Teacher</h1><p>Open the report files your learners send you. Hatua rebuilds every question and marks every answer again itself, so scores cannot be edited in the file.</p></section>
      <div class="card"><label class="btn primary file">Open learner reports<input type="file" id="files" accept=".json,application/json" multiple hidden></label>
      ${rows.length ? `<button class="btn" id="csv" type="button">Download class results (CSV)</button><button class="btn ghost" id="clear" type="button">Remove all reports</button>` : ''}
      <p class="muted small">Reports stay on this device. Nothing is uploaded.</p></div>
      ${rows.length ? `<div class="card"><table class="tbl"><thead><tr><th>Learner</th><th>Class</th><th>Assessment</th><th>Date</th><th>Answers</th><th>Method marks</th><th></th></tr></thead><tbody>
        ${rows.map(({ rep, a, s }) => `<tr><td>${esc(rep.learner.name)}</td><td>${esc(rep.learner.cls)}</td><td>${esc(a.title)}</td><td>${a.at ? fmtDate(a.at) : ''}</td><td><b>${s.score}/${s.max}</b></td><td data-mt="${esc(a.id)}">${methodTotal(a)}</td><td><button class="linkbtn open" type="button" data-id="${esc(a.id)}">Review</button></td></tr>`).join('')}
      </tbody></table></div>` : `<div class="card"><p class="muted">No reports opened yet. Learners download their report from the results page (“Download for teacher”) and send you the file.</p></div>`}
      <div id="review"></div>`;
    $('#files').addEventListener('change', async (e) => {
      let added = 0, badFiles = 0;
      for (const file of e.target.files) {
        if (file.size > 8e6) { badFiles++; continue; }
        try {
          const d = validReport(JSON.parse(await file.text()));
          if (!d) { badFiles++; continue; }
          for (const a of d.attempts) {
            const exists = T.reports.some((r) => r.attempts.some((x) => x.id === a.id));
            if (exists) continue;
            let rep = T.reports.find((r) => r.learner.name === d.learner.name && r.learner.cls === d.learner.cls);
            if (!rep) { rep = { learner: d.learner, attempts: [] }; T.reports.push(rep); }
            rep.attempts.push(a); added++;
          }
        } catch (err) { badFiles++; }
      }
      saveT();
      toast(`${added} assessment${added === 1 ? '' : 's'} added${badFiles ? `, ${badFiles} file${badFiles > 1 ? 's' : ''} could not be read` : ''}.`, badFiles > 0);
      teacher();
    });
    const c = $('#clear'); if (c) c.addEventListener('click', () => confirmBox('Remove all opened reports from this device? Your method marks are kept.', 'Remove').then((ok) => { if (ok) { T = { reports: [] }; saveT(); teacher(); } }));
    const cv = $('#csv'); if (cv) cv.addEventListener('click', () => {
      const q = (s) => '"' + String(s).replace(/"/g, '""') + '"';
      const lines = [['Learner', 'Class', 'School', 'Assessment', 'Date', 'Correct', 'Out of', 'Percent', 'Method marks'].map(q).join(',')];
      rows.forEach(({ rep, a, s }) => lines.push([rep.learner.name, rep.learner.cls, rep.learner.school, a.title, a.at ? new Date(a.at).toISOString().slice(0, 10) : '', s.score, s.max, pct(s.score, s.max), methodTotal(a)].map(q).join(',')));
      const blob = new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv' });
      const el = document.createElement('a'); el.href = URL.createObjectURL(blob); el.download = 'Hatua-class-results.csv'; document.body.appendChild(el); el.click(); el.remove();
    });
    $$('.open').forEach((b) => b.addEventListener('click', () => {
      const r = rows.find((x) => x.a.id === b.dataset.id);
      const box = $('#review');
      box.innerHTML = `<div class="card"><h2>${esc(r.rep.learner.name)} — ${esc(r.a.title)}</h2><p><b>${r.s.score}/${r.s.max}</b> answers correct (re-marked by Hatua). Award up to 2 method marks per question for the working.</p></div>${renderAttempt(r.a, { teacher: true })}`;
      $$('.tmark', box).forEach((tm) => tm.addEventListener('change', (e) => {
        const k = tm.dataset.k; const m = (DB.marks[r.a.id] = DB.marks[r.a.id] || {});
        m[k] = m[k] || {}; m[k][e.target.dataset.f] = e.target.value; save();
        const cell = $$('[data-mt]').find((c) => c.dataset.mt === r.a.id); if (cell) cell.textContent = methodTotal(r.a);
      }));
      box.scrollIntoView({ behavior: 'smooth' });
    }));
  }

  /* ---------------- static pages ---------------- */
  function help() {
    setNav('');
    app.innerHTML = `<article class="card lesson"><h1>How to type maths</h1>
      <table class="pv"><tr><th>To write</th><th>Type</th><th>Example</th></tr>
      <tr><td>Fraction</td><td><code>/</code></td><td><code>3/4</code></td></tr><tr><td>Mixed number</td><td>whole, space, fraction</td><td><code>2 1/3</code></td></tr>
      <tr><td>Multiply</td><td><code>×</code> or <code>*</code> or <code>x</code> between numbers</td><td><code>6 × 7</code></td></tr><tr><td>Divide</td><td><code>÷</code></td><td><code>7 ÷ 3/5</code></td></tr>
      <tr><td>Power</td><td><code>^</code> or <code>²</code></td><td><code>5^2</code>, <code>5²</code></td></tr><tr><td>Square root</td><td><code>√</code> or <code>sqrt</code></td><td><code>√144</code></td></tr>
      <tr><td>Pi</td><td><code>π</code> or <code>pi</code></td><td><code>2 × π × 7</code></td></tr><tr><td>Rounded value</td><td><code>≈</code></td><td><code>10/3 ≈ 3.33</code></td></tr>
      <tr><td>Inequalities</td><td><code>&lt;= &gt;=</code> or <code>≤ ≥</code></td><td><code>-1 &lt; x &lt;= 4</code></td></tr><tr><td>Standard form</td><td><code>x 10^</code></td><td><code>3.4 x 10^5</code></td></tr>
      <tr><td>Ratio</td><td><code>:</code></td><td><code>2 : 3</code></td></tr><tr><td>Time</td><td>24-hour or a.m./p.m.</td><td><code>15:45</code>, <code>3:45 pm</code></td></tr></table>
      <h2>How the working checker reads your steps</h2>
      <ul><li>Write <b>one step per line</b>. A line can be a chain: <code>3/4 + 1/6 = 9/12 + 2/12 = 11/12</code></li>
      <li>A line that starts with <code>=</code> continues from the line above.</li>
      <li>Labels are fine: <code>Area = 1/2 × 6 × 4 = 12 cm²</code>. Units such as cm, kg, km/h and KES are understood, and conversions like <code>4 h = 240 min</code> are checked.</li>
      <li>✓ means the step is correct, ✗ means a mistake on that line, ≈ means you rounded (write ≈ when you round), · means the line is words or something the checker does not test.</li>
      <li>In algebra the checker tests that every equation is balanced and every simplification is equal to the one before.</li></ul>
      <p class="tip">The checker helps you find mistakes, but your teacher has the final word on your working.</p></article>`;
  }
  function about() {
    setNav('');
    app.innerHTML = `<article class="card lesson"><h1>About Hatua</h1>
      <p><b>Hatua</b> (Kiswahili for “step”) helps Junior School learners learn Mathematics one step at a time. It covers every sub-strand in the KICD Grade 7 and Grade 8 Mathematics curriculum designs (2024): Numbers, Algebra, Measurements, Geometry, and Data Handling and Probability.</p>
      <p>Every question is generated by the computer, and its answer and model working are worked out by the computer too. Automated tests check tens of thousands of generated questions to make sure every model answer is correct and every model step passes the working checker.</p>
      <h2>Privacy</h2><ul><li>Hatua has no accounts and no server. Names, answers and working are stored <b>only in this browser</b> on this device.</li><li>Nothing leaves the device unless you download a report and send it yourself.</li><li>Clearing the browser’s data deletes your saved work, so download reports you need to keep.</li></ul>
      <h2>Limits</h2><ul><li>Constructions are done with real instruments on paper; Hatua checks your measurements (within a tolerance) and keeps your sketch for your teacher.</li><li>The mobile money and postal tables are samples for practice, not real tariffs.</li><li>Hatua is independent and is not an official KICD or KNEC product.</li></ul>
      <p class="muted small">Version ${APPV}</p></article>`;
  }

  updateWho();
  route();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();

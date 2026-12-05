/* Hatua app: routing, learner profiles, lessons, practice, assessments, reports, teacher view. */
(function () {
  'use strict';
  const H = window.H;
  const app = document.getElementById('app');
  const APPV = 2;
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

  /* ---------------- learner accounts ---------------- */
  const C = H.cloud;
  const MAXA = 6; // first attempt + 5 retries
  const LS_KEY = 'hatua.lsess';
  let LS = (() => { try { return JSON.parse(localStorage.getItem(LS_KEY)); } catch (e) { return null; } })();
  const saveLS = () => { try { if (LS) localStorage.setItem(LS_KEY, JSON.stringify(LS)); else localStorage.removeItem(LS_KEY); } catch (e) { /* full */ } };
  const acctId = (lid) => 'acct-' + lid;
  function ensureAcctProfile() {
    if (!LS) return null;
    const id = acctId(LS.learner.id);
    let p = DB.profiles.find((x) => x.id === id);
    if (!p) { p = { id, created: Date.now() }; DB.profiles.push(p); }
    Object.assign(p, { name: LS.learner.name, grade: LS.class.grade, cls: LS.class.name, school: '', acct: true, username: LS.learner.username, code: LS.class.code });
    return p;
  }
  if (LS) { ensureAcctProfile(); save(); }
  /** attempts for one assessment, oldest first, not counting refused ones */
  const attemptsFor = (pid, akey) => (DB.attempts[pid] || []).filter((a) => a.topicId === akey && !a.rejected).sort((x, y) => x.at - y.at);
  function attemptSummary(pid, akey) {
    const list = attemptsFor(pid, akey);
    const ps = list.map((a) => { const s = rescore(a); return pct(s.score, s.max); });
    return { list, n: list.length, first: list.length ? ps[0] : null, avg: ps.length ? Math.round(ps.reduce((s, x) => s + x, 0) / ps.length) : null, left: Math.max(0, MAXA - list.length) };
  }
  const tryLabel = (no) => (no === 1 ? 'First attempt' : 'Retry ' + (no - 1) + ' of ' + (MAXA - 1));
  let syncing = null;
  /** send unsent attempts, then pull the learner's attempts (and teacher comments) from the server */
  function sync() {
    if (!LS) return Promise.resolve(false);
    if (syncing) return syncing.then(() => sync()); // a run already going may have missed new work
    syncing = (async () => {
      const p = ensureAcctProfile();
      const mine = (DB.attempts[p.id] = DB.attempts[p.id] || []);
      try {
        for (const a of mine.filter((x) => !x.sent && !x.rejected)) {
          const r = await C.rpc('hatua_submit_attempt', { p_token: LS.token, p_id: a.id, p_akey: a.topicId, p_kind: a.kind, p_title: a.title, p_items: a.items, p_score: a.score, p_max: a.max });
          if (r && r.no) { a.no = r.no; a.sent = true; }
          else if (r && r.error === 'limit') { a.rejected = true; }
          else if (r && r.error === 'session') { sessionLost(); return false; }
        }
        const r = await C.rpc('hatua_my_attempts', { p_token: LS.token });
        if (r && r.error === 'session') { sessionLost(); return false; }
        if (!r || !Array.isArray(r.attempts)) return false;
        for (const s of r.attempts) {
          let a = mine.find((x) => x.id === s.id);
          if (!a) {
            a = { id: s.id, kind: s.kind, topicId: s.akey, title: s.title, grade: p.grade, items: s.items, at: s.at, v: APPV, learner: { name: p.name, grade: p.grade, cls: p.cls, school: '' } };
            Object.assign(a, rescore(a)); mine.push(a);
          }
          a.no = s.no; a.sent = true; delete a.rejected;
          if (s.marks && Object.keys(s.marks).length) DB.marks[a.id] = s.marks;
        }
        save();
        return true;
      } catch (e) { if (!e.offline) console.warn(e); return false; }
      finally { syncing = null; }
    })();
    return syncing;
  }
  function sessionLost() {
    LS = null; saveLS(); DB.current = null; save();
    toast('Please sign in again with your class code, username and PIN.', true);
    location.hash = '#/learners';
  }
  const unsent = (pid) => (DB.attempts[pid] || []).filter((a) => !a.sent && !a.rejected).length;
  window.addEventListener('online', () => sync());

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
    $('#who').textContent = p ? p.name.split(' ')[0] + (p.acct ? ' · ' + p.cls : ' · G' + p.grade) : 'Sign in';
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
    const s = f.selectionStart != null ? f.selectionStart : f.value.length, en = f.selectionEnd != null ? f.selectionEnd : f.value.length;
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

  const isWords = (q) => !!(q.ctx && q.ctx.kind === 'words');
  function workingReport(text, q) {
    if (q.ctx && q.ctx.kind === 'words') {
      const t = String(text || '').trim();
      return t ? `<blockquote class="expl">${esc(t).replace(/\n/g, '<br>')}</blockquote>` : '<p class="muted">No explanation written.</p>';
    }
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
    const W = isWords(q);
    return `<div class="model"><div class="row between nomargin"><h5>${W ? 'Why this is the answer' : 'Model working'}</h5><button class="btn small playsteps noprint" type="button" data-t="${esc(q.topicId)}" data-g="${q.genIndex}" data-s="${q.seed}">▶ Play the steps</button></div><ol>${q.steps.map((s) => `<li>${pretty(esc(s))}</li>`).join('')}</ol><p class="final">Answer: <b>${pretty(q.answerText)}</b></p></div>`;
  }

  // "Play the steps": animate the model working of this exact question
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.playsteps'); if (!b) return;
    const q = makeQ(b.dataset.t, Number(b.dataset.g), Number(b.dataset.s) >>> 0); if (!q) return;
    const box = b.closest('.model'); const host = document.createElement('div');
    box.replaceWith(host);
    H.clip.mount(host, [H.clip.exampleScene(q, '')], { pretty, autoplay: true });
  });

  /* ---------------- routes ---------------- */
  const routes = [
    [/^#?\/?$/, home],
    [/^#\/learners$/, learners],
    [/^#\/t\/([\w-]+)(?:\/(learn|practice|assess))?$/, topic],
    [/^#\/test\/(7|8)(?:\/([a-z]+))?$/, termTest],
    [/^#\/r\/([\w-]+)$/, result],
    [/^#\/progress$/, progress],
    [/^#\/teacher$/, teacher],
    [/^#\/teacher\/c\/([\w-]+)$/, teacherClass],
    [/^#\/teacher\/a\/([\w-]+)\/([\w-]+)$/, teacherAttempt],
    [/^#\/teacher\/files$/, teacherFiles],
    [/^#\/help$/, help],
    [/^#\/about$/, about],
  ];
  let leaveGuard = null;
  let routeSeq = 0;
  window.addEventListener('beforeunload', (e) => { if (leaveGuard && leaveGuard()) { e.preventDefault(); e.returnValue = ''; } });
  function route() {
    const h = location.hash || '#/';
    for (const [re, fn] of routes) {
      const m = re.exec(h);
      if (m) {
        const open = [learners, teacher, teacherClass, teacherAttempt, teacherFiles, help, about];
        if (!me() && open.indexOf(fn) < 0) { learners(); updateWho(); return; }
        leaveGuard = null;
        routeSeq++;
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
    const list = DB.profiles.filter((p) => !p.acct);
    const cur = me();
    const n = LS ? unsent(acctId(LS.learner.id)) : 0;
    app.innerHTML = `
      <section class="hero small"><h1>Who is learning?</h1><p>Sign in with the class code from your teacher, or practise without an account.</p></section>
      ${C.live ? '' : `<p class="note warn small">Test mode: Hatua is not connected to its server yet, so accounts are kept on this device only.</p>`}
      ${LS ? `<div class="card"><h2>Signed in</h2><p><b>${esc(LS.learner.name)}</b> · ${esc(LS.class.name)} (Grade ${LS.class.grade}) · username <code>${esc(LS.learner.username)}</code></p>
        ${n ? `<p class="note warn small">${n} finished assessment${n > 1 ? 's have' : ' has'} not reached your teacher yet. Connect to the internet and open Hatua again.</p>` : ''}
        <div class="row">${cur && cur.acct ? '' : `<button class="btn primary" id="useacct" type="button">Continue as ${esc(LS.learner.name.split(' ')[0])}</button>`}<a class="btn ${cur && cur.acct ? 'primary' : ''}" href="#/">Go to topics</a><button class="btn ghost" id="lout" type="button">Sign out</button></div></div>`
      : `<form class="card form" id="lin" autocomplete="off">
        <h2>Sign in with your class code</h2>
        <label>Class code<input name="code" required maxlength="6" autocapitalize="characters" spellcheck="false" placeholder="e.g. K7BQ3M" style="text-transform:uppercase"></label>
        <label>Username<input name="user" required maxlength="15" autocapitalize="off" spellcheck="false" placeholder="e.g. achieng"></label>
        <label>PIN<input name="pin" required inputmode="numeric" pattern="[0-9]{4}" maxlength="4" type="password" placeholder="4 digits"></label>
        <button class="btn primary" type="submit">Sign in</button>
        <p class="muted small">Your teacher gives you the class code, your username and your PIN. Forgot your PIN? Ask your teacher for a new one.</p>
      </form>`}
      <h2 class="sect">Practise without an account</h2>
      <p class="muted small">Work is kept only on this device. Your teacher sees it only if you download a report and send it.</p>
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
    const ua = $('#useacct'); if (ua) ua.addEventListener('click', () => { DB.current = ensureAcctProfile().id; save(); go(); });
    const lo = $('#lout'); if (lo) lo.addEventListener('click', async () => {
      const pid = acctId(LS.learner.id);
      await sync();
      const left = unsent(pid);
      const ok = await confirmBox(left ? `${left} assessment${left > 1 ? 's have' : ' has'} not been sent to your teacher. If you sign out now ${left > 1 ? 'they' : 'it'} will be lost. Sign out anyway?` : 'Sign out? Your work is saved for your teacher. Sign in again any time.', 'Sign out');
      if (!ok) return;
      C.rpc('hatua_learner_logout', { p_token: LS.token }).catch(() => {});
      // shared phones: remove this learner's copy from the device
      delete DB.attempts[pid]; delete DB.practice[pid];
      Object.keys(DB.drafts).forEach((k) => { if (k.indexOf(pid + ':') === 0) delete DB.drafts[k]; });
      DB.profiles = DB.profiles.filter((p) => p.id !== pid);
      if (DB.current === pid) DB.current = null;
      LS = null; saveLS(); save(); updateWho(); learners();
    });
    const lin = $('#lin'); if (lin) lin.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(lin), btn = $('button[type=submit]', lin);
      btn.disabled = true; btn.textContent = 'Signing in…';
      let r;
      try { r = await C.rpc('hatua_learner_login', { p_code: String(fd.get('code')).trim().toUpperCase(), p_username: String(fd.get('user')).trim().toLowerCase(), p_pin: String(fd.get('pin')).trim() }); }
      catch (err) { r = { error: err.offline ? 'offline' : 'x' }; }
      btn.disabled = false; btn.textContent = 'Sign in';
      if (!r || !r.token) {
        const why = { wrong: 'The class code, username or PIN is not right. Check them and try again.', locked: `Too many wrong PINs. Try again in ${r && r.minutes} minute${r && r.minutes > 1 ? 's' : ''}, or ask your teacher for a new PIN.`, offline: 'No internet connection. Connect and try again.' };
        toast(why[r && r.error] || 'Could not sign in. Try again.', true); return;
      }
      LS = { token: r.token, learner: r.learner, class: r.class }; saveLS();
      DB.current = ensureAcctProfile().id; save();
      toast('Welcome, ' + r.learner.name.split(' ')[0] + '!');
      await sync();
      go();
    });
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
    const s = attemptSummary(pid, tid);
    const pr = (DB.practice[pid] || {})[tid] || { tried: 0, correct: 0 };
    return { s, pr };
  }
  function home() {
    setNav('home');
    const p = me();
    const g = Number(sessionStorage.getItem('hatua.grade')) || p.grade;
    const subs = H.SUBJECTS.filter((x) => H.TOPICS.some((t) => t.subject === x.id && t.grade === g));
    let sj = sessionStorage.getItem('hatua.subject') || 'maths';
    if (!subs.some((x) => x.id === sj)) sj = 'maths';
    const S = H.subjectOf(sj);
    const topics = H.TOPICS.filter((t) => t.grade === g && t.subject === sj);
    const strands = [...new Set(topics.map((t) => t.strand))];
    app.innerHTML = `
      <section class="hero">
        <p class="eyebrow">Hujambo, ${esc(p.name.split(' ')[0])}</p>
        <h1>Grade ${g} ${esc(S.name)}</h1>
        <p>${sj === 'maths' ? 'Learn a topic, practise with instant feedback, then take the assessment. <b>Show every step</b> — Hatua checks your working line by line.' : 'Learn a topic, watch its short clip, practise with instant feedback, then take the assessment. <b>Explain your answers</b> and show working for calculations.'}</p>
        ${subs.length > 1 ? `<div class="seg tabs subj" role="tablist" aria-label="Subject">${subs.map((x) => `<button role="tab" aria-selected="${x.id === sj}" class="${x.id === sj ? 'on' : ''}" data-sj="${x.id}">${esc(x.short)}</button>`).join('')}</div>` : ''}
        <div class="row">
          <div class="seg tabs" role="tablist" aria-label="Grade">${[7, 8].map((x) => `<button role="tab" aria-selected="${x === g}" class="${x === g ? 'on' : ''}" data-g="${x}">Grade ${x}</button>`).join('')}</div>
          <a class="btn" href="#/test/${g}${sj === 'maths' ? '' : '/' + sj}">Grade ${g} ${esc(S.short)} mixed test</a>
        </div>
      </section>
      ${strands.map((s) => `<section class="strand"><h2>${esc(s)}</h2><div class="grid topics">${topics.filter((t) => t.strand === s).map((t) => {
        const st = topicStats(p.id, t.id);
        return `<a class="card topic" href="#/t/${t.id}"><span class="sub">${t.sub}</span><b>${esc(t.title)}</b>
          <span class="meta">${st.s.n ? `First mark: <strong>${st.s.first}%</strong>${st.s.n > 1 ? ` · Average ${st.s.avg}% (${st.s.n} tries)` : ''}` : 'Not tested yet'}${st.pr.tried ? ` · ${st.pr.correct}/${st.pr.tried} practice` : ''}</span>
          <span class="bar"><i style="width:${st.s.n ? st.s.avg : 0}%"></i></span></a>`;
      }).join('')}</div></section>`).join('')}`;
    $$('[data-g]').forEach((b) => b.addEventListener('click', () => { sessionStorage.setItem('hatua.grade', b.dataset.g); home(); }));
    $$('[data-sj]').forEach((b) => b.addEventListener('click', () => { sessionStorage.setItem('hatua.subject', b.dataset.sj); home(); }));
  }

  /* ---------------- topic ---------------- */
  function topic(id, tab = 'learn') {
    const t = topicById(id);
    if (!t) return home();
    sessionStorage.setItem('hatua.subject', t.subject); sessionStorage.setItem('hatua.grade', t.grade);
    setNav('home');
    app.innerHTML = `
      <nav class="crumbs"><a href="#/" data-gosj="${t.subject}">Grade ${t.grade} ${esc(H.subjectOf(t.subject).short)}</a> › ${esc(t.strand)}</nav>
      <header class="thead"><span class="sub big">${t.sub}</span><h1>${esc(t.title)}</h1></header>
      <div class="seg tabs wide" role="tablist">
        ${[['learn', 'Learn'], ['practice', 'Practice'], ['assess', 'Assessment']].map(([k, l]) => `<a role="tab" aria-selected="${k === tab}" class="${k === tab ? 'on' : ''}" href="#/t/${id}/${k}">${l}</a>`).join('')}
      </div>
      <div id="pane"></div>`;
    const pane = $('#pane');
    if (tab === 'learn') {
      pane.innerHTML = `<div class="card cliphost"><button class="clipstart" type="button"><span class="cplay" aria-hidden="true">▶</span><span><b>Watch: ${esc(t.title)} in about a minute</b><small>A short animated explainer with a worked example</small></span></button></div>
        <article class="card lesson">${t.lesson}</article><div class="row end"><a class="btn primary" href="#/t/${id}/practice">Start practising →</a></div>`;
      $('.clipstart', pane).addEventListener('click', () => H.clip.mount($('.cliphost', pane), H.clip.topicScenes(t, makeQ), { pretty, autoplay: true }));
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
          <h4>${isWords(q) ? 'Your reasoning' : 'Your working, checked'}</h4>${workingReport(work, q)}
          ${r.ok || tries >= 2 ? modelWorking(q) : isWords(q) ? `<p class="muted">Read the question again, think about the lesson and try again — or <button class="linkbtn" id="show" type="button">show the explanation</button>.</p>` : `<p class="muted">Look at any ✗ lines above, fix your working and try again — or <button class="linkbtn" id="show" type="button">show the model working</button>.</p>`}
          ${r.ok || tries >= 2 ? `<div class="row"><button class="btn primary" id="nxt" type="button">Next question →</button></div>` : ''}`;
        const nx = $('#nxt'); if (nx) { nx.addEventListener('click', next); nx.focus(); }
        const sh = $('#show'); if (sh) sh.addEventListener('click', () => { sh.closest('p').outerHTML = modelWorking(q) + `<div class="row"><button class="btn primary" id="nxt2" type="button">Next question →</button></div>`; $('#nxt2').addEventListener('click', next); });
      });
    }
    next();
  }
  function workBox(q, value) {
    const mcq = q.ans.type === 'mcq';
    const words = q.ctx && q.ctx.kind === 'words';
    return `<div class="workwrap">
      <label class="wlabel" for="w-${q.seed}">${words ? 'Your reasoning' : 'Your working'} <small>${mcq ? '— explain how you chose your answer' : '— one step per line'}</small></label>
      ${words ? '' : keypad()}
      <textarea class="work" id="w-${q.seed}" rows="${mcq ? 3 : 6}" spellcheck="false" autocapitalize="off" placeholder="${words ? 'e.g. I chose this because …' : mcq ? 'e.g. I compared … because …' : 'e.g.\n3/4 + 1/6\n= 9/12 + 2/12\n= 11/12'}">${esc(value || '')}</textarea>
      <details class="skd" ${q.needsSketch ? 'open' : ''}><summary>${q.needsSketch ? 'Sketch pad — draw your construction' : 'Sketch pad (optional)'}</summary><div class="skhost"></div></details>
    </div>`;
  }
  function mountSketch(card, q, image, onChange) {
    const host = $('.skhost', card);
    if (!host) return null;
    return H.sketchPad(host, { image, onChange });
  }

  /* ---------------- assessments ---------------- */
  /** the attempts card shared by topic assessments and mixed tests */
  function triesCard(s) {
    if (!s.n) return '';
    return `<div class="card"><div class="tries"><div><span>First mark</span><b>${s.first}%</b></div><div><span>Retries used</span><b>${s.n - 1} of ${MAXA - 1}</b></div>${s.n > 1 ? `<div><span>Average of ${s.n} attempts</span><b>${s.avg}%</b></div>` : ''}</div>
      <ul class="list">${s.list.slice().reverse().map((a, k) => { const sc = rescore(a); return `<li><a href="#/r/${a.id}">${tryLabel(a.no || s.n - k)} · ${fmtDate(a.at)}</a><b>${sc.score}/${sc.max}${a.sent || !me().acct ? '' : ' <small class="muted">(not sent yet)</small>'}</b></li>`; }).join('')}</ul></div>`;
  }
  function startButtons(s, draft, label) {
    if (s.n >= MAXA && !draft) return `<p class="note">You have used your first attempt and all ${MAXA - 1} retries. Your final mark is the average: <b>${s.avg}%</b>.</p>`;
    const go = !s.n ? 'Start ' + label : `Retry with new questions (${s.left} left)`;
    return `<div class="row">${draft ? `<button class="btn primary" id="resume" type="button">Continue where you stopped</button>` : ''}${s.n < MAXA ? `<button class="btn ${draft ? '' : 'primary'}" id="go" type="button">${draft ? (s.n ? `Start a new retry (${s.left} left)` : 'Start a new ' + label) : go}</button>` : ''}</div>`;
  }
  function assessIntro(t, pane) {
    const p = me();
    const s = attemptSummary(p.id, t.id);
    const draft = DB.drafts[p.id + ':' + t.id];
    pane.innerHTML = `
      <div class="card">
        <h2>Topic assessment</h2>
        <ul class="ticks"><li>${QPER} questions on ${esc(t.title)}</li><li>Every question needs <b>working</b>. You cannot submit a question with an empty working box.</li><li>No hints and no checking until you submit.</li><li>Your <b>first attempt</b> gives your first mark. Then you can retry up to <b>${MAXA - 1} times</b> with new questions. Your final mark is the <b>average</b> of all your attempts.</li></ul>
        ${startButtons(s, draft, 'assessment')}
      </div>
      ${triesCard(s)}`;
    const gb = $('#go'); if (gb) gb.addEventListener('click', () => {
      const order = [];
      const gens = [...t.gens.keys()];
      const R = H.rng(seed32());
      while (order.length < QPER) order.push(...R.shuffle(gens));
      const used = new Set();
      const items = order.slice(0, QPER).map((gi) => {
        // new seed until this question differs from the others in the assessment (small fact banks can repeat)
        let seed = seed32();
        for (let k = 0; k < 25; k++) { const q = makeQ(t.id, gi, seed); if (!q || !used.has(q.q)) { if (q) used.add(q.q); break; } seed = seed32(); }
        return { topicId: t.id, genIndex: gi, seed, answer: '', working: '', sketch: null };
      });
      runAssessment({ id: H.uuid(), kind: 'topic', topicId: t.id, title: t.sub + ' ' + t.title, grade: t.grade, items, started: Date.now() });
    });
    if (draft) $('#resume').addEventListener('click', () => runAssessment(draft));
  }
  function termTest(g, sj) {
    g = Number(g);
    sj = H.SUBJECTS.some((x) => x.id === sj) ? sj : 'maths';
    const S = H.subjectOf(sj);
    const key = testKey(g, sj);
    sessionStorage.setItem('hatua.subject', sj); sessionStorage.setItem('hatua.grade', g);
    setNav('home');
    const ts = H.TOPICS.filter((t) => t.grade === g && t.subject === sj);
    const p = me();
    const s = attemptSummary(p.id, key);
    const draft = DB.drafts[p.id + ':' + key];
    app.innerHTML = `<nav class="crumbs"><a href="#/" data-gosj="${sj}">Grade ${g} ${esc(S.short)}</a> › Mixed test</nav>
      <div class="card"><h1>Grade ${g} ${esc(S.name)} mixed test</h1>
      <ul class="ticks"><li>${ts.length} questions — one from every sub-strand</li><li>${sj === 'maths' ? 'Show your working for every question' : 'Explain every answer; show working for calculations'}</li><li>Scores are worked out when you submit</li><li>First attempt = first mark, then up to ${MAXA - 1} retries with new questions. Final mark = average of all attempts.</li></ul>
      ${startButtons(s, draft, 'test')}</div>
      ${triesCard(s)}`;
    const gb = $('#go'); if (gb) gb.addEventListener('click', () => {
      const items = ts.map((t) => ({ topicId: t.id, genIndex: Math.floor(Math.random() * t.gens.length), seed: seed32(), answer: '', working: '', sketch: null }));
      runAssessment({ id: H.uuid(), kind: 'test', topicId: key, title: 'Grade ' + g + (sj === 'maths' ? '' : ' ' + S.short) + ' mixed test', grade: g, items, started: Date.now() });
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
      const before = attemptsFor(p.id, A.topicId).length;
      if (before >= MAXA) { toast(`You have already used your first attempt and all ${MAXA - 1} retries for this assessment.`, true); delete DB.drafts[dkey]; save(); dirty = false; leaveGuard = null; location.hash = '#/'; return; }
      Object.assign(A, { score, max, at: Date.now(), v: APPV, no: before + 1, learner: { name: p.name, grade: p.grade, cls: p.cls, school: p.school } });
      if (p.acct) A.sent = false;
      (DB.attempts[p.id] = DB.attempts[p.id] || []).push(A);
      delete DB.drafts[dkey];
      dirty = false;
      if (!save()) { (DB.attempts[p.id] || []).pop(); return; }
      leaveGuard = null;
      if (!p.acct) { location.hash = '#/r/' + A.id; return; }
      const sb = $('#submit'); if (sb) { sb.disabled = true; sb.textContent = 'Sending to your teacher…'; }
      sync().then(() => {
        if (A.rejected) toast('This attempt was not counted: all retries for this assessment were already used.', true);
        else if (!A.sent) toast('Saved on this phone. It will be sent to your teacher when you are online.');
        location.hash = '#/r/' + A.id;
      });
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
    const marks = opts.marks || DB.marks[a.id] || {};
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
        <h5>${isWords(q) ? 'Reasoning' : 'Working'}</h5>${workingReport(it.working || '', q)}
        ${sketchOk ? `<img class="sk-img" alt="Learner's sketch" src="${it.sketch}">` : ''}
        ${opts.teacher ? `<div class="tmark" data-k="${k}"><label>Method marks <select data-f="m"><option value="">—</option>${[0, 1, 2].map((v) => `<option ${String(m.m) === String(v) ? 'selected' : ''}>${v}</option>`).join('')}</select> / 2</label><label>Comment <input data-f="c" maxlength="200" value="${esc(m.c || '')}"></label></div>`
          : m.m !== undefined || m.c ? `<p class="note">Teacher: ${m.m !== undefined && m.m !== '' ? `<b>${esc(m.m)}/2 method marks</b> ` : ''}${esc(m.c || '')}</p>` : ''}
        <details ${r.ok ? '' : 'open'}><summary>${isWords(q) ? 'Show the explanation' : 'Show model working'}</summary>${modelWorking(q)}</details>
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
    const owner = DB.profiles.find((x) => x.id === f.pid) || {};
    const acct = !!owner.acct;
    const S = attemptSummary(f.pid, a.topicId);
    const retryHref = a.kind === 'test' ? '#/test/' + a.topicId.replace('test', '').replace('-', '/') : '#/t/' + a.topicId + '/assess';
    app.innerHTML = `
      <nav class="crumbs"><a href="#/progress">My work</a> › ${esc(a.title)}</nav>
      <section class="card scorecard">
        <div class="ring" style="--p:${P}"><b>${P}%</b></div>
        <div><h1>${score} / ${max} correct</h1><p>${esc(a.learner.name)} · ${esc(a.title)} · ${fmtDate(a.at)}</p>
        <p class="muted">Working: ${steps} step${steps === 1 ? '' : 's'} checked correct${bad ? `, ${bad} step${bad > 1 ? 's' : ''} with a mistake` : ''}.</p>
        <p>${P >= 80 ? 'Excellent work — try the next topic or a mixed test.' : P >= 50 ? 'Good effort. Look at the ✗ lines in your working and the model working, then practise again.' : 'Keep going. Re-read the lesson, practise a few questions, then try again.'}</p>
        ${a.rejected ? `<p class="note bad small">This attempt was not counted: all retries for this assessment had already been used.</p>` : ''}
        ${acct ? `<p class="small ${a.sent ? 'muted' : 'note warn'}">${a.sent ? '✓ Your teacher can see this attempt.' : 'Not sent to your teacher yet. It will be sent when you are online.'}</p>` : ''}
        <div class="row noprint">${!a.rejected && S.left > 0 ? `<a class="btn primary" href="${retryHref}">Retry with new questions (${S.left} left)</a>` : ''}${acct ? '' : `<button class="btn ${!a.rejected && S.left > 0 ? '' : 'primary'}" id="dl" type="button">Download for teacher</button>`}<button class="btn" id="pr" type="button">Print / Save as PDF</button>${a.kind === 'topic' ? `<a class="btn ghost" href="#/t/${a.topicId}/practice">Practise more</a>` : ''}</div></div>
      </section>
      ${a.rejected ? '' : `<div class="card tries">
        <div><span>This was your</span><b>${tryLabel(a.no || S.list.indexOf(a) + 1)}</b></div>
        <div><span>First mark</span><b>${S.first}%</b></div>
        <div><span>${S.n > 1 ? 'Average of ' + S.n + ' attempts' : 'Average'}</span><b>${S.n > 1 ? S.avg + '%' : '—'}</b></div>
        <div><span>Retries left</span><b>${S.left}</b></div></div>`}
      ${renderAttempt(a)}`;
    const dlb = $('#dl'); if (dlb) dlb.addEventListener('click', () => downloadReport([a], a.learner));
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
      ${at.length ? `<table class="tbl"><thead><tr><th>Date</th><th>Assessment</th><th>Attempt</th><th>Score</th><th></th></tr></thead><tbody>${at.map((a) => { const sc = rescore(a); return `<tr><td>${fmtDate(a.at)}</td><td>${esc(a.title)}</td><td>${a.rejected ? 'Not counted' : esc(tryLabel(a.no || attemptsFor(p.id, a.topicId).indexOf(a) + 1))}${p.acct && !a.sent && !a.rejected ? ' <small class="muted">(not sent)</small>' : ''}</td><td><b>${sc.score}/${sc.max}</b></td><td><a href="#/r/${a.id}">Open</a>${p.acct ? '' : ` · <button class="linkbtn del" data-id="${a.id}" type="button">Delete</button>`}</td></tr>`; }).join('')}</tbody></table>` : '<p class="muted">No assessments yet. Open a topic and take its assessment.</p>'}</div>`;
    const d = $('#dlall'); if (d && p.acct) d.remove();
    if (d && !p.acct) d.addEventListener('click', () => downloadReport(DB.attempts[p.id], { name: p.name, grade: p.grade, cls: p.cls, school: p.school }));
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
      items: cleanItems(a.items),
      learner: L,
    }));
    return { learner: L, attempts };
  }
  /** never trust stored items: keep only known questions and plain values */
  function cleanItems(items) {
    return (Array.isArray(items) ? items : []).slice(0, 40).filter((it) => it && typeof it.topicId === 'string' && topicById(it.topicId) && topicById(it.topicId).gens[Number(it.genIndex)]).map((it) => ({
      topicId: it.topicId, genIndex: Number(it.genIndex), seed: Number(it.seed) >>> 0,
      answer: Array.isArray(it.answer) ? it.answer.slice(0, 2).map((x) => String(x).slice(0, 80)) : String(it.answer == null ? '' : it.answer).slice(0, 200),
      working: String(it.working || '').slice(0, 5000), qText: String(it.qText || '').slice(0, 2000),
      sketch: typeof it.sketch === 'string' && /^data:image\/(jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(it.sketch) && it.sketch.length < 600000 ? it.sketch : null,
    }));
  }
  function cleanMarks(m) {
    const out = {};
    if (m && typeof m === 'object') Object.keys(m).slice(0, 40).forEach((k) => { if (/^\d+$/.test(k) && m[k] && typeof m[k] === 'object') out[k] = { m: ['0', '1', '2', ''].indexOf(String(m[k].m == null ? '' : m[k].m)) >= 0 ? String(m[k].m == null ? '' : m[k].m) : '', c: String(m[k].c || '').slice(0, 200) }; });
    return out;
  }
  /* ---------- teacher accounts (online) ---------- */
  const SITE = location.origin + location.pathname.replace(/index\.html$/, '');
  // QR code for the address this copy of Hatua is served from (none on test servers)
  const QR = location.host === 'hatua.odhis.co.ke' ? 'icons/qr-domain.svg' : /github\.io$/.test(location.host) ? 'icons/qr.svg' : '';
  const fresh = (n) => n === routeSeq; // ignore answers that arrive after the teacher moved on
  async function trpc(name, args) {
    try { return await C.rpc(name, args || {}, true); }
    catch (e) { return { error: e.offline ? 'offline' : 'x' }; }
  }
  function rpcFail(r) {
    if (r && r.error === 'signin') { C.teacher.signOut(); toast('Please sign in again.', true); location.hash = '#/teacher'; if (location.hash === '#/teacher') teacher(); return true; }
    if (!r || r.error) { toast(r && r.error === 'offline' ? 'No internet connection. Connect and try again.' : 'Something went wrong. Try again.', true); return true; }
    return false;
  }
  const loading = (msg) => { app.innerHTML = `<div class="card"><p class="muted">${esc(msg || 'Loading…')}</p></div>`; };
  const testNote = () => (C.live ? '' : `<p class="note warn small">Test mode: Hatua is not connected to its server yet. Teacher and learner accounts made now are kept on this device only.</p>`);

  async function teacher() {
    setNav('teacher');
    const n = routeSeq;
    if (!C.teacher.session()) return teacherSignIn();
    loading();
    const r = await trpc('hatua_teacher_home');
    if (!fresh(n)) return;
    if (r && r.error === 'signin') { await C.teacher.signOut(); return teacherSignIn(); }
    if (rpcFail(r)) { app.innerHTML = `<div class="card"><p>Could not load your classes.</p><button class="btn" type="button" onclick="location.reload()">Try again</button></div>`; return; }
    const t = r.teacher || {};
    app.innerHTML = `
      <section class="hero small"><h1>Teacher</h1><p>${t.name ? 'Mwalimu ' + esc(t.name) : esc(C.teacher.session().email)}${t.school ? ' · ' + esc(t.school) : ''}</p></section>
      ${testNote()}
      ${r.classes.length ? `<div class="grid topics">${r.classes.map((c) => `<a class="card topic" href="#/teacher/c/${esc(c.id)}"><span class="sub">Grade ${c.grade}</span><b>${esc(c.name)}</b><span class="meta">Class code <strong class="code">${esc(c.code)}</strong> · ${c.learners} learner${c.learners === 1 ? '' : 's'}</span></a>`).join('')}</div>` : `<div class="card"><p>Start by creating a class. Each class gets a <b>class code</b> that its learners use to sign in.</p></div>`}
      <form class="card form" id="newc"><h2>Create a class</h2>
        <label>Class name<input name="name" required maxlength="40" placeholder="e.g. 7 Blue"></label>
        <fieldset class="seg"><legend>Grade</legend><label><input type="radio" name="grade" value="7" checked> Grade 7</label><label><input type="radio" name="grade" value="8"> Grade 8</label></fieldset>
        <button class="btn primary" type="submit">Create class</button></form>
      <div class="card"><h2>Your details</h2><form class="form" id="tme"><label>Your name<input name="name" maxlength="60" value="${esc(t.name || '')}"></label><label>School<input name="school" maxlength="80" value="${esc(t.school || '')}"></label><button class="btn" type="submit">Save</button></form></div>
      <div class="row"><a class="btn ghost" href="#/teacher/files">Open report files from learners without accounts</a><button class="btn ghost" id="tout" type="button">Sign out</button></div>`;
    $('#newc').addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const x = await trpc('hatua_create_class', { p_name: String(fd.get('name')).trim(), p_grade: Number(fd.get('grade')) });
      if (x && x.error === 'too_many') { toast('You already have 30 classes.', true); return; }
      if (rpcFail(x)) return;
      location.hash = '#/teacher/c/' + x.id;
    });
    $('#tme').addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const x = await trpc('hatua_teacher_upsert', { p_name: String(fd.get('name')), p_school: String(fd.get('school')) });
      if (!rpcFail(x)) { toast('Saved.'); teacher(); }
    });
    $('#tout').addEventListener('click', async () => { await C.teacher.signOut(); teacher(); });
  }

  function teacherSignIn() {
    app.innerHTML = `
      <section class="hero small"><h1>Teacher</h1><p>Create classes, give learners their sign-in details, and see every assessment with the learner’s working.</p></section>
      ${testNote()}
      <div class="seg tabs wide" role="tablist"><button class="on" data-tab="in" type="button">Sign in</button><button data-tab="up" type="button">Create a teacher account</button></div>
      <form class="card form" id="tin">
        <label>Email<input name="email" type="email" required autocomplete="email"></label>
        <label>Password<input name="pw" type="password" required autocomplete="current-password" minlength="8"></label>
        <button class="btn primary" type="submit">Sign in</button>
        <button class="linkbtn" id="forgot" type="button">Forgot your password?</button>
      </form>
      <form class="card form" id="tup" hidden>
        <label>Your name<input name="name" required maxlength="60" autocomplete="name" placeholder="e.g. Jane Mwangi"></label>
        <label>School<input name="school" maxlength="80" placeholder="e.g. Kilimani Junior School"></label>
        <label>Email<input name="email" type="email" required autocomplete="email"></label>
        <label>Password <small>(at least 8 characters)</small><input name="pw" type="password" required minlength="8" autocomplete="new-password"></label>
        <label class="check"><input type="checkbox" name="ok" required> <span>I am a teacher. I will only add learners whose school or parents have agreed to Hatua keeping their name, class and assessment work.</span></label>
        <button class="btn primary" type="submit">Create account</button>
      </form>
      <p class="muted small"><a href="#/teacher/files">Open report files</a> from learners who practise without an account (no teacher account needed).</p>`;
    $$('[data-tab]').forEach((b) => b.addEventListener('click', () => {
      $$('[data-tab]').forEach((x) => x.classList.toggle('on', x === b));
      $('#tin').hidden = b.dataset.tab !== 'in'; $('#tup').hidden = b.dataset.tab !== 'up';
    }));
    const busy = (f, on, label) => { const b = $('button[type=submit]', f); b.disabled = on; b.textContent = label; };
    $('#tin').addEventListener('submit', async (e) => {
      e.preventDefault(); const f = e.target, fd = new FormData(f);
      busy(f, true, 'Signing in…');
      let r; try { r = await C.teacher.signIn(String(fd.get('email')).trim(), String(fd.get('pw'))); } catch (err) { r = { error: 'No internet connection. Connect and try again.' }; }
      busy(f, false, 'Sign in');
      if (r.error) { toast(r.error, true); return; }
      teacher();
    });
    $('#tup').addEventListener('submit', async (e) => {
      e.preventDefault(); const f = e.target, fd = new FormData(f);
      busy(f, true, 'Creating…');
      let r; try { r = await C.teacher.signUp(String(fd.get('email')).trim(), String(fd.get('pw')), String(fd.get('name')).trim(), String(fd.get('school')).trim()); } catch (err) { r = { error: 'No internet connection. Connect and try again.' }; }
      busy(f, false, 'Create account');
      if (r.error) { toast(r.error, true); return; }
      if (r.confirm) { app.innerHTML = `<div class="card"><h1>Check your email</h1><p>We sent a link to <b>${esc(fd.get('email'))}</b>. Open it to confirm your account, then come back and sign in.</p><a class="btn primary" href="#/teacher" onclick="location.reload()">Back to sign in</a></div>`; return; }
      await trpc('hatua_teacher_upsert', { p_name: String(fd.get('name')).trim(), p_school: String(fd.get('school')).trim() });
      teacher();
    });
    $('#forgot').addEventListener('click', async () => {
      const em = String($('#tin input[name=email]').value).trim();
      if (!em) { toast('Type your email first, then tap “Forgot your password?”.', true); return; }
      let r; try { r = await C.teacher.resetPassword(em); } catch (err) { r = { error: 'No internet connection.' }; }
      toast(r.error || 'If that email has an account, a reset link is on its way.', !!r.error);
    });
  }

  let TC = null; // last class opened, for the attempt review page
  async function teacherClass(cid) {
    setNav('teacher');
    const n = routeSeq;
    if (!C.teacher.session()) return teacherSignIn();
    loading();
    const r = await trpc('hatua_class_detail', { p_class: cid });
    if (!fresh(n)) return;
    if (r && r.error === 'denied') { app.innerHTML = `<div class="card"><p>That class was not found in your account.</p><a class="btn" href="#/teacher">Your classes</a></div>`; return; }
    if (rpcFail(r)) return;
    r.attempts.forEach((a) => { a.items = cleanItems(a.items); a.marks = cleanMarks(a.marks); a.topicId = a.akey; const s = rescore(a); a.p = pct(s.score, s.max); a.sc = s; });
    TC = r;
    const L = r.learners;
    const keys = [...new Set(r.attempts.map((a) => a.akey))].sort((x, y) => akeyOrder(x) - akeyOrder(y));
    const titleOf = (k) => {
      const t = topicById(k);
      if (t) return (t.subject === 'maths' ? '' : H.subjectOf(t.subject).short + ' ') + t.sub + ' ' + t.title;
      const m = /^test(\d)(?:-([a-z]+))?$/.exec(k);
      return m ? 'Grade ' + m[1] + (m[2] ? ' ' + H.subjectOf(m[2]).short : '') + ' mixed test' : k;
    };
    const sel = sessionStorage.getItem('hatua.tfilter.' + cid) || '';
    const rowsFor = (k) => L.map((l) => {
      const at = r.attempts.filter((a) => a.learner === l.id && a.akey === k).sort((x, y) => x.no - y.no);
      return { l, k, at, first: at.length ? at[0].p : null, avg: at.length ? Math.round(at.reduce((s, a) => s + a.p, 0) / at.length) : null };
    });
    const shown = sel && keys.indexOf(sel) >= 0 ? rowsFor(sel) : [].concat(...keys.map(rowsFor)).filter((x) => x.at.length);
    app.innerHTML = `
      <nav class="crumbs"><a href="#/teacher">Your classes</a> › ${esc(r.class.name)}</nav>
      <section class="card classhead"><div><span class="sub">Grade ${r.class.grade}</span><h1>${esc(r.class.name)}</h1>
        <p>Learners sign in at <b>${esc(SITE.replace(/^https?:\/\//, ''))}</b> with</p></div>
        <div class="bigcode"><span>Class code</span><b>${esc(r.class.code)}</b></div>${QR ? `<img class="qr" src="${QR}" alt="QR code that opens Hatua" width="96" height="96">` : ''}</section>
      ${testNote()}
      <div class="card"><div class="row between nomargin"><h2>Results</h2>${r.attempts.length ? `<button class="btn" id="csv" type="button">Download results (CSV)</button>` : ''}</div>
        ${keys.length ? `<label class="filter">Show <select id="flt"><option value="">All assessments taken</option>${keys.map((k) => `<option value="${esc(k)}" ${k === sel ? 'selected' : ''}>${esc(titleOf(k))}</option>`).join('')}</select></label>
        <table class="tbl"><thead><tr><th>Learner</th>${sel ? '' : '<th>Assessment</th>'}<th>First mark</th><th>Attempts</th><th>Average</th><th>Method marks</th><th></th></tr></thead><tbody>
        ${shown.map((x) => `<tr><td>${esc(x.l.name)}</td>${sel ? '' : `<td>${esc(titleOf(x.k))}</td>`}${x.at.length ? `<td><b>${x.first}%</b></td><td>${x.at.length} of ${MAXA}</td><td>${x.avg}%</td><td>${methodSum(x.at)}</td><td>${x.at.map((a) => `<a href="#/teacher/a/${esc(cid)}/${esc(a.id)}" title="${esc(tryLabel(a.no))}">${a.no === 1 ? '1st' : 'R' + (a.no - 1)}</a>`).join(' ')}</td>` : '<td colspan="5" class="muted">Not started</td>'}</tr>`).join('')}
        </tbody></table><p class="muted small">Marks are worked out again by Hatua from each question, so they cannot be changed by the learner. “1st” is the first attempt, R1–R5 are retries. Open one to see the working and give method marks.</p>`
        : '<p class="muted">No assessments yet. They appear here as soon as learners submit them.</p>'}</div>
      <div class="card lcard"><h2>Learners (${L.length})</h2>
        ${L.length ? `<table class="tbl"><thead><tr><th>Name</th><th>Username</th><th></th></tr></thead><tbody>${L.map((l) => `<tr><td>${esc(l.name)}${l.locked ? ' <small class="pill r">locked</small>' : ''}</td><td><code>${esc(l.username)}</code></td><td><button class="linkbtn pin" data-id="${esc(l.id)}" type="button">New PIN</button> · <button class="linkbtn rm" data-id="${esc(l.id)}" type="button">Remove</button></td></tr>`).join('')}</tbody></table>` : ''}
        <form class="form" id="addl"><label>Add learners <small>(one full name per line)</small><textarea name="names" rows="4" maxlength="4000" placeholder="Achieng Wanjiru&#10;Brian Otieno&#10;Faith Chebet"></textarea></label><button class="btn primary" type="submit">Add learners</button></form>
        <div id="slips"></div></div>
      <details class="card"><summary>Delete this class</summary><p>This removes the class, all its learners and all their assessments. It cannot be undone.</p><button class="btn" id="delc" type="button">Delete ${esc(r.class.name)}</button></details>`;
    const f = $('#flt'); if (f) f.addEventListener('change', () => { sessionStorage.setItem('hatua.tfilter.' + cid, f.value); teacherClass(cid); });
    const cv = $('#csv'); if (cv) cv.addEventListener('click', () => classCsv(r, titleOf));
    $('#addl').addEventListener('submit', async (e) => {
      e.preventDefault();
      const names = String(new FormData(e.target).get('names')).split(/\n/).map((s) => s.trim().replace(/\s+/g, ' ')).filter(Boolean).slice(0, 80);
      if (!names.length) return;
      const btn = $('button[type=submit]', e.target); btn.disabled = true;
      const made = [];
      for (const nm of names) {
        btn.textContent = `Adding ${made.length + 1} of ${names.length}…`;
        const x = await trpc('hatua_add_learner', { p_class: cid, p_name: nm.slice(0, 60) });
        if (x && x.error === 'too_many') { toast('A class can have at most 80 learners.', true); break; }
        if (rpcFail(x)) break;
        made.push(x);
      }
      if (made.length) showSlips(r.class, made, 'New learners');
      btn.disabled = false; btn.textContent = 'Add learners';
    });
    $$('.pin').forEach((b) => b.addEventListener('click', async () => {
      const l = L.find((x) => x.id === b.dataset.id);
      if (!(await confirmBox(`Give ${l.name} a new PIN? The old PIN stops working.`, 'New PIN'))) return;
      const x = await trpc('hatua_reset_pin', { p_learner: l.id });
      if (!rpcFail(x)) showSlips(r.class, [{ name: l.name, username: l.username, pin: x.pin }], 'New PIN');
    }));
    $$('.rm').forEach((b) => b.addEventListener('click', async () => {
      const l = L.find((x) => x.id === b.dataset.id);
      if (!(await confirmBox(`Remove ${l.name} and all of their assessments? This cannot be undone.`, 'Remove'))) return;
      const x = await trpc('hatua_delete_learner', { p_learner: l.id });
      if (!rpcFail(x)) { toast(l.name + ' removed.'); teacherClass(cid); }
    }));
    $('#delc').addEventListener('click', async () => {
      if (!(await confirmBox(`Delete ${r.class.name}, its ${L.length} learner${L.length === 1 ? '' : 's'} and all their assessments? This cannot be undone.`, 'Delete class'))) return;
      const x = await trpc('hatua_delete_class', { p_class: cid });
      if (!rpcFail(x)) { toast('Class deleted.'); location.hash = '#/teacher'; }
    });
  }
  function akeyOrder(k) { const i = H.TOPICS.findIndex((t) => t.id === k); return i >= 0 ? i : 1000 + (parseInt(k.replace('test', ''), 10) || 0); }
  /** assessment key of a mixed test; maths keeps the original 'test7' / 'test8' */
  function testKey(g, sj) { return 'test' + g + (sj && sj !== 'maths' ? '-' + sj : ''); }
  function methodSum(at) {
    let got = 0, out = 0, any = false;
    at.forEach((a) => { Object.keys(a.marks || {}).forEach((k) => { const v = a.marks[k].m; if (v !== '' && v != null) { any = true; got += Number(v); } }); out += a.items.length * 2; });
    return any ? got + '/' + out : '—';
  }
  function showSlips(cls, made, title) {
    const box = $('#slips');
    box.innerHTML = `<div class="note warn"><b>${esc(title)}: write these down or print them now.</b> PINs are not shown again (you can always give a new PIN).</div>
      <div class="slipsheet">${made.map((m) => `<div class="slip"><b>${esc(m.name)}</b><span>Website: ${esc(SITE.replace(/^https?:\/\//, ''))}</span><span>Class code: <code>${esc(cls.code)}</code></span><span>Username: <code>${esc(m.username)}</code></span><span>PIN: <code>${esc(m.pin)}</code></span></div>`).join('')}</div>
      <div class="row"><button class="btn primary" id="prslips" type="button">Print login slips</button><button class="btn ghost" type="button" id="doneslips">Done</button></div>`;
    $('#prslips').addEventListener('click', () => { document.body.classList.add('printslips'); window.print(); setTimeout(() => document.body.classList.remove('printslips'), 500); });
    $('#doneslips').addEventListener('click', () => teacherClass(location.hash.split('/').pop()));
    box.scrollIntoView({ behavior: 'smooth' });
  }
  function classCsv(r, titleOf) {
    const q = (s) => '"' + String(s).replace(/"/g, '""') + '"';
    const lines = [['Learner', 'Username', 'Assessment', 'Attempt', 'Date', 'Correct', 'Out of', 'Percent', 'Method marks', 'First mark %', 'Average %'].map(q).join(',')];
    r.learners.forEach((l) => {
      const mine = r.attempts.filter((a) => a.learner === l.id);
      [...new Set(mine.map((a) => a.akey))].forEach((k) => {
        const at = mine.filter((a) => a.akey === k).sort((x, y) => x.no - y.no);
        const first = at[0].p, avg = Math.round(at.reduce((s, a) => s + a.p, 0) / at.length);
        at.forEach((a) => lines.push([l.name, l.username, titleOf(k), tryLabel(a.no), new Date(a.at).toISOString().slice(0, 10), a.sc.score, a.sc.max, a.p, methodSum([a]), first, avg].map(q).join(',')));
      });
    });
    const blob = new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv' });
    const el = document.createElement('a'); el.href = URL.createObjectURL(blob); el.download = 'Hatua-' + r.class.name.replace(/[^\w]+/g, '-') + '-results.csv'; document.body.appendChild(el); el.click(); el.remove();
  }
  async function teacherAttempt(cid, aid) {
    setNav('teacher');
    const n = routeSeq;
    if (!C.teacher.session()) return teacherSignIn();
    loading();
    if (!TC || TC.class.id !== cid) { await teacherClass(cid); if (!fresh(n) || !TC) return; loading(); }
    const meta = TC.attempts.find((a) => a.id === aid);
    const full = await trpc('hatua_attempt_full', { p_attempt: aid });
    if (!fresh(n)) return;
    if (!meta || (full && full.error === 'denied')) { app.innerHTML = `<div class="card"><p>That attempt was not found.</p><a class="btn" href="#/teacher/c/${esc(cid)}">Back to the class</a></div>`; return; }
    if (rpcFail(full)) return;
    const a = { id: aid, items: cleanItems(full.items), topicId: meta.akey, kind: meta.kind };
    const marks = cleanMarks(full.marks);
    const s = rescore(a);
    const l = TC.learners.find((x) => x.id === meta.learner) || { name: '' };
    const sib = TC.attempts.filter((x) => x.learner === meta.learner && x.akey === meta.akey).sort((x, y) => x.no - y.no);
    app.innerHTML = `
      <nav class="crumbs"><a href="#/teacher">Your classes</a> › <a href="#/teacher/c/${esc(cid)}">${esc(TC.class.name)}</a> › ${esc(l.name)}</nav>
      <div class="card"><h1>${esc(l.name)}</h1><p>${esc(meta.title)} · ${esc(tryLabel(meta.no))} · ${fmtDate(meta.at)}</p>
        <p><b>${s.score}/${s.max}</b> answers correct (${pct(s.score, s.max)}%, marked again by Hatua). First mark ${sib[0].p}% · average of ${sib.length} attempt${sib.length > 1 ? 's' : ''} ${Math.round(sib.reduce((t, x) => t + x.p, 0) / sib.length)}%.</p>
        <div class="row">${sib.map((x) => `<a class="btn ${x.id === aid ? 'primary' : ''}" href="#/teacher/a/${esc(cid)}/${esc(x.id)}">${x.no === 1 ? 'First' : 'Retry ' + (x.no - 1)}: ${x.p}%</a>`).join('')}</div>
        <p class="muted small">Give up to 2 method marks per question for the working. The learner sees your marks and comments. <span id="saved"></span></p></div>
      ${renderAttempt(a, { teacher: true, marks })}`;
    let tmr = null;
    $$('.tmark').forEach((tm) => tm.addEventListener('change', (e) => {
      const k = tm.dataset.k; marks[k] = marks[k] || {}; marks[k][e.target.dataset.f] = e.target.value;
      $('#saved').textContent = 'Saving…';
      clearTimeout(tmr);
      tmr = setTimeout(async () => {
        const x = await trpc('hatua_set_marks', { p_attempt: aid, p_marks: marks });
        if (!rpcFail(x)) { $('#saved') && ($('#saved').textContent = '✓ Saved'); meta.marks = cleanMarks(marks); }
      }, 600);
    }));
  }

  function teacherFiles() {
    setNav('teacher');
    const rows = [];
    for (const rep of T.reports) for (const a of rep.attempts) { const s = rescore(a); rows.push({ rep, a, s }); }
    rows.sort((x, y) => (x.rep.learner.name + x.a.at).localeCompare(y.rep.learner.name + y.a.at));
    const methodTotal = (a) => { const m = DB.marks[a.id] || {}; const vals = Object.values(m).map((x) => x.m).filter((x) => x !== '' && x !== undefined); return vals.length ? vals.reduce((s, x) => s + Number(x), 0) + '/' + a.items.length * 2 : '—'; };
    app.innerHTML = `
      <nav class="crumbs"><a href="#/teacher">Teacher</a> › Report files</nav><section class="hero small"><h1>Report files</h1><p>For learners who practise without an account: open the report files they send you. Hatua rebuilds every question and marks every answer again itself, so scores cannot be edited in the file.</p></section>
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
      teacherFiles();
    });
    const c = $('#clear'); if (c) c.addEventListener('click', () => confirmBox('Remove all opened reports from this device? Your method marks are kept.', 'Remove').then((ok) => { if (ok) { T = { reports: [] }; saveT(); teacherFiles(); } }));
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
      <p><b>Hatua</b> (Kiswahili for “step”) helps Junior School learners learn one step at a time. It covers every sub-strand in the KICD Grade 7 and Grade 8 <b>Mathematics</b> curriculum designs (2024), and the KICD <b>Integrated Science</b> designs (revised 2024), with more subjects on the way.</p>
      <p>Maths questions and science calculations are generated by the computer, and their answers and model working are worked out by the computer too. Science fact questions come from question banks written to the curriculum design. Automated tests check tens of thousands of generated questions to make sure every model answer is correct and every model step passes the working checker.</p>
      ${QR ? `<h2>Open Hatua on a phone</h2><p>Scan this code with the phone camera:</p><img class="qr big" src="${QR}" alt="QR code that opens ${esc(SITE.replace(/^https?:\/\//, ''))}" width="180" height="180">` : ''}
      <h2>Privacy</h2>
      <h3>Practising without an account</h3><ul><li>Names, answers and working are stored <b>only in this browser</b> on this device.</li><li>Nothing leaves the device unless you download a report and send it yourself.</li><li>Clearing the browser’s data deletes your saved work, so download reports you need to keep.</li></ul>
      <h3>Signing in with a class code</h3><ul><li>Your teacher creates your account. Hatua stores only your name, your username, your class and your assessment work (answers, working and sketches). There is no email address, phone number or photo.</li><li>Only <b>your teacher</b> can see your work. Your PIN is stored scrambled, so nobody can read it, not even the teacher.</li><li>When you sign out on a shared phone, your work is removed from that phone. It stays safe for your teacher.</li><li>Your teacher can delete your account and all your work at any time.</li></ul>
      <h3>Teachers</h3><ul><li>Teacher accounts store a name, school, email and password (stored scrambled by the sign-in service).</li><li>Learners are children, so teachers must only add learners whose school or parents have agreed.</li></ul>
      <h2>Limits</h2><ul><li>Constructions are done with real instruments on paper; Hatua checks your measurements (within a tolerance) and keeps your sketch for your teacher.</li><li>The mobile money and postal tables are samples for practice, not real tariffs.</li><li>Hatua is independent and is not an official KICD or KNEC product.</li></ul>
      <p class="muted small">Version ${APPV}</p></article>`;
  }

  updateWho();
  route();
  if (LS) sync().then((changed) => { if (changed && (location.hash === '#/' || location.hash === '') && me()) home(); });
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();

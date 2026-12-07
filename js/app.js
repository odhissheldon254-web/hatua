/* Hatua app: routing, learner profiles, lessons, practice, assessments, reports, teacher view. */
(function () {
  'use strict';
  const H = window.H;
  const app = document.getElementById('app');
  const APPV = 11;
  const QPER = 15; // questions per topic assessment (v10: was 8; about a third are hard ones where the topic has them)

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
    DB.plog = DB.plog || {};   // practice not yet sent to the server (account learners)
    DB.pday = DB.pday || {};   // practice per day (learners without an account)
    DB.srv = DB.srv || {};     // last copy from the server: plan, class rules, practice per day
    DB.picks = DB.picks || {}; // today's topic for each timetable slot
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(DB)); return true; }
    catch (e) { toast('This device is out of storage space. Download your report, then delete old attempts in “My work”.', true); return false; }
  }
  load();
  // since v5 only account learners use Hatua; device-only profiles from before are kept on the phone but not opened
  const me = () => DB.profiles.find((p) => p.id === DB.current && p.acct) || null;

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
    Object.assign(p, { name: LS.learner.name, grade: LS.class.grade, cls: LS.class.name, school: LS.class.school || '', acct: true, username: LS.learner.username, code: LS.class.code });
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
      const sv = srvOf(p);
      try {
        if (p.pendingPlan) {
          const r = await C.rpc('hatua_save_plan', { p_token: LS.token, p_plan: p.pendingPlan });
          if (r && r.error === 'session') { sessionLost(); return false; }
          if (r && r.plan) { sv.plan = r.plan; delete p.pendingPlan; } else if (r && r.error === 'plan') delete p.pendingPlan;
        }
        const log = (DB.plog[p.id] = DB.plog[p.id] || []);
        while (log.length) {
          const batch = log.slice(0, 200);
          const r = await C.rpc('hatua_log_practice', { p_token: LS.token, p_items: batch });
          if (r && r.error === 'session') { sessionLost(); return false; }
          if (!r || r.error) break;
          sv.practice = sv.practice || []; // count them in until the server's own totals arrive
          batch.forEach((e) => { let x = sv.practice.find((y) => y.d === e.d); if (!x) sv.practice.push((x = { d: e.d, n: 0, c: 0 })); x.n++; if (e.ok) x.c++; });
          log.splice(0, batch.length); save();
        }
        for (const a of mine.filter((x) => !x.sent && !x.rejected)) {
          const r = await C.rpc('hatua_submit_attempt', { p_token: LS.token, p_id: a.id, p_akey: a.topicId, p_kind: a.kind, p_title: a.title, p_items: a.items, p_score: a.score, p_max: a.max });
          if (r && r.no) { a.no = r.no; a.sent = true; }
          else if (r && r.error === 'limit') { a.rejected = true; }
          else if (r && r.error === 'session') { sessionLost(); return false; }
        }
        const r = await C.rpc('hatua_my_attempts', { p_token: LS.token });
        if (r && r.error === 'session') { sessionLost(); return false; }
        if (!r || !Array.isArray(r.attempts)) return false;
        Object.assign(sv, { rules: r.rules || sv.rules, practice: Array.isArray(r.practice) ? r.practice : sv.practice || [], fetched: Date.now() });
        if (!p.pendingPlan && 'plan' in r) sv.plan = r.plan || null;
        if (Array.isArray(r.ptopics)) {
          const pr = (DB.practice[p.id] = DB.practice[p.id] || {});
          r.ptopics.forEach((x) => { const cur = pr[x.t]; if (!cur || cur.tried < x.n) pr[x.t] = { tried: x.n, correct: x.c }; });
        }
        for (const s of r.attempts) {
          let a = mine.find((x) => x.id === s.id);
          if (!a) {
            a = { id: s.id, kind: s.kind, topicId: s.akey, title: s.title, grade: p.grade, items: s.items, at: s.at, v: APPV, learner: { name: p.name, grade: p.grade, cls: p.cls, school: p.school || "" } };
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
    toast('Please sign in again with your username and PIN.', true);
    location.hash = '#/learners';
  }
  const unsent = (pid) => (DB.attempts[pid] || []).filter((a) => !a.sent && !a.rejected).length;
  window.addEventListener('online', () => sync());
  let syncT = null;
  const syncSoon = () => { clearTimeout(syncT); syncT = setTimeout(() => sync(), 4000); };

  /* ---------------- study plan data ---------------- */
  const PL = H.plan;
  const srvOf = (p) => (DB.srv[p.id] = DB.srv[p.id] || {});
  /** the same learner gets the same timetable on every phone and on the teacher's page */
  const ttSeed = (p) => (p.acct ? p.id.replace(/^acct-/, '') : p.id);
  function planOf(p) {
    if (!p) return null;
    if (p.acct) return p.pendingPlan || (DB.srv[p.id] && DB.srv[p.id].plan) || null;
    return p.plan || null;
  }
  /** an account learner whose plan is known to be missing must make one first */
  const needsPlan = (p) => !!(p && p.acct && DB.srv[p.id] && DB.srv[p.id].fetched && (!planOf(p) || !Array.isArray(planOf(p).subjects)));
  function rulesOf(p) { const s = p && p.acct && DB.srv[p.id]; return Object.assign({}, PL.DEFAULT_RULES, (s && s.rules) || {}); }
  function dayCounts(p) {
    const out = {};
    const add = (d, k, v) => { const o = (out[d] = out[d] || { p: 0, a: 0 }); o[k] += v; };
    if (p.acct) {
      const s = DB.srv[p.id];
      if (s && Array.isArray(s.practice)) s.practice.forEach((x) => add(x.d, 'p', x.n));
      (DB.plog[p.id] || []).forEach((x) => add(x.d, 'p', 1));
    } else Object.keys(DB.pday[p.id] || {}).forEach((d) => add(d, 'p', DB.pday[p.id][d].n));
    (DB.attempts[p.id] || []).filter((a) => !a.rejected).forEach((a) => add(PL.dayKey(a.at), 'a', 1));
    return out;
  }
  function ledgerOf(p) {
    const plan = planOf(p);
    return plan ? PL.ledger({ rules: rulesOf(p), start: plan.start, today: PL.dayKey(Date.now()), counts: dayCounts(p) }) : null;
  }
  /** one practice question answered (first try): counts toward today's target */
  function logPractice(p, tid, ok) {
    const d = PL.dayKey(Date.now());
    const pd = (DB.pday[p.id] = DB.pday[p.id] || {});
    const x = (pd[d] = pd[d] || { n: 0, c: 0 }); x.n++; if (ok) x.c++;
    if (p.acct) { (DB.plog[p.id] = DB.plog[p.id] || []).push({ id: H.uuid(), t: tid, ok: !!ok, d }); syncSoon(); }
    save();
  }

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
  // the header shows only what the person signed in can use: learner, teacher/supervisor, or "Sign in"
  const TME_KEY = 'hatua.tme', TLAST_KEY = 'hatua.tlast';
  const lsGet = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* full */ } };
  function updateWho() {
    const p = me(), L = p && p.acct ? p : null, T = C.teacher.session();
    $$('[data-for]').forEach((a) => { a.hidden = a.dataset.for === 'learner' ? !L : !T; });
    const tm = lsGet(TME_KEY) || {};
    const w = $('#who');
    if (L) { w.textContent = L.name.split(' ')[0] + ' · ' + L.cls; w.dataset.go = '#/learners'; }
    else if (T) { w.textContent = (tm.name ? tm.name.split(' ')[0] : String(T.email || '').split('@')[0]) + ' · ' + (tm.role === 'supervisor' ? 'Supervisor' : 'Teacher'); w.dataset.go = '#/teacher'; }
    else { w.textContent = 'Sign in'; w.dataset.go = '#/learners'; }
  }
  $('#who').addEventListener('click', () => { location.hash = $('#who').dataset.go || '#/learners'; });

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
    [/^#\/join$/, joinClass],
    [/^#\/s\/([a-z]+)$/, subjectPage],
    [/^#\/supervisor$/, supervisor],
    [/^#\/supervisor\/signup$/, supervisorSignUp],
    [/^#\/teacher\/signup$/, teacherSignUp],
    [/^#\/teacher\/password$/, teacherPassword],
    [/^#\/try$/, taste],
    [/^#\/t\/([\w-]+)(?:\/(learn|practice|challenge|assess))?$/, topic],
    [/^#\/test\/(7|8)(?:\/([a-z]+))?$/, termTest],
    [/^#\/r\/([\w-]+)$/, result],
    [/^#\/progress$/, progress],
    [/^#\/plan$/, planPage],
    [/^#\/plan\/edit$/, planEdit],
    [/^#\/teacher$/, teacher],
    [/^#\/teacher\/c\/([\w-]+)$/, teacherClass],
    [/^#\/teacher\/a\/([\w-]+)\/([\w-]+)$/, teacherAttempt],
    [/^#\/teacher\/files$/, teacherFiles],
    [/^#\/teacher\/l\/([\w-]+)\/([\w-]+)$/, teacherLearner],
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
        const open = [learners, joinClass, taste, teacher, supervisor, teacherSignUp, supervisorSignUp, teacherPassword, teacherClass, teacherAttempt, teacherFiles, teacherLearner, help, about];
        if (!(me() && me().acct) && open.indexOf(fn) < 0) {
          // signed out: the home page welcomes; a signed-in teacher or supervisor goes to their classes
          if (fn === home && C.teacher.session()) { history.replaceState(null, '', '#/teacher'); teacher(); }
          else if (fn === home) welcome();
          else learners();
          updateWho(); return;
        }
        let f = fn, args = m.slice(1);
        if (open.indexOf(fn) < 0 && fn !== planEdit && needsPlan(me())) { history.replaceState(null, '', '#/plan/edit'); f = planEdit; args = []; }
        leaveGuard = null;
        routeSeq++;
        f(...args);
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
    const cur = me();
    const n = LS ? unsent(acctId(LS.learner.id)) : 0;
    const joined = joinedInfo();
    app.innerHTML = `
      <section class="hero small"><h1>${LS ? 'Who is learning?' : 'Sign in to Hatua'}</h1><p>${LS ? 'You are signed in on this phone.' : 'Choose who you are. Learners sign in with their username and PIN. New? Create your account with the class code from your teacher.'}</p></section>
      ${LS ? '' : whoTabs('learner')}
      ${C.live ? '' : `<p class="note warn small">Test mode: Hatua is not connected to its server yet, so accounts are kept on this device only.</p>`}
      ${LS ? `<div class="card"><h2>Signed in</h2><p><b>${esc(LS.learner.name)}</b> · ${esc(LS.class.name)} (Grade ${LS.class.grade}) · username <code>${esc(LS.learner.username)}</code></p>
        ${n ? `<p class="note warn small">${n} finished assessment${n > 1 ? 's have' : ' has'} not reached your teacher yet. Connect to the internet and open Hatua again.</p>` : ''}
        <div class="row">${cur && cur.acct ? '' : `<button class="btn primary" id="useacct" type="button">Continue as ${esc(LS.learner.name.split(' ')[0])}</button>`}<a class="btn ${cur && cur.acct ? 'primary' : ''}" href="#/plan">Go to Today</a><a class="btn" href="#/">My subjects</a><button class="btn ghost" id="lout" type="button">Sign out</button></div></div>`
      : `<form class="card form" id="lin" autocomplete="off">
        <h2>Learner sign in</h2>
        <label>Username<input name="user" required maxlength="15" autocapitalize="off" spellcheck="false" placeholder="e.g. achieng47" value="${esc(joined.username || '')}"></label>
        <label>PIN<input name="pin" required inputmode="numeric" pattern="[0-9]{4}" maxlength="4" type="password" placeholder="4 digits"></label>
        <label id="codebox" ${needCode ? '' : 'hidden'}>Class code <small>(two learners have this username, so type your class code once)</small><input name="code" maxlength="6" autocapitalize="characters" spellcheck="false" placeholder="e.g. K7BQ3M" style="text-transform:uppercase"></label>
        <button class="btn primary" type="submit">Sign in</button>
        <p class="muted small">Your username and PIN work on any phone. Forgot them? Ask your teacher or supervisor: they can see your username and give you a new PIN.</p>
      </form>
      <div class="card"><h2>New to Hatua? Create your account</h2><p>All you need is your <b>class code</b> from your teacher or supervisor. You choose your own PIN, and your teacher approves your account.</p><div class="row"><a class="btn primary" href="#/join">Create my account</a></div></div>`}
      ${LS ? '' : `<div class="card taste">
        <h2>No class code yet?</h2>
        <p>Try Hatua free: <b>two maths questions</b> with your working checked line by line. You get <b>three chances</b> to answer them.</p>
        <div class="row"><a class="btn primary" href="#/try">Try two questions</a></div>
        <p class="muted small">To learn every topic, take assessments and get a study timetable, you need an account. Learners get one from their teacher or supervisor, or <a href="#/join">create one</a> with a class code. Teacher or supervisor? <a href="#/teacher/signup">Create a teacher account</a> · <a href="#/supervisor/signup">Create a supervisor account</a>.</p>
      </div>`}`;
    const go = () => { sessionStorage.removeItem('hatua.grade'); if (location.hash === '#/plan') route(); else location.hash = '#/plan'; };
    const ua = $('#useacct'); if (ua) ua.addEventListener('click', () => { DB.current = ensureAcctProfile().id; save(); go(); });
    const lo = $('#lout'); if (lo) lo.addEventListener('click', async () => {
      const pid = acctId(LS.learner.id);
      await sync();
      const left = unsent(pid) + ((DB.plog[pid] || []).length ? 1 : 0);
      const ok = await confirmBox(left ? `${left} assessment${left > 1 ? 's have' : ' has'} not been sent to your teacher. If you sign out now ${left > 1 ? 'they' : 'it'} will be lost. Sign out anyway?` : 'Sign out? Your work is saved for your teacher. Sign in again any time.', 'Sign out');
      if (!ok) return;
      C.rpc('hatua_learner_logout', { p_token: LS.token }).catch(() => {});
      // shared phones: remove this learner's copy from the device
      delete DB.attempts[pid]; delete DB.practice[pid]; delete DB.srv[pid]; delete DB.plog[pid]; delete DB.picks[pid]; delete DB.pday[pid];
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
      try { r = await C.rpc('hatua_learner_login', { p_code: String(fd.get('code') || '').trim().toUpperCase(), p_username: String(fd.get('user')).trim().toLowerCase(), p_pin: String(fd.get('pin')).trim() }); }
      catch (err) { r = { error: err.offline ? 'offline' : 'x' }; }
      btn.disabled = false; btn.textContent = 'Sign in';
      if (!r || !r.token) {
        const why = { pending: `Your teacher has not approved you yet${r && r.class ? ' for ' + r.class : ''}. Ask them to open the class in Hatua and tap Approve, then sign in again.`, wrong: 'The username or PIN is not right. Check them and try again.', need_code: 'Two learners have this username. Type your class code below, then sign in.', locked: `Too many wrong PINs. Try again in ${r && r.minutes} minute${r && r.minutes > 1 ? 's' : ''}, or ask your teacher for a new PIN.`, offline: 'No internet connection. Connect and try again.' };
        if (r && r.error === 'need_code') { needCode = true; const cb = $('#codebox'); cb.hidden = false; $('input', cb).required = true; $('input', cb).focus(); }
        toast(why[r && r.error] || 'Could not sign in. Try again.', true); return;
      }
      LS = { token: r.token, learner: r.learner, class: r.class }; saveLS();
      lsSet(JOINED_KEY, null); needCode = false;
      DB.current = ensureAcctProfile().id; save();
      toast('Welcome, ' + r.learner.name.split(' ')[0] + '!');
      await sync();
      go();
    });
  }

  /* ---------------- ask to join a class (the teacher approves) ---------------- */
  const JOINED_KEY = 'hatua.joined', LAST_KEY = 'hatua.last.';
  let needCode = false; // the server asked for a class code (an older username used in two classes)

  /* ---------------- welcome: the home page before anyone signs in ---------------- */
  function welcome() {
    setNav('');
    app.innerHTML = `
      <section class="hero welcome"><p class="eyebrow">Grade 7 and 8 · KICD Junior School</p><h1>Learn step by step with Hatua</h1>
        <p>Lessons, practice that checks your working, assessments with retries and a daily study timetable for all nine subjects.</p></section>
      <h2 class="center">Who are you?</h2>
      <div class="grid roles">
        <div class="card role"><b>Learner</b><span>New? Create your account with the class code from your teacher or supervisor. They approve it, then you sign in with your username and PIN.</span><div class="row nomargin"><a class="btn primary" href="#/learners">Sign in</a><a class="btn" href="#/join">Create account</a></div></div>
        <div class="card role"><b>Teacher</b><span>Make classes, add learners, set daily work and see every assessment.</span><div class="row nomargin"><a class="btn primary" href="#/teacher">Sign in</a><a class="btn" href="#/teacher/signup">Create account</a></div></div>
        <div class="card role"><b>Supervisor</b><span>Run a holiday group or tuition class with the same tools as a teacher.</span><div class="row nomargin"><a class="btn primary" href="#/supervisor">Sign in</a><a class="btn" href="#/supervisor/signup">Create account</a></div></div>
      </div>
      <div class="card taste"><h2>Just looking?</h2><p>Try two maths questions free, with your working checked line by line.</p><div class="row"><a class="btn" href="#/try">Try two questions</a></div></div>`;
  }

  /* ---------------- pick up where you left off ---------------- */
  /** a YouTube search for this topic (opens outside Hatua; no learner details are sent) */
  const ytLink = (t) => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(`Grade ${t.grade} ${H.subjectOf(t.subject).name} ${t.title} CBC Kenya`);
  const TAB_NAME = { learn: 'Lesson', practice: 'Practice', challenge: 'Challenge', assess: 'Assessment' };
  function continueCard(p) {
    let x = p && lsGet(LAST_KEY + p.id);
    if (!(x && topicById(x.tid)) && p) {
      // a new phone: fall back to the latest assessment, which comes from the server
      const last = Object.values(DB.attempts[p.id] || {}).reduce((m, a) => (a && a.at && !a.rejected && topicById(a.topicId) && (!m || a.at > m.at) ? a : m), null);
      x = last && { tid: last.topicId, tab: 'assess', at: last.at };
    }
    const t = x && topicById(x.tid);
    if (!t) return '';
    return `<a class="card continue" href="#/t/${t.id}/${TAB_NAME[x.tab] ? x.tab : 'learn'}"><span class="sub">Pick up where you left off · Grade ${t.grade} ${esc(H.subjectOf(t.subject).short)}</span>
      <b>${esc(t.title)}</b><span class="meta">${TAB_NAME[x.tab] || 'Lesson'} · ${fmtDate(x.at)}</span><span class="btn primary">Continue →</span></a>`;
  }
  function joinedInfo() { try { return JSON.parse(localStorage.getItem(JOINED_KEY)) || {}; } catch (e) { return {}; } }
  function joinClass() {
    setNav('');
    if (LS) { location.hash = '#/learners'; return; }
    const j = joinedInfo();
    const sent = (x) => `<div class="card joined"><h2>Account created ✓ — waiting for approval</h2>
        <p>You asked to join <b>${esc(x.class.name)}</b> (Grade ${x.class.grade}${x.class.school ? ', ' + esc(x.class.school) : ''}).</p>
        <p class="bigline">Your username is <code>${esc(x.username)}</code></p>
        <p>Write it down. From now on you sign in with <b>your username and PIN only</b>, on any phone. The class code was only for joining.</p>
        <ol><li>Ask your teacher or supervisor to open the class in Hatua and tap <b>Approve</b>.</li><li>Then sign in with username <b>${esc(x.username)}</b> and the PIN you chose.</li></ol>
        <div class="row"><a class="btn primary" href="#/learners">Go to sign in</a></div></div>`;
    app.innerHTML = `
      <nav class="crumbs"><a href="#/learners">Sign in</a> › Create account</nav>
      <section class="hero small"><h1>Create your learner account</h1><p>Use the class code from your teacher or supervisor. They approve your account, then you can sign in.</p></section>
      ${C.live ? '' : `<p class="note warn small">Test mode: Hatua is not connected to its server yet, so accounts are kept on this device only.</p>`}
      ${j.username && j.class ? sent(j) + '<p class="muted small center">Asking for a different class? Fill in the form below.</p>' : ''}
      <form class="card form" id="join" autocomplete="off">
        <h2>Your details</h2>
        <label>Class code<input name="code" required maxlength="6" autocapitalize="characters" spellcheck="false" placeholder="e.g. K7BQ3M" style="text-transform:uppercase"></label>
        <label>Your full name <small>(first and last name, as your teacher knows you)</small><input name="name" required minlength="3" maxlength="60" autocomplete="off" placeholder="e.g. Achieng Wanjiru"></label>
        <label>Choose a 4-digit PIN<input name="pin" required inputmode="numeric" pattern="[0-9]{4}" maxlength="4" type="password" placeholder="4 digits"></label>
        <label>Type the PIN again<input name="pin2" required inputmode="numeric" pattern="[0-9]{4}" maxlength="4" type="password" placeholder="4 digits"></label>
        <p class="muted small">Pick a PIN that is easy for you to remember but hard to guess. Not 1234 or 0000, and not your birthday. Do not share it.</p>
        <button class="btn primary" type="submit">Create my account</button>
      </form>`;
    const f = $('#join');
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(f), pin = String(fd.get('pin')).trim();
      if (pin !== String(fd.get('pin2')).trim()) { toast('The two PINs are not the same. Type them again.', true); return; }
      const btn = $('button[type=submit]', f); btn.disabled = true; btn.textContent = 'Creating…';
      let r;
      try { r = await C.rpc('hatua_join_class', { p_code: String(fd.get('code')).trim().toUpperCase(), p_name: String(fd.get('name')).trim().replace(/\s+/g, ' '), p_pin: pin }); }
      catch (err) { r = { error: err.offline ? 'offline' : 'x' }; }
      btn.disabled = false; btn.textContent = 'Create my account';
      if (!r || !r.username) {
        const why = { code: 'That class code was not found. Check it with your teacher.', closed: 'This class is not taking requests. Ask your teacher to add you.', name: 'Type your first and last name.', pin: 'The PIN must be 4 digits.', easy_pin: 'That PIN is too easy to guess. Choose a different one.', already: 'A request with this name is already waiting. Ask your teacher to approve it.', busy: 'Too many requests are waiting for this class. Ask your teacher to approve them first.', full: 'This class is full. Ask your teacher.', offline: 'No internet connection. Connect and try again.' };
        toast(why[r && r.error] || 'Could not send your request. Try again.', true); return;
      }
      const x = { username: r.username, class: r.class, code: r.class.code };
      try { localStorage.setItem(JOINED_KEY, JSON.stringify(x)); } catch (e2) { /* ignore */ }
      app.innerHTML = `<nav class="crumbs"><a href="#/learners">Sign in</a> › Create account</nav>${sent(x)}`;
      window.scrollTo(0, 0);
    });
  }

  /* ---------------- free taste: two questions, three checks, no account ---------------- */
  const TASTE_KEY = 'hatua.taste';
  const TASTE = [['g7-fractions', 'addSub'], ['g7-lineq', 'axb']];
  const TASTE_CHANCES = 3;
  function tasteState() {
    let st = null;
    try { st = JSON.parse(localStorage.getItem(TASTE_KEY)); } catch (e) { st = null; }
    if (!st || !Array.isArray(st.qs) || st.qs.length !== TASTE.length) {
      st = { qs: TASTE.map(([tid, g]) => ({ t: tid, g: topicById(tid).gens.findIndex((x) => x.name === g), s: seed32() })), left: TASTE_CHANCES, ok: TASTE.map(() => false), over: false };
    }
    st.left = Math.max(0, Math.min(TASTE_CHANCES, Number(st.left) || 0));
    return st;
  }
  const tasteSave = (st) => { try { localStorage.setItem(TASTE_KEY, JSON.stringify(st)); } catch (e) { /* full */ } };
  const leftText = (st) => (st.over ? 'No chances left' : st.left + ' chance' + (st.left === 1 ? '' : 's') + ' left');
  function taste() {
    setNav('');
    if (me() && me().acct) { location.hash = '#/'; return; }
    const st = tasteState(); tasteSave(st);
    const qs = st.qs.map((x) => makeQ(x.t, x.g, x.s));
    const endCard = () => `<div class="card tasteend" id="tend">
        <h2>Your free taste is over</h2>
        <p>${st.ok.every(Boolean) ? 'Well done — you got both questions right!' : st.ok.some(Boolean) ? 'You got one of the two questions right.' : 'Keep going — every learner gets better with practice.'} With an account you can learn every subject — Maths, Science, English, Kiswahili, Social Studies, Pre-Technical, Agriculture, CRE and Creative Arts — practise without limits, take assessments with retries, and follow a daily study timetable.</p>
        <ul class="ticks"><li><b>Learners:</b> get a class code from your teacher or supervisor, then <a href="#/join">create your account</a> or <a href="#/learners">sign in</a>.</li><li><b>Teachers and supervisors:</b> <a href="#/teacher/signup">create a free account</a>, make a class and add your learners.</li></ul>
      </div>`;
    app.innerHTML = `
      <section class="hero small"><h1>Try Hatua</h1><p>Two maths questions. Show your working, then check. <b id="tleft">${leftText(st)}</b> for both questions together.</p></section>
      ${st.over ? endCard() : ''}
      ${qs.map((q, i) => `<div class="card qcard" data-i="${i}">
          <div class="qtop"><span class="pill">Question ${i + 1} of ${qs.length}</span>${st.ok[i] ? '<span class="pill">✓ Correct</span>' : ''}</div>
          <div class="qtext">${pretty(q.q)}</div>
          ${st.over || st.ok[i] ? modelWorking(q) : `${workBox(q)}${answerField(q, 'p' + i)}
          <div class="row"><button class="btn primary chk" type="button">Check</button></div>`}
          <div class="fb" aria-live="polite"></div>
        </div>`).join('')}`;
    $$('.qcard', app).forEach((card) => {
      const i = Number(card.dataset.i), q = qs[i];
      const sk = mountSketch(card, q);
      const btn = $('.chk', card); if (!btn) return;
      btn.addEventListener('click', () => {
        const fb = $('.fb', card), cur = tasteState();
        if (cur.over || cur.left <= 0) { taste(); return; }
        const work = $('textarea.work', card).value;
        if (!H.workingIsEnough(work, q.ans) && !(sk && !sk.isEmpty())) { fb.innerHTML = `<p class="note warn">Show your working first — write at least one step in the working box.</p>`; return; }
        const r = H.checkAnswer(q.ans, readAnswer(card, q));
        if (r.ok === false && r.msg === 'No answer given.') { fb.innerHTML = `<p class="note warn">Type your final answer in the answer box.</p>`; return; }
        cur.left--; if (r.ok) cur.ok[i] = true;
        if (cur.left <= 0 || cur.ok.every(Boolean)) cur.over = true;
        tasteSave(cur); Object.assign(st, cur);
        $('#tleft').textContent = leftText(cur);
        fb.innerHTML = `<div class="note ${r.ok ? 'good' : 'bad'}"><b>${r.ok ? 'Correct!' : 'Not quite.'}</b> ${esc(r.msg)}</div>
          <h4>Your working, checked</h4>${workingReport(work, q)}
          ${r.ok || cur.over ? modelWorking(q) : '<p class="muted">Look at any ✗ lines above, fix your working and try again.</p>'}`;
        if (r.ok || cur.over) btn.hidden = true;
        if (cur.over) {
          $$('.qcard', app).forEach((c) => { const b = $('.chk', c); if (b && !b.hidden) { b.hidden = true; $('.fb', c).innerHTML = modelWorking(qs[Number(c.dataset.i)]); } });
          $('.hero', app).insertAdjacentHTML('afterend', endCard());
          $('#tend').scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  /* ---------------- home ---------------- */
  function topicStats(pid, tid) {
    const s = attemptSummary(pid, tid);
    const pr = (DB.practice[pid] || {})[tid] || { tried: 0, correct: 0 };
    return { s, pr };
  }
  const gradeTabs = (g) => `<div class="seg tabs" role="tablist" aria-label="Grade">${[7, 8].map((x) => `<button role="tab" aria-selected="${x === g}" class="${x === g ? 'on' : ''}" data-g="${x}">Grade ${x}</button>`).join('')}</div>`;
  // My subjects: the subjects the learner chose in their study plan; tap one to see its topics
  function home() {
    setNav('home');
    const p = me();
    const g = Number(sessionStorage.getItem('hatua.grade')) || p.grade;
    const mine = PL.subjectsOf(planOf(p));
    const subs = H.SUBJECTS.filter((x) => mine.indexOf(x.id) >= 0 && H.TOPICS.some((t) => t.subject === x.id && t.grade === g));
    app.innerHTML = `
      <section class="hero small">
        <p class="eyebrow">Hujambo, ${esc(p.name.split(' ')[0])}</p>
        <h1>My subjects</h1>
        <p>Choose a subject to see its topics. Each topic has a lesson, practice and an assessment.</p>
        <div class="row">${gradeTabs(g)}<a class="btn ghost" href="#/plan/edit">Change my subjects</a></div>
      </section>
      ${continueCard(p)}
      <div class="grid subjects">${subs.map((x) => {
        const ts = H.TOPICS.filter((t) => t.grade === g && t.subject === x.id);
        const done = ts.map((t) => attemptSummary(p.id, t.id)).filter((a) => a.n);
        const avg = done.length ? Math.round(done.reduce((s2, a) => s2 + a.avg, 0) / done.length) : 0;
        return `<a class="card subj" href="#/s/${x.id}" data-sj="${x.id}"><b>${esc(x.name)}</b>
          <span class="meta">${ts.length} topics · ${done.length ? `${done.length} tested · average ${avg}%` : 'none tested yet'}</span>
          <span class="bar"><i style="width:${Math.round(100 * done.length / Math.max(1, ts.length))}%"></i></span></a>`;
      }).join('')}</div>
      ${todayCard(p)}`;
    $$('[data-g]').forEach((b) => b.addEventListener('click', () => { sessionStorage.setItem('hatua.grade', b.dataset.g); home(); }));
  }

  // One subject: its topics, strand by strand
  function subjectPage(sj) {
    setNav('home');
    const p = me();
    if (!H.SUBJECTS.some((x) => x.id === sj)) { location.hash = '#/'; return; }
    sessionStorage.setItem('hatua.subject', sj);
    const g = Number(sessionStorage.getItem('hatua.grade')) || p.grade;
    const S = H.subjectOf(sj);
    const topics = H.TOPICS.filter((t) => t.grade === g && t.subject === sj);
    const strands = [...new Set(topics.map((t) => t.strand))];
    app.innerHTML = `
      <nav class="crumbs"><a href="#/">My subjects</a> › ${esc(S.short)}</nav>
      <section class="hero">
        <h1>Grade ${g} ${esc(S.name)}</h1>
        <p>${sj === 'maths' ? 'Learn a topic, practise with instant feedback, then take the assessment. <b>Show every step</b> — Hatua checks your working line by line.' : 'Learn a topic, watch its short clip, practise with instant feedback, then take the assessment. <b>Explain your answers</b> and show working for calculations.'}</p>
        <div class="row">${gradeTabs(g)}<a class="btn" href="#/test/${g}${sj === 'maths' ? '' : '/' + sj}">Grade ${g} ${esc(S.short)} mixed test</a></div>
      </section>
      ${topics.length ? '' : `<div class="card"><p>No Grade ${g} topics in ${esc(S.name)} yet.</p></div>`}
      ${strands.map((s2) => `<section class="strand"><h2>${esc(s2)}</h2><div class="grid topics">${topics.filter((t) => t.strand === s2).map((t) => {
        const st = topicStats(p.id, t.id);
        return `<a class="card topic" href="#/t/${t.id}"><span class="sub">${t.sub}</span><b>${esc(t.title)}</b>
          <span class="meta">${st.s.n ? `First mark: <strong>${st.s.first}%</strong>${st.s.n > 1 ? ` · Average ${st.s.avg}% (${st.s.n} tries)` : ''}` : 'Not tested yet'}${st.pr.tried ? ` · ${st.pr.correct}/${st.pr.tried} practice` : ''}</span>
          <span class="bar"><i style="width:${st.s.n ? st.s.avg : 0}%"></i></span></a>`;
      }).join('')}</div></section>`).join('')}`;
    $$('[data-g]').forEach((b) => b.addEventListener('click', () => { sessionStorage.setItem('hatua.grade', b.dataset.g); subjectPage(sj); }));
  }

  /* ---------------- topic ---------------- */
  function topic(id, tab = 'learn') {
    const t = topicById(id);
    if (!t) return home();
    sessionStorage.setItem('hatua.subject', t.subject); sessionStorage.setItem('hatua.grade', t.grade);
    if (me() && me().acct) lsSet(LAST_KEY + me().id, { tid: t.id, tab: TAB_NAME[tab] ? tab : 'learn', at: Date.now() });
    setNav('home');
    app.innerHTML = `
      <nav class="crumbs"><a href="#/">My subjects</a> › <a href="#/s/${t.subject}">Grade ${t.grade} ${esc(H.subjectOf(t.subject).short)}</a> › ${esc(t.strand)}</nav>
      <header class="thead"><span class="sub big">${t.sub}</span><h1>${esc(t.title)}</h1></header>
      <div class="seg tabs wide" role="tablist">
        ${[['learn', 'Learn'], ['practice', 'Practice']].concat(H.hardIndexes(t).length ? [['challenge', 'Challenge']] : [], [['assess', 'Assessment']]).map(([k, l]) => `<a role="tab" aria-selected="${k === tab}" class="${k === tab ? 'on' : ''}" href="#/t/${id}/${k}">${l}</a>`).join('')}
      </div>
      <div id="pane"></div>`;
    const pane = $('#pane');
    if (tab === 'learn') {
      pane.innerHTML = `<div class="card cliphost"><button class="clipstart" type="button"><span class="cplay" aria-hidden="true">▶</span><span><b>Watch: ${esc(t.title)} in about a minute</b><small>A short animated explainer with a worked example</small></span></button></div>
        <div class="card exhost"><div class="row"><button class="btn" id="another" type="button">▶ Another worked example</button><a class="btn" href="${esc(ytLink(t))}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></div><p class="muted small">Each “Another worked example” is a new question, read aloud — no data needed. YouTube opens a search for this topic and uses internet data; videos there are not checked by Hatua.</p><div class="exclip"></div></div>
        <article class="card lesson">${t.lesson}</article>
        <div class="card"><p><b>Finished the lesson?</b> Take the assessment on ${esc(t.title)} now, while it is fresh. It counts towards today’s work.</p><div class="row"><a class="btn primary" href="#/t/${id}/assess">Take the assessment →</a><a class="btn" href="#/t/${id}/practice">Practise first</a></div></div>`;
      $('.clipstart', pane).addEventListener('click', () => H.clip.mount($('.cliphost', pane), H.clip.topicScenes(t, makeQ), { pretty, autoplay: true }));
      $('#another', pane).addEventListener('click', () => {
        const gi = Math.floor(Math.random() * t.gens.length), q = makeQ(t.id, gi, seed32());
        if (q) H.clip.mount($('.exclip', pane), [H.clip.exampleScene(q, 'Another worked example')], { pretty, autoplay: true });
      });
    } else if (tab === 'practice') practice(t, pane);
    else if (tab === 'challenge' && H.hardIndexes(t).length) practice(t, pane, true);
    else assessIntro(t, pane);
  }

  /* ---------------- practice ---------------- */
  function practice(t, pane, hardOnly) {
    const p = me();
    const pool = hardOnly ? H.hardIndexes(t) : [...t.gens.keys()];
    let pi = Math.floor(Math.random() * pool.length), gi;
    let streak = 0;
    function next() {
      pi = (pi + 1 + Math.floor(Math.random() * Math.max(1, pool.length - 1))) % pool.length;
      gi = pool[pi];
      const q = makeQ(t.id, gi, seed32());
      let tries = 0;
      pane.innerHTML = `
        <div class="card qcard">
          <div class="qtop"><span class="pill${H.isHard(q) ? ' hard' : ''}">${H.isHard(q) ? 'Challenge' : 'Practice'}</span><span class="muted">${streak ? '🔥 ' + streak + ' in a row' : 'Show your working, then check'}</span></div>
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
        if (tries === 1) { s.tried++; if (r.ok) s.correct++; logPractice(p, t.id, r.ok); }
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
      // no question twice in one assessment (see H.pickAssessment)
      const items = H.pickAssessment(t, seed32, QPER).map((x) => ({ topicId: t.id, genIndex: x.genIndex, seed: x.seed, answer: '', working: '', sketch: null }));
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
    app.innerHTML = `<nav class="crumbs"><a href="#/">My subjects</a> › <a href="#/s/${sj}">Grade ${g} ${esc(S.short)}</a> › Mixed test</nav>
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
          <div class="qtop"><span class="pill">Question ${i + 1} of ${qs.length}</span>${H.isHard(q) ? '<span class="pill hard">Challenge</span>' : ''}${A.kind === 'test' ? `<span class="muted">${esc(topicById(q.topicId).sub + ' ' + topicById(q.topicId).title)}</span>` : ''}</div>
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

  /* ---------------- study plan pages ---------------- */
  const inHatua = (grade, sj) => H.TOPICS.some((t) => t.grade === grade && t.subject === sj);
  const ST = { met: ['g', 'Done'], part: ['y', 'Part done'], missed: ['r', 'Missed'], rest: ['n', 'Rest day'], extra: ['b', 'Extra work on a rest day'], today: ['t', 'Today'], before: ['n0', 'Before the plan started'] };
  const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
  const daysText = (mask) => (mask === 31 ? 'Monday to Friday' : mask === 63 ? 'Monday to Saturday' : mask === 127 ? 'every day' : PL.studyDays(mask).map((d) => PL.DAYS3[d]).join(', '));
  const hoursText = (plan) => [plan.am && 'Morning ' + PL.hhmm(plan.am[0]) + '–' + PL.hhmm(plan.am[1]), plan.pm && 'Afternoon ' + PL.hhmm(plan.pm[0]) + '–' + PL.hhmm(plan.pm[1])].filter(Boolean).join(' · ');

  /** topics of a subject, the ones to work on first at the top: weak marks (below 60%), then not yet tested (in syllabus order), then the rest */
  function topicQueue(p, sj) {
    const info = H.TOPICS.filter((t) => t.grade === p.grade && t.subject === sj).map((t, i) => { const s = attemptSummary(p.id, t.id); return { t, i, n: s.n, avg: s.avg }; });
    const grp = (x) => (x.n && x.avg < 60 ? 0 : !x.n ? 1 : 2);
    return info.sort((a, b) => grp(a) - grp(b) || (grp(a) === 1 ? a.i - b.i : a.avg - b.avg || a.i - b.i)).map((x) => x.t);
  }
  /** today's topic for every slot; chosen once per day so a slot does not change after a test */
  function dayPicks(p, plan, tt, day) {
    const d = tt.days.find((x) => x.dow === PL.dow(day));
    if (!d) return null;
    const key = day + '|' + JSON.stringify(d.cells);
    const st = DB.picks[p.id];
    if (st && st.key === key) return st.cells;
    const used = new Set(), cells = d.cells.map(() => null);
    d.cells.forEach((sj, i) => {
      if (!sj || !inHatua(p.grade, sj)) return;
      const t = topicQueue(p, sj).find((x) => !used.has(x.id));
      if (t) { used.add(t.id); cells[i] = t.id; }
    });
    const weakIn = (plan.weak || []).filter((w) => inHatua(p.grade, w));
    tt.slots.forEach((s, i) => {
      if (s.type !== 'pa') return;
      // assess a Hatua topic learnt earlier in this session; otherwise the weakest topic of a weak subject (or Maths)
      const learnt = tt.slots.map((x, k) => (x.session === s.session && k < i ? cells[k] : null)).filter(Boolean);
      const fresh1 = learnt.find((id) => attemptSummary(p.id, id).left > 0);
      const fb = topicQueue(p, weakIn[0] || 'maths').find((t) => attemptSummary(p.id, t.id).left > 0 && !cells.includes(t.id));
      cells[i] = fresh1 || (fb && fb.id) || null;
    });
    DB.picks[p.id] = { key, cells }; save();
    return cells;
  }
  function slotHtml(p, s, sj, tid) {
    const t = tid && topicById(tid);
    if (s.type === 'pa') return `<b>Practice &amp; assessment</b>${t ? `<span class="row nomargin"><a class="btn small primary" href="#/t/${t.id}/assess">Assessment: ${esc(t.sub + ' ' + t.title)}</a><a class="btn small" href="#/t/${t.id}/practice">Practise</a></span>` : ''}`;
    const S = PL.subject(sj);
    if (t) {
      const today = PL.dayKey(Date.now()), done = attemptSummary(p.id, t.id).list.some((a) => PL.dayKey(a.at) === today);
      return `<b>${esc(S.name)}: ${esc(t.sub + ' ' + t.title)}</b><span class="row nomargin"><a class="btn small" href="#/t/${t.id}">1 · Lesson</a><a class="btn small ${done ? '' : 'primary'}" href="#/t/${t.id}/assess">2 · Assessment${done ? ' ✓' : ''}</a></span>`;
    }
    return `<b>${esc(S.name)}</b><span class="muted small">Study from your book and notes${inHatua(p.grade, sj) ? '' : ' — not on Hatua yet'}.</span>`;
  }
  const progBar = (label, done, due) => `<div class="prog ${due && done >= due ? 'done' : ''}"><div class="row between nomargin"><span>${label}</span><b>${done} / ${due}</b></div><span class="bar"><i style="width:${due ? Math.min(100, pct(done, due)) : 100}%"></i></span></div>`;

  function todayCard(p, opts = {}) {
    const plan = planOf(p);
    if (!plan) return p.acct ? '' : `<div class="card today"><h2>Make a study plan</h2><p>Key in the hours you will study and your weak subjects. Hatua makes your timetable and gives you daily practice and assessment targets.</p><a class="btn primary" href="#/plan/edit">Make my study plan</a></div>`;
    const rules = rulesOf(p), now = Date.now(), day = PL.dayKey(now);
    const L = ledgerOf(p), t = L.today;
    const tt = PL.timetable(plan, rules.days, ttSeed(p));
    const study = !!(rules.days & (1 << PL.dow(day)));
    let notes = '', slot = '';
    if (t.status === 'before') notes = `<p class="note">Your plan starts on <b>${PL.fmtDay(plan.start)}</b>. You can start now — today’s work is extra.</p>`;
    else if (t.carryP || t.carryA) {
      const prev = L.rows.slice(0, -1).reverse().find((r) => r.status === 'missed' || r.status === 'part');
      notes = `<p class="note bad">${prev ? `You did not finish the work for <b>${PL.fmtDay(prev.day)}</b>. ` : ''}${[t.carryP && plural(t.carryP, 'practice question'), t.carryA && plural(t.carryA, 'assessment')].filter(Boolean).join(' and ')} ${t.carryP + t.carryA === 1 ? 'was' : 'were'} added to ${study ? 'today' : 'what you owe'}.</p>`;
    }
    if (!study && t.status !== 'before') notes += `<p class="note">Today is a rest day.${t.dueP || t.dueA ? ' Work you do today pays off what you owe.' : ''}</p>`;
    if (study && (t.status === 'today' || t.status === 'before')) {
      const picks = dayPicks(p, plan, tt, day), dd = tt.days.find((x) => x.dow === PL.dow(day));
      const m = PL.minuteNow(now), i = tt.slots.findIndex((s) => m < s.e);
      if (i < 0) slot = `<p class="muted">Study time is over for today.${t.leftP || t.leftA ? ' You can still finish today’s work now — practice and assessments done after study time count too.' : ''}</p>`;
      else { const s = tt.slots[i]; slot = `<div class="slotnow"><span class="when">${m >= s.s ? 'Now' : 'Next'} · ${PL.hhmm(s.s)}–${PL.hhmm(s.e)}</span>${slotHtml(p, s, dd.cells[i], picks[i])}</div>`; }
    }
    const done = t.status === 'today' && (t.dueP || t.dueA) && !t.leftP && !t.leftA;
    return `<section class="card today">
      <div class="row between nomargin"><h2>Today · ${PL.fmtDay(day)}</h2>${L.streak ? `<span class="pill g">🔥 ${plural(L.streak, 'day')} in a row</span>` : ''}</div>
      ${notes}
      ${t.dueP || t.dueA ? `<div class="grid progs">${progBar('Practice questions', t.doneP, t.dueP)}${progBar('Assessments', t.doneA, t.dueA)}</div>` : ''}
      ${done ? `<p class="note good"><b>✓ Today’s work is done.</b> Well done! Extra practice still helps.</p>` : ''}
      ${slot}
      ${opts.full ? '' : `<div class="row nomargin"><a class="linkbtn" href="#/plan">My timetable and progress →</a></div>`}
    </section>`;
  }

  function timetableHtml(grade, plan, rules, seed, day, picks) {
    const tt = PL.timetable(plan, rules.days, seed);
    const td = day ? PL.dow(day) : -1;
    const m = day === PL.dayKey(Date.now()) ? PL.minuteNow(Date.now()) : -1;
    let rows = '';
    tt.slots.forEach((s, i) => {
      if (i && s.session === 'pm' && tt.slots[i - 1].session === 'am') rows += `<tr class="lunch"><th>${PL.hhmm(tt.slots[i - 1].e)}</th><td colspan="${tt.days.length}">Lunch break</td></tr>`;
      rows += `<tr class="${s.type}"><th>${PL.hhmm(s.s)}<small>${PL.hhmm(s.e)}</small></th>${tt.days.map((d) => {
        const sj = d.cells[i], isT = d.dow === td, now = isT && m >= s.s && m < s.e;
        const tp = isT && picks && picks[i] ? topicById(picks[i]) : null;
        const label = s.type === 'pa' ? 'Practice &amp; assessment' : esc(PL.subject(sj).short);
        const weak = sj && (plan.weak || []).indexOf(sj) >= 0;
        return `<td class="${isT ? 'tday' : ''} ${now ? 'now' : ''} ${weak ? 'weak' : ''} ${sj && !inHatua(grade, sj) ? 'book' : ''}">${label}${tp ? `<a href="#/t/${tp.id}${s.type === 'pa' ? '/assess' : ''}">${esc(tp.sub)}</a>` : ''}</td>`;
      }).join('')}</tr>`;
    });
    return `<div class="ttwrap"><table class="tt"><thead><tr><th></th>${tt.days.map((d) => `<th class="${d.dow === td ? 'tday' : ''}">${PL.DAYS3[d.dow]}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>
      <p class="legend small"><span class="k weak"></span> weak subject (extra lessons)${PL.subjectsOf(plan).some((sj) => !inHatua(grade, sj)) ? ' <span class="k book"></span> study from your book — not on Hatua yet' : ''}</p>`;
  }
  function calendarHtml(L, today) {
    const map = {}; (L ? L.rows : []).forEach((r) => { map[r.day] = r; });
    const start = PL.addDays(today, -PL.dow(today) - 21);
    let cells = '';
    for (let k = 0; k < 28; k++) {
      const d = PL.addDays(start, k), r = map[d];
      const cls = d > today ? 'fut' : r ? ST[r.status][0] : 'n0';
      const tip = r ? `${PL.fmtDay(d)}: ${ST[r.status][1]} · practice ${r.doneP}/${r.dueP} · assessments ${r.doneA}/${r.dueA}` : PL.fmtDay(d);
      cells += `<span class="cd ${cls}" title="${esc(tip)}"><b>${Number(d.slice(8))}</b>${r && (r.doneP || r.doneA) ? `<small>${r.doneP}·${r.doneA}</small>` : ''}</span>`;
    }
    return `<div class="cal">${PL.DAYS3.map((x) => `<span class="ch">${x}</span>`).join('')}${cells}</div>
      <p class="legend small"><span class="k g"></span> done <span class="k y"></span> part done <span class="k r"></span> missed <span class="k b"></span> extra on a rest day <span class="k n"></span> rest day · small numbers: practice · assessments</p>`;
  }
  function stripHtml(L, today, n = 14) {
    const map = {}; (L ? L.rows : []).forEach((r) => { map[r.day] = r; });
    let out = '';
    for (let k = n - 1; k >= 0; k--) {
      const d = PL.addDays(today, -k), r = map[d];
      out += `<i class="sq ${r ? ST[r.status][0] : 'n0'}" title="${esc(PL.fmtDay(d) + (r ? ': ' + ST[r.status][1] + ` · practice ${r.doneP}/${r.dueP} · assessments ${r.doneA}/${r.dueA}` : ''))}"></i>`;
    }
    return `<span class="strip">${out}</span>`;
  }
  /** weekly assessment average for one subject, last 6 weeks (Monday to Sunday) */
  function subjectWeeks(p, sj) {
    const ids = new Set(H.TOPICS.filter((t) => t.grade === p.grade && t.subject === sj).map((t) => t.id).concat([testKey(p.grade, sj)]));
    const at = (DB.attempts[p.id] || []).filter((a) => !a.rejected && ids.has(a.topicId));
    const today = PL.dayKey(Date.now()), mon = PL.addDays(today, -PL.dow(today));
    const weeks = [];
    for (let k = 5; k >= 0; k--) {
      const a = PL.addDays(mon, -7 * k), b = PL.addDays(a, 6);
      const ps = at.filter((x) => { const d = PL.dayKey(x.at); return d >= a && d <= b; }).map((x) => { const s = rescore(x); return pct(s.score, s.max); });
      weeks.push({ a, n: ps.length, avg: ps.length ? Math.round(ps.reduce((s, x) => s + x, 0) / ps.length) : null });
    }
    return { weeks, total: at.length };
  }
  function weakHtml(p, plan, rules) {
    const weak = plan.weak || [];
    if (!weak.length) return `<div class="card"><h2>Weak subjects</h2><p class="muted">You have not chosen any weak subjects. <a href="#/plan/edit">Change my plan</a> to add some — they get extra lessons.</p></div>`;
    const tt = PL.timetable(plan, rules.days, ttSeed(p));
    const others = PL.SUBJECTS.filter((s) => weak.indexOf(s.id) < 0).map((s) => tt.quotas[s.id]);
    const typical = others.length ? Math.round(others.reduce((a, b) => a + b, 0) / others.length) : 0;
    return `<div class="card"><h2>How my weak subjects are improving</h2>${weak.map((w) => {
      const S = PL.subject(w), n = tt.quotas[w];
      const lessons = `<p class="muted small">${plural(n, 'lesson')} a week on your timetable${typical ? ` (other subjects get about ${typical})` : ''}.</p>`;
      if (!inHatua(p.grade, w)) return `<div class="weaksub"><h3>${esc(S.name)}</h3>${lessons}<p>Hatua does not have ${esc(S.name)} for Grade ${p.grade} yet, so study it from your book and notes. Its progress will show here once it is added.</p></div>`;
      const { weeks, total } = subjectWeeks(p, w);
      const seen = weeks.filter((x) => x.avg != null);
      const last = seen[seen.length - 1], prev = seen[seen.length - 2];
      const trend = !total ? `No ${esc(S.short)} assessments yet. Take one in your next practice &amp; assessment slot to see your starting point.`
        : prev ? `Latest week: <b>${last.avg}%</b>, the week before: <b>${prev.avg}%</b> ${last.avg > prev.avg ? '<span class="g">▲ improving</span>' : last.avg < prev.avg ? '<span class="r">▼ dropped — keep practising</span>' : '— steady'}.`
        : `Starting point: <b>${last.avg}%</b>. Keep going and your weekly average will show here.`;
      const focus = topicQueue(p, w).slice(0, 3);
      return `<div class="weaksub"><h3>${esc(S.name)}</h3>${lessons}
        <div class="wkbars" role="img" aria-label="${esc(S.name)} weekly assessment averages">${weeks.map((x) => `<div><span class="bwrap"><i style="height:${x.avg || 0}%"></i></span><b>${x.avg == null ? '–' : x.avg + '%'}</b><small>${esc(PL.fmtDay(x.a).slice(4))}</small></div>`).join('')}</div>
        <p>${trend}</p>
        <p class="small"><b>Work on next:</b> ${focus.map((t) => { const s = attemptSummary(p.id, t.id); return `<a href="#/t/${t.id}">${esc(t.sub + ' ' + t.title)}</a>${s.n ? ` <span class="muted">(${s.avg}%)</span>` : ' <span class="muted">(not tested)</span>'}`; }).join(' · ')}</p></div>`;
    }).join('')}</div>`;
  }

  function planPage() {
    setNav('plan');
    const p = me(), plan = planOf(p);
    if (!plan) return planEdit();
    const rules = rulesOf(p), day = PL.dayKey(Date.now());
    const study = !!(rules.days & (1 << PL.dow(day)));
    const picks = study ? dayPicks(p, plan, PL.timetable(plan, rules.days, ttSeed(p)), day) : null;
    app.innerHTML = `
      <section class="hero small"><p class="eyebrow">Hujambo, ${esc(p.name.split(' ')[0])}</p><h1>Today and my study plan</h1><p>${esc(hoursText(plan))}<br>Study days: <b>${daysText(rules.days)}</b>${p.acct ? ' (set by your teacher)' : ''} · every study day: <b>${plural(rules.practice, 'practice question')}</b> and <b>${plural(rules.assess, 'assessment')}</b></p></section>
      ${continueCard(p)}
      ${todayCard(p, { full: true })}
      <div class="card ttcard"><div class="row between nomargin"><h2>My timetable</h2><div class="row nomargin noprint"><button class="btn small" id="prtt" type="button">Print</button><a class="btn small" href="#/plan/edit">Change my plan</a></div></div>
        ${timetableHtml(p.grade, plan, rules, ttSeed(p), day, picks)}
        <p class="muted small">Lessons are 40 minutes with a 10-minute break. The last slot of each session is for practice and an assessment on what you learnt. Today’s Hatua topics are linked — the topics you are weakest in come first.</p></div>
      ${weakHtml(p, plan, rules)}
      <div class="card"><h2>My last 4 weeks</h2>${calendarHtml(ledgerOf(p), day)}
        <p class="muted small">If you miss work on a study day, it is added to your next study day (up to two days’ worth).${p.acct ? ' Your teacher sees this calendar.' : ''}</p></div>`;
    $('#prtt').addEventListener('click', () => { document.body.classList.add('printtt'); window.print(); setTimeout(() => document.body.classList.remove('printtt'), 500); });
  }

  function planEdit() {
    setNav('plan');
    const p = me(), old = planOf(p);
    const pl = old || { am: [510, 720], pm: [870, 1020], weak: [] };
    const mineNow = PL.subjectsOf(old);
    const opts = (a, b, sel) => { let o = ''; for (let x = a; x <= b; x += 10) o += `<option value="${x}" ${x === sel ? 'selected' : ''}>${PL.hhmm(x)}</option>`; return o; };
    app.innerHTML = `
      <section class="hero small"><h1>${old ? 'Change my study plan' : 'Make your study plan'}</h1><p>Choose the subjects you are doing, key in the times you will study each day, and pick the subjects you find hardest. Hatua makes your timetable from them${p.acct ? ', and your teacher can see it' : ''}.</p></section>
      ${!old && p.acct ? `<p class="note warn">Your teacher asks every learner to make a study plan before starting.</p>` : ''}
      <form class="card form" id="pf">
        <fieldset class="sess"><legend><label class="check"><input type="checkbox" name="amon" ${pl.am ? 'checked' : ''}> <span>Morning study</span></label></legend>
          <div class="row nomargin"><label>From<select name="ams">${opts(510, 630, pl.am ? pl.am[0] : 510)}</select></label><label>To<select name="ame">${opts(600, 720, pl.am ? pl.am[1] : 720)}</select></label></div>
          <p class="muted small">Start at 8:30 or 9:00. Morning study ends by 12:00.</p></fieldset>
        <fieldset class="sess"><legend><label class="check"><input type="checkbox" name="pmon" ${pl.pm ? 'checked' : ''}> <span>Afternoon study</span></label></legend>
          <div class="row nomargin"><label>From<select name="pms">${opts(870, 930, pl.pm ? pl.pm[0] : 870)}</select></label><label>To<select name="pme">${opts(960, 1020, pl.pm ? pl.pm[1] : 1020)}</select></label></div>
          <p class="muted small">Afternoon study is between 2:30 and 5:00.</p></fieldset>
        <fieldset class="subjset"><legend>Subjects I am doing <small>(untick any you do not take)</small></legend>
          <div class="grid chks">${PL.SUBJECTS.map((x) => `<label class="check"><input type="checkbox" name="subj" value="${x.id}" ${mineNow.indexOf(x.id) >= 0 ? 'checked' : ''}> <span>${esc(x.name)}${inHatua(p.grade, x.id) ? '' : ' <small class="muted">(book study)</small>'}</span></label>`).join('')}</div></fieldset>
        <fieldset class="weakset"><legend>My weak subjects <small>(up to ${PL.MAX_WEAK} of the subjects above — they get extra lessons)</small></legend>
          <div class="grid chks">${PL.SUBJECTS.map((x) => `<label class="check"><input type="checkbox" name="weak" value="${x.id}" ${pl.weak.indexOf(x.id) >= 0 && mineNow.indexOf(x.id) >= 0 ? 'checked' : ''} ${mineNow.indexOf(x.id) >= 0 ? '' : 'disabled'}> <span>${esc(x.name)}</span></label>`).join('')}</div></fieldset>
        <div id="pfsum" aria-live="polite"></div>
        <div class="row"><button class="btn primary" type="submit">${old ? 'Save my plan' : 'Make my timetable'}</button>${old ? '<a class="btn ghost" href="#/plan">Cancel</a>' : ''}</div>
        ${old ? `<p class="muted small">Your plan started on ${PL.fmtDay(old.start)}. Changing it does not change that date.</p>` : ''}
      </form>`;
    const f = $('#pf');
    const read = () => {
      const fd = new FormData(f), n = (k) => Number(fd.get(k));
      return { am: fd.get('amon') ? [n('ams'), n('ame')] : null, pm: fd.get('pmon') ? [n('pms'), n('pme')] : null, subjects: fd.getAll('subj').map(String), weak: fd.getAll('weak').map(String) };
    };
    const summary = () => {
      const plan = read(), bad = PL.validate(plan);
      if (bad.length) { $('#pfsum').innerHTML = `<div class="note bad">${bad.map(esc).join('<br>')}</div>`; return false; }
      const sl = PL.daySlots(plan), mins = (plan.am ? plan.am[1] - plan.am[0] : 0) + (plan.pm ? plan.pm[1] - plan.pm[0] : 0);
      $('#pfsum').innerHTML = `<p class="note good">${Math.floor(mins / 60)} h ${mins % 60 ? (mins % 60) + ' min ' : ''}of study a day: <b>${plural(sl.filter((x) => x.type === 'learn').length, 'lesson')}</b> and <b>${plural(sl.filter((x) => x.type === 'pa').length, 'practice &amp; assessment slot')}</b>.</p>`;
      return true;
    };
    f.addEventListener('change', (e) => {
      if (e.target.name === 'weak' && read().weak.length > PL.MAX_WEAK) { e.target.checked = false; toast(`Choose at most ${PL.MAX_WEAK} weak subjects.`, true); }
      if (e.target.name === 'subj') { const w = $(`input[name=weak][value="${e.target.value}"]`, f); w.disabled = !e.target.checked; if (!e.target.checked) w.checked = false; }
      summary();
    });
    summary();
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!summary()) return;
      const plan = Object.assign(read(), { start: (old && old.start) || PL.firstDay(Date.now()) });
      const btn = $('button[type=submit]', f); btn.disabled = true; btn.textContent = 'Saving…';
      if (p.acct) {
        let r;
        try { r = await C.rpc('hatua_save_plan', { p_token: LS.token, p_plan: plan }); } catch (err) { r = { error: err.offline ? 'offline' : 'x' }; }
        if (r && r.error === 'session') { sessionLost(); return; }
        if (r && r.plan) { srvOf(p).plan = r.plan; delete p.pendingPlan; }
        else { p.pendingPlan = plan; toast('Saved on this phone. It will reach your teacher when you are online.'); }
      } else p.plan = plan;
      delete DB.picks[p.id]; save();
      toast(old ? 'Your plan is saved.' : 'Your timetable is ready!');
      location.hash = '#/plan';
    });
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

  async function teacher(mode) {
    setNav('teacher');
    const n = routeSeq;
    if (!C.teacher.session()) return teacherSignIn(mode);
    loading();
    const r = await trpc('hatua_teacher_home');
    if (!fresh(n)) return;
    if (r && r.error === 'signin') { await C.teacher.signOut(); return teacherSignIn(mode); }
    if (rpcFail(r)) { app.innerHTML = `<div class="card"><p>Could not load your classes.</p><button class="btn" type="button" onclick="location.reload()">Try again</button></div>`; return; }
    const t = r.teacher || {};
    const sup = t.role === 'supervisor';
    lsSet(TME_KEY, { name: t.name || '', role: t.role || 'teacher' }); updateWho();
    const tl = lsGet(TLAST_KEY), lastC = tl && r.classes.find((c) => c.id === tl.id);
    app.innerHTML = `
      <section class="hero small"><h1>${sup ? 'Supervisor' : 'Teacher'}</h1><p>${t.name ? (sup ? esc(t.name) + ' · supervisor' : 'Mwalimu ' + esc(t.name)) : esc(C.teacher.session().email)}${t.school ? ' · ' + esc(t.school) : ''}</p></section>
      ${testNote()}
      ${lastC ? `<a class="card continue" href="#/teacher/c/${esc(lastC.id)}"><span class="sub">Pick up where you left off</span><b>${esc(lastC.name)}</b><span class="meta">Grade ${lastC.grade} · ${lastC.learners} learner${lastC.learners === 1 ? '' : 's'}${lastC.waiting ? ` · <b>${lastC.waiting} waiting to join</b>` : ''}</span><span class="btn primary">Open class →</span></a>` : ''}
      ${r.classes.length ? `<h2>My classes</h2><div class="grid topics">${r.classes.map((c) => `<a class="card topic" href="#/teacher/c/${esc(c.id)}"><span class="sub">Grade ${c.grade}${c.school ? ' · ' + esc(c.school) : ' · <span class="r">no school set</span>'}</span><b>${esc(c.name)}</b><span class="meta">Class code <strong class="code">${esc(c.code)}</strong> · ${c.learners} learner${c.learners === 1 ? '' : 's'}${c.waiting ? ` <small class="pill y">${c.waiting} waiting to join</small>` : ''}</span></a>`).join('')}</div>` : `<div class="card"><p>Start by creating a class. Each class gets a <b>class code</b> that its learners use to sign in.</p></div>`}
      <form class="card form" id="newc"><h2>Create a class</h2>
        <label>Class name<input name="name" required maxlength="40" placeholder="e.g. 7 Blue"></label>
        <label>Learners’ school<input name="school" required minlength="2" maxlength="80" value="${esc(t.school || '')}" placeholder="e.g. Kilimani Junior School"></label>
        <fieldset class="seg"><legend>Grade</legend><label><input type="radio" name="grade" value="7" checked> Grade 7</label><label><input type="radio" name="grade" value="8"> Grade 8</label></fieldset>
        <button class="btn primary" type="submit">Create class</button></form>
      <div class="card"><h2>Your details</h2><form class="form" id="tme"><label>Your name<input name="name" maxlength="60" value="${esc(t.name || '')}"></label><label>School or organisation <small>(optional)</small><input name="school" maxlength="80" value="${esc(t.school || '')}"></label><fieldset class="seg"><legend>I am a</legend><label><input type="radio" name="role" value="teacher" ${sup ? '' : 'checked'}> Teacher</label><label><input type="radio" name="role" value="supervisor" ${sup ? 'checked' : ''}> Supervisor</label></fieldset><button class="btn" type="submit">Save</button></form></div>
      <div class="row"><a class="btn ghost" href="#/teacher/files">Open report files from learners without accounts</a><button class="btn ghost" id="tout" type="button">Sign out</button></div>`;
    $('#newc').addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const x = await trpc('hatua_create_class', { p_name: String(fd.get('name')).trim(), p_grade: Number(fd.get('grade')), p_school: String(fd.get('school')).trim() });
      if (x && x.error === 'too_many') { toast('You already have 30 classes.', true); return; }
      if (x && x.error === 'school') { toast('Type the learners’ school for this class.', true); return; }
      if (rpcFail(x)) return;
      location.hash = '#/teacher/c/' + x.id;
    });
    $('#tme').addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const x = await trpc('hatua_teacher_upsert', { p_name: String(fd.get('name')), p_school: String(fd.get('school')), p_role: String(fd.get('role') || 'teacher') });
      if (!rpcFail(x)) { toast('Saved.'); teacher(); }
    });
    $('#tout').addEventListener('click', async () => { await C.teacher.signOut(); lsSet(TME_KEY, null); lsSet(TLAST_KEY, null); updateWho(); location.hash = '#/'; });
  }

  /** Learner · Teacher · Supervisor — shown on every sign-in page */
  const whoTabs = (on) => `<nav class="seg tabs wide whotabs" aria-label="Sign in as">${[['learner', '#/learners', 'Learner'], ['teacher', '#/teacher', 'Teacher'], ['supervisor', '#/supervisor', 'Supervisor']].map(([k, h, l]) => `<a href="${h}" class="${k === on ? 'on' : ''}" ${k === on ? 'aria-current="page"' : ''}>${l}</a>`).join('')}</nav>`;
  const modeNow = () => (location.hash === '#/supervisor' ? 'supervisor' : 'teacher');
  function supervisor() { return teacher('supervisor'); }
  // open the account page on the "Create account" tab
  let wantSignUp = false;
  function teacherSignUp() { wantSignUp = true; return teacher('teacher'); }
  function supervisorSignUp() { wantSignUp = true; return teacher('supervisor'); }

  // after signing in, a teacher or supervisor lands on their classes (the address changes too)
  function toWorkspace(mode) { if (location.hash === '#/teacher') teacher(mode); else location.hash = '#/teacher'; }
  function teacherSignIn(mode) {
    mode = mode || modeNow();
    const sup = mode === 'supervisor';
    app.innerHTML = `
      <section class="hero small"><h1>Sign in to Hatua</h1><p>${sup ? 'Supervisors — heads of department, tutors, parents or programme leads —' : 'Teachers'} create classes, give learners their sign-in details, set daily work, and see every assessment with the learner’s working.</p></section>
      ${whoTabs(mode)}
      ${testNote()}
      <div class="seg tabs wide" role="tablist"><button class="on" data-tab="in" type="button">Sign in</button><button data-tab="up" type="button">Create ${sup ? 'a supervisor' : 'a teacher'} account</button></div>
      <form class="card form" id="tin">
        <h2>${sup ? 'Supervisor' : 'Teacher'} sign in</h2>
        <label>Email<input name="email" type="email" required autocomplete="email"></label>
        <label>Password<input name="pw" type="password" required autocomplete="current-password" minlength="8"></label>
        <button class="btn primary" type="submit">Sign in</button>
        <button class="linkbtn" id="forgot" type="button">Forgot your password?</button>
        <p class="muted small">Teachers and supervisors use the same sign-in. Your account type is chosen when you create it, and you can change it later under “Your details”.</p>
      </form>
      <form class="card form" id="tup" hidden>
        <input type="hidden" name="role" value="${mode}">
        <p class="note small" id="suphelp" ${sup ? '' : 'hidden'}>Supervisors are not class teachers — for example a head of department, tutor, parent or programme lead. A supervisor account can do everything a teacher account can: create classes, add learners, set daily work and see results.</p>
        <label>Your name<input name="name" required maxlength="60" autocomplete="name" placeholder="e.g. Jane Mwangi"></label>
        <label><span id="schlab">${sup ? 'School or organisation' : 'School'}</span> <small>(optional)</small><input name="school" maxlength="80" placeholder="e.g. Kilimani Junior School"></label>
        <label>Email<input name="email" type="email" required autocomplete="email"></label>
        <label>Password <small>(at least 8 characters)</small><input name="pw" type="password" required minlength="8" autocomplete="new-password"></label>
        <label class="check"><input type="checkbox" name="ok" required> <span id="okt">${sup ? 'I supervise learners or teachers.' : 'I am a teacher.'} I will only add learners whose school or parents have agreed to Hatua keeping their name, class and assessment work.</span></label>
        <button class="btn primary" type="submit">Create ${sup ? 'supervisor' : 'teacher'} account</button>
        ${C.live ? '<p class="muted small">We will email you a link. Tap it on this phone to confirm your email — it opens your account straight away.</p>' : ''}
      </form>
      <p class="muted small"><a href="#/teacher/files">Open report files</a> saved by learners before accounts were required (no teacher account needed).</p>`;
    $$('[data-tab]').forEach((b) => b.addEventListener('click', () => {
      $$('[data-tab]').forEach((x) => x.classList.toggle('on', x === b));
      $('#tin').hidden = b.dataset.tab !== 'in'; $('#tup').hidden = b.dataset.tab === 'in';
    }));
    if (wantSignUp) { wantSignUp = false; const up = $('[data-tab=up]'); if (up) up.click(); }
    const busy = (f, on, label) => { const b = $('button[type=submit]', f); b.disabled = on; b.textContent = label; };
    $('#tin').addEventListener('submit', async (e) => {
      e.preventDefault(); const f = e.target, fd = new FormData(f);
      busy(f, true, 'Signing in…');
      let r; try { r = await C.teacher.signIn(String(fd.get('email')).trim(), String(fd.get('pw'))); } catch (err) { r = { error: 'No internet connection. Connect and try again.' }; }
      busy(f, false, 'Sign in');
      if (r.error && /Confirm your email/.test(r.error)) { checkEmail(String(fd.get('email')).trim(), mode, true); return; }
      if (r.error) { toast(r.error, true); return; }
      toWorkspace(mode);
    });
    $('#tup').addEventListener('submit', async (e) => {
      e.preventDefault(); const f = e.target, fd = new FormData(f);
      busy(f, true, 'Creating…');
      const role = String(fd.get('role')) === 'supervisor' ? 'supervisor' : 'teacher';
      let r; try { r = await C.teacher.signUp(String(fd.get('email')).trim(), String(fd.get('pw')), String(fd.get('name')).trim(), String(fd.get('school')).trim(), role); } catch (err) { r = { error: 'No internet connection. Connect and try again.' }; }
      busy(f, false, role === 'supervisor' ? 'Create supervisor account' : 'Create teacher account');
      if (r.error) { toast(r.error, true); return; }
      if (r.confirm) { checkEmail(String(fd.get('email')).trim(), mode); return; }
      await trpc('hatua_teacher_upsert', { p_name: String(fd.get('name')).trim(), p_school: String(fd.get('school')).trim(), p_role: role });
      toWorkspace(mode);
    });
    $('#forgot').addEventListener('click', async () => {
      const em = String($('#tin input[name=email]').value).trim();
      if (!em) { toast('Type your email first, then tap “Forgot your password?”.', true); return; }
      let r; try { r = await C.teacher.resetPassword(em); } catch (err) { r = { error: 'No internet connection.' }; }
      toast(r.error || 'If that email has an account, a reset link is on its way. Open it on this phone.', !!r.error);
    });
  }

  /** after sign-up (or signing in before confirming): explain the email link */
  function checkEmail(email, mode, notYet) {
    app.innerHTML = `<div class="card checkmail"><h1>${notYet ? 'Confirm your email first' : 'Check your email'}</h1>
      <p>We sent a link to <b>${esc(email)}</b>. <b>Tap the link on this phone</b> — it confirms your email and opens your ${mode === 'supervisor' ? 'supervisor' : 'teacher'} account straight away.</p>
      <ul class="ticks"><li>Can’t see it? Look in <b>Spam</b> or <b>Promotions</b>. It comes from Supabase Auth.</li><li>Already tapped it? Just sign in with your email and password.</li></ul>
      <div class="row"><button class="btn" id="resend" type="button">Send the email again</button><a class="btn primary" href="#/${mode === 'supervisor' ? 'supervisor' : 'teacher'}">Back to sign in</a></div></div>`;
    $('#resend').addEventListener('click', async (e) => {
      e.target.disabled = true;
      let r; try { r = await C.teacher.resend(email); } catch (err) { r = { error: 'No internet connection.' }; }
      toast(r.error || 'Sent again. It can take a minute to arrive.', !!r.error);
      setTimeout(() => { e.target.disabled = false; }, 60000);
    });
  }

  /** opened from a password-reset email: choose a new password */
  function teacherPassword() {
    setNav('teacher');
    if (!C.teacher.session()) { toast('Your reset link has expired. Ask for a new one.', true); return teacherSignIn('teacher'); }
    app.innerHTML = `<section class="hero small"><h1>Choose a new password</h1><p>${esc(C.teacher.session().email || '')}</p></section>
      <form class="card form" id="npw"><label>New password <small>(at least 8 characters)</small><input name="pw" type="password" required minlength="8" autocomplete="new-password"></label>
      <label>Type it again<input name="pw2" type="password" required minlength="8" autocomplete="new-password"></label>
      <button class="btn primary" type="submit">Save new password</button></form>`;
    $('#npw').addEventListener('submit', async (e) => {
      e.preventDefault(); const fd = new FormData(e.target);
      if (fd.get('pw') !== fd.get('pw2')) { toast('The two passwords are different.', true); return; }
      let r; try { r = await C.teacher.updatePassword(String(fd.get('pw'))); } catch (err) { r = { error: 'No internet connection.' }; }
      if (r.error) { toast(r.error, true); return; }
      toast('Password changed.'); location.hash = '#/teacher';
    });
  }

  /** tapping an email link brings the sign-in key in the address: use it, then tidy the address */
  async function authLink() {
    const raw = location.hash + '&' + location.search.slice(1);
    if (!/access_token=|error_code=|error_description=/.test(raw)) return;
    let r = null; try { r = await C.teacher.fromLink(raw); } catch (e) { r = { error: 'No internet connection. Connect, then tap the email link again.' }; }
    const recovery = r && r.ok && r.type === 'recovery';
    history.replaceState(null, '', location.pathname + (recovery ? '#/teacher/password' : '#/teacher'));
    if (r && r.error) toast(r.error, true);
    else if (r && r.ok && !recovery) toast('Email confirmed — welcome to Hatua!');
  }

  let TC = null; // last class opened, for the attempt review page
  async function teacherClass(cid) {
    setNav('teacher');
    const n = routeSeq;
    if (!C.teacher.session()) return teacherSignIn();
    loading();
    const r = await trpc('hatua_class_detail', { p_class: cid });
    if (!fresh(n)) return;
    if (r && r.error === 'denied') { app.innerHTML = `<div class="card"><p>That class was not found in your account.</p><a class="btn" href="#/teacher">My classes</a></div>`; return; }
    if (rpcFail(r)) return;
    r.attempts.forEach((a) => { a.items = cleanItems(a.items); a.marks = cleanMarks(a.marks); a.topicId = a.akey; const s = rescore(a); a.p = pct(s.score, s.max); a.sc = s; });
    TC = r;
    lsSet(TLAST_KEY, { id: cid });
    const L = r.learners;
    const rules = Object.assign({}, PL.DEFAULT_RULES, r.class.rules || {});
    const today = r.today || PL.dayKey(Date.now());
    const pc = {};
    const cnt = (lid, d) => ((pc[lid] = pc[lid] || {})[d] = pc[lid][d] || { p: 0, a: 0 });
    (r.practice || []).forEach((x) => { cnt(x.l, x.d).p += x.n; });
    r.attempts.forEach((a) => { cnt(a.learner, PL.dayKey(a.at)).a++; });
    const led = {};
    L.forEach((l) => { led[l.id] = l.plan && l.plan.start ? PL.ledger({ rules, start: l.plan.start, today, counts: pc[l.id] || {} }) : null; });
    Object.assign(TC, { rules, today, led });
    const finished = L.filter((l) => led[l.id] && led[l.id].today && led[l.id].today.metToday).length;
    const noPlan = L.filter((l) => !led[l.id]).length;
    const studyToday = !!(rules.days & (1 << PL.dow(today)));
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
      <nav class="crumbs"><a href="#/teacher">My classes</a> › ${esc(r.class.name)}</nav>
      ${r.class.school ? '' : `<form class="card form note warn" id="setsch"><b>Add this class’s school.</b> Every learner must belong to a school, and it shows on their reports.<label>Learners’ school<input name="school" required minlength="2" maxlength="80" placeholder="e.g. Kilimani Junior School"></label><button class="btn primary" type="submit">Save school</button></form>`}
      <section class="card classhead"><div><span class="sub">Grade ${r.class.grade}${r.class.school ? ' · ' + esc(r.class.school) : ''}</span><h1>${esc(r.class.name)}</h1>
        <p>Learners sign in at <b>${esc(SITE.replace(/^https?:\/\//, ''))}</b> with their <b>username and PIN</b>. New learners use this class code once, to create their account.</p></div>
        <div class="bigcode"><span>Class code</span><b>${esc(r.class.code)}</b></div>${QR ? `<img class="qr" src="${QR}" alt="QR code that opens Hatua" width="96" height="96">` : ''}</section>
      ${testNote()}
      ${(r.requests || []).length ? `<div class="card note warn" id="reqs"><div class="row between nomargin"><h2>Asking to join (${r.requests.length})</h2>${r.requests.length > 1 ? '<button class="btn" id="okall" type="button">Approve all</button>' : ''}</div>
        <p class="small">Only approve learners you know are in this class. Declining deletes the request.</p>
        <ul class="reqlist">${r.requests.map((q) => `<li data-name="${esc(q.name)}"><div><b>${esc(q.name)}</b><small>username <code>${esc(q.username)}</code>${q.at ? ' · asked ' + fmtDate(q.at) : ''}</small></div><div class="row nomargin"><button class="btn primary ok" data-id="${esc(q.id)}" type="button">Approve</button><button class="btn ghost no" data-id="${esc(q.id)}" type="button">Decline</button></div></li>`).join('')}</ul></div>` : ''}
      <div class="card" id="daily"><h2>Daily work</h2>
        <form class="form rules" id="rules"><div class="row nomargin">
          <label>Practice questions a day<input type="number" name="practice" min="0" max="100" required value="${rules.practice}"></label>
          <label>Assessments a day<input type="number" name="assess" min="0" max="10" required value="${rules.assess}"></label></div>
          <fieldset class="days"><legend>Study days</legend>${PL.DAYS3.map((d, i) => `<label class="check"><input type="checkbox" name="day" value="${i}" ${rules.days & (1 << i) ? 'checked' : ''}> <span>${d}</span></label>`).join('')}</fieldset>
          <div class="row nomargin"><button class="btn" type="submit">Save rules</button><span class="muted small">Work a learner misses on a study day is added to their next study day (up to two days’ worth). New rules also apply to past days.</span></div></form>
        ${L.length ? `<p>${studyToday ? `<b>${finished} of ${L.length}</b> learners have finished today’s work (${PL.fmtDay(today)}).` : `Today (${PL.fmtDay(today)}) is not a study day.`}${noPlan ? ` <span class="pill y">${noPlan} without a study plan yet</span>` : ''}</p>
        <div><table class="tbl daily"><thead><tr><th>Learner · last 14 days</th><th>Today</th></tr></thead><tbody>
        ${L.map((l) => { const g = led[l.id]; const t = g && g.today;
          return `<tr><td><a href="#/teacher/l/${esc(cid)}/${esc(l.id)}">${esc(l.name)}</a>${g ? `<br>${stripHtml(g, today)}<br><small>${g.streak ? '🔥 ' + g.streak + ' in a row · ' : ''}${g.missed ? `<b class="r">${plural(g.missed, 'day')} missed</b>` : 'no days missed'}<br>Weak: ${(l.plan.weak || []).map((w) => esc((PL.subject(w) || { short: w }).short)).join(', ') || 'none chosen'}</small>` : ''}</td>${!g ? '<td class="muted wrap">No study plan yet — they make one when they first sign in.</td>' : `
            <td class="${t.status === 'today' && (t.dueP || t.dueA) ? (t.metToday ? 'g' : t.doneP || t.doneA ? 'y' : 'r') : ''}">${t.status === 'before' ? 'Starts ' + PL.fmtDay(l.plan.start) : t.dueP || t.dueA ? `${t.doneP}/${t.dueP} practice<br>${t.doneA}/${t.dueA} assessments${t.carryP || t.carryA ? '<br><small>includes carried-over work</small>' : ''}` : 'Rest day'}</td>`}</tr>`; }).join('')}
        </tbody></table></div>
        <p class="legend small"><span class="k g"></span> done <span class="k y"></span> part done <span class="k r"></span> missed <span class="k b"></span> extra on a rest day <span class="k n"></span> rest day · open a learner for their timetable and daily numbers</p>` : '<p class="muted">Add learners below. Each one makes a study plan the first time they sign in.</p>'}
      </div>
      <div class="card"><div class="row between nomargin"><h2>Results</h2>${r.attempts.length ? `<button class="btn" id="csv" type="button">Download results (CSV)</button>` : ''}</div>
        ${keys.length ? `<label class="filter">Show <select id="flt"><option value="">All assessments taken</option>${keys.map((k) => `<option value="${esc(k)}" ${k === sel ? 'selected' : ''}>${esc(titleOf(k))}</option>`).join('')}</select></label>
        <table class="tbl"><thead><tr><th>Learner</th>${sel ? '' : '<th>Assessment</th>'}<th>First mark</th><th>Attempts</th><th>Average</th><th>Method marks</th><th></th></tr></thead><tbody>
        ${shown.map((x) => `<tr><td>${esc(x.l.name)}</td>${sel ? '' : `<td>${esc(titleOf(x.k))}</td>`}${x.at.length ? `<td><b>${x.first}%</b></td><td>${x.at.length} of ${MAXA}</td><td>${x.avg}%</td><td>${methodSum(x.at)}</td><td>${x.at.map((a) => `<a href="#/teacher/a/${esc(cid)}/${esc(a.id)}" title="${esc(tryLabel(a.no))}">${a.no === 1 ? '1st' : 'R' + (a.no - 1)}</a>`).join(' ')}</td>` : '<td colspan="5" class="muted">Not started</td>'}</tr>`).join('')}
        </tbody></table><p class="muted small">Marks are worked out again by Hatua from each question, so they cannot be changed by the learner. “1st” is the first attempt, R1–R5 are retries. Open one to see the working and give method marks.</p>`
        : '<p class="muted">No assessments yet. They appear here as soon as learners submit them.</p>'}</div>
      <div class="card lcard"><h2>Learners (${L.length})</h2>
        ${L.length ? `<table class="tbl"><thead><tr><th>Name</th><th>Username</th><th></th></tr></thead><tbody>${L.map((l) => `<tr><td>${esc(l.name)}${l.locked ? ' <small class="pill r">locked</small>' : ''}</td><td><code>${esc(l.username)}</code></td><td><button class="linkbtn pin" data-id="${esc(l.id)}" type="button">New PIN</button> · <button class="linkbtn rm" data-id="${esc(l.id)}" type="button">Remove</button></td></tr>`).join('')}</tbody></table>` : ''}
        <form class="form" id="addl"><label>Add learners <small>(one full name per line)</small><textarea name="names" rows="4" maxlength="4000" placeholder="Achieng Wanjiru&#10;Brian Otieno&#10;Faith Chebet"></textarea></label><button class="btn primary" type="submit">Add learners</button></form>
        <div id="slips"></div>
        <div class="joinset"><p><b>Learners asking to join:</b> ${r.class.join_open === false ? 'off. Only you can add learners.' : 'on. Learners with the class code can create an account in this class, and you approve each one.'}</p><button class="btn ghost" id="jtog" type="button">${r.class.join_open === false ? 'Let learners ask to join' : 'Stop requests'}</button></div></div>
      <details class="card"><summary>Delete this class</summary><p>This removes the class, all its learners and all their assessments. It cannot be undone.</p><button class="btn" id="delc" type="button">Delete ${esc(r.class.name)}</button></details>`;
    const f = $('#flt'); if (f) f.addEventListener('change', () => { sessionStorage.setItem('hatua.tfilter.' + cid, f.value); teacherClass(cid); });
    const ss = $('#setsch'); if (ss) ss.addEventListener('submit', async (e) => {
      e.preventDefault();
      const x = await trpc('hatua_set_class_school', { p_class: cid, p_school: String(new FormData(ss).get('school')).trim() });
      if (x && x.error === 'school') { toast('Type the school name.', true); return; }
      if (!rpcFail(x)) { toast('School saved.'); teacherClass(cid); }
    });
    $('#rules').addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const days = fd.getAll('day').reduce((m, d) => m | (1 << Number(d)), 0);
      if (!days) { toast('Choose at least one study day.', true); return; }
      const x = await trpc('hatua_set_class_rules', { p_class: cid, p_practice: Number(fd.get('practice')), p_assess: Number(fd.get('assess')), p_days: days });
      if (x && x.error === 'rules') { toast('Practice must be 0–100 and assessments 0–10 a day.', true); return; }
      if (!rpcFail(x)) { toast('Rules saved. Learners get them the next time they open Hatua.'); teacherClass(cid); }
    });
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
    const approve = async (ids) => {
      for (const id of ids) { const x = await trpc('hatua_approve_learner', { p_learner: id }); if (rpcFail(x)) return; }
      toast(ids.length === 1 ? (r.requests.find((q) => q.id === ids[0]) || {}).name + ' approved. They can sign in now.' : ids.length + ' learners approved.');
      teacherClass(cid);
    };
    $$('#reqs .ok').forEach((b) => b.addEventListener('click', () => { b.disabled = true; approve([b.dataset.id]); }));
    const oa = $('#okall'); if (oa) oa.addEventListener('click', async () => {
      if (!(await confirmBox(`Approve all ${r.requests.length} learners asking to join ${r.class.name}? Check every name is someone in this class.`, 'Approve all'))) return;
      oa.disabled = true; approve(r.requests.map((q) => q.id));
    });
    $$('#reqs .no').forEach((b) => b.addEventListener('click', async () => {
      const q = r.requests.find((x) => x.id === b.dataset.id);
      if (!(await confirmBox(`Decline ${q.name}'s request? It is deleted. They can ask again.`, 'Decline'))) return;
      const x = await trpc('hatua_delete_learner', { p_learner: q.id });
      if (!rpcFail(x)) { toast('Request declined.'); teacherClass(cid); }
    }));
    $('#jtog').addEventListener('click', async () => {
      const x = await trpc('hatua_set_class_join', { p_class: cid, p_open: r.class.join_open === false });
      if (!rpcFail(x)) { toast(r.class.join_open === false ? 'Learners can ask to join again.' : 'Requests stopped. Learners already waiting stay on the list.'); teacherClass(cid); }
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

  async function teacherLearner(cid, lid) {
    setNav('teacher');
    const n = routeSeq;
    if (!C.teacher.session()) return teacherSignIn();
    loading();
    if (!TC || TC.class.id !== cid || !TC.led) { await teacherClass(cid); if (!fresh(n) || !TC) return; }
    const l = TC.learners.find((x) => x.id === lid);
    if (!l) { app.innerHTML = `<div class="card"><p>That learner was not found.</p><a class="btn" href="#/teacher/c/${esc(cid)}">Back to the class</a></div>`; return; }
    const g = TC.led[lid], plan = l.plan, rules = TC.rules, today = TC.today;
    const at = TC.attempts.filter((a) => a.learner === lid).sort((x, y) => y.at - x.at);
    const bySub = {};
    (TC.practice || []).filter((x) => x.l === lid && x.d > PL.addDays(today, -14)).forEach((x) => {
      const t = topicById(x.t), k = t ? t.subject : 'other';
      const o = (bySub[k] = bySub[k] || { n: 0, c: 0 }); o.n += x.n; o.c += x.c;
    });
    const recent = g ? g.rows.slice(-14).reverse() : [];
    app.innerHTML = `
      <nav class="crumbs"><a href="#/teacher">My classes</a> › <a href="#/teacher/c/${esc(cid)}">${esc(TC.class.name)}</a> › ${esc(l.name)}</nav>
      <section class="card"><h1>${esc(l.name)}</h1><p>Username <code>${esc(l.username)}</code> · Grade ${TC.class.grade}</p>
        ${plan ? `<p>${esc(hoursText(plan))}<br>Weak subjects: <b>${(plan.weak || []).map((w) => esc((PL.subject(w) || { name: w }).name)).join(', ') || 'none chosen'}</b><br>Plan started ${PL.fmtDay(plan.start)}${l.plan_at ? ' · last changed ' + fmtDate(l.plan_at) : ''}</p>
          <div class="tries"><div><span>Streak</span><b>${g.streak}</b></div><div><span>Days missed</span><b>${g.missed}</b></div><div><span>Assessments</span><b>${at.length}</b></div><div><span>Today</span><b>${g.today.metToday ? '✓ Done' : g.today.status === 'today' && (g.today.dueP || g.today.dueA) ? `${g.today.doneP}/${g.today.dueP} · ${g.today.doneA}/${g.today.dueA}` : '—'}</b></div></div>`
        : '<p class="note warn">No study plan yet. The learner makes one the first time they sign in.</p>'}
      </section>
      ${g ? `<div class="card"><h2>Last 4 weeks</h2>${calendarHtml(g, today)}</div>
      <div class="card"><h2>Day by day</h2><table class="tbl"><thead><tr><th>Day</th><th>Practice</th><th>Assessments</th><th></th></tr></thead><tbody>
        ${recent.map((r) => `<tr><td>${PL.fmtDay(r.day)}</td><td>${r.doneP}${r.dueP ? ' / ' + r.dueP : ''}</td><td>${r.doneA}${r.dueA ? ' / ' + r.dueA : ''}</td><td><span class="pill ${ST[r.status][0]}">${ST[r.status][1]}</span>${r.carryP || r.carryA ? ' <small class="muted">incl. carried over</small>' : ''}</td></tr>`).join('')}
      </tbody></table></div>` : ''}
      ${plan ? `<div class="card"><h2>Timetable</h2>${timetableHtml(TC.class.grade, plan, rules, lid, today, null)}</div>` : ''}
      <div class="card"><h2>Practice in the last 14 days</h2>${Object.keys(bySub).length ? `<table class="tbl"><thead><tr><th>Subject</th><th>Questions</th><th>Right first time</th></tr></thead><tbody>${Object.keys(bySub).map((k) => `<tr><td>${esc((PL.subject(k) || { name: 'Other' }).name)}</td><td>${bySub[k].n}</td><td>${pct(bySub[k].c, bySub[k].n)}%</td></tr>`).join('')}</tbody></table>` : '<p class="muted">No practice yet.</p>'}</div>
      <div class="card"><h2>Assessments</h2>${at.length ? `<table class="tbl"><thead><tr><th>Date</th><th>Assessment</th><th>Attempt</th><th>Score</th></tr></thead><tbody>${at.map((a) => `<tr><td>${fmtDate(a.at)}</td><td>${esc(a.title)}</td><td>${esc(tryLabel(a.no))}</td><td><a href="#/teacher/a/${esc(cid)}/${esc(a.id)}"><b>${a.sc.score}/${a.sc.max}</b> (${a.p}%)</a></td></tr>`).join('')}</tbody></table>` : '<p class="muted">No assessments yet.</p>'}</div>`;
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
      <div class="slipsheet">${made.map((m) => `<div class="slip"><b>${esc(m.name)}</b><span>Website: ${esc(SITE.replace(/^https?:\/\//, ''))}</span><span>Username: <code>${esc(m.username)}</code></span><span>PIN: <code>${esc(m.pin)}</code></span></div>`).join('')}</div>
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
      <nav class="crumbs"><a href="#/teacher">My classes</a> › <a href="#/teacher/c/${esc(cid)}">${esc(TC.class.name)}</a> › ${esc(l.name)}</nav>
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
      <p><b>Hatua</b> (Kiswahili for “step”) helps Junior School learners learn one step at a time. It covers every sub-strand in the KICD Grade 7 and Grade 8 <b>Mathematics</b> and <b>Integrated Science</b> designs, and the main knowledge in <b>English</b>, <b>Kiswahili</b>, <b>Social Studies</b>, <b>Pre-Technical Studies</b>, <b>Agriculture and Nutrition</b>, <b>CRE</b> and <b>Creative Arts and Sports</b> (KICD designs, revised 2024). Practical work — projects, speaking, compositions, making and performing — is done and marked in class.</p>
      <p>Maths questions and science calculations are generated by the computer, and their answers and model working are worked out by the computer too. Science fact questions come from question banks written to the curriculum design. Automated tests check tens of thousands of generated questions to make sure every model answer is correct and every model step passes the working checker.</p>
      ${QR ? `<h2>Open Hatua on a phone</h2><p>Scan this code with the phone camera:</p><img class="qr big" src="${QR}" alt="QR code that opens ${esc(SITE.replace(/^https?:\/\//, ''))}" width="180" height="180">` : ''}
      <h2>Privacy</h2>
      <h3>Trying Hatua without an account</h3><ul><li>Anyone can try two maths questions with three chances to answer. Nothing typed there leaves the device, and no name is asked for.</li><li>Everything else needs a learner account from a teacher or supervisor.</li></ul>
      <h3>Learner accounts</h3><ul><li>Your teacher creates your account, or you create it with your class code and your teacher approves it. You then sign in with your username and PIN. Hatua stores only your name, your username, your class and your assessment work (answers, working and sketches). There is no email address, phone number or photo.</li><li>Only <b>your teacher</b> can see your work. Your PIN is stored scrambled, so nobody can read it, not even the teacher.</li><li>When you sign out on a shared phone, your work is removed from that phone. It stays safe for your teacher.</li><li>Your teacher can delete your account and all your work at any time.</li></ul>
      <h3>Teachers and supervisors</h3><ul><li>Teacher and supervisor accounts store a name, an optional school or organisation, an email and a password (stored scrambled by the sign-in service). Both have the same powers, and each sees only their own classes.</li><li>Every class records the learners’ school.</li><li>Learners are children, so teachers and supervisors must only add learners whose school or parents have agreed.</li></ul>
      <h2>Limits</h2><ul><li>Constructions are done with real instruments on paper; Hatua checks your measurements (within a tolerance) and keeps your sketch for your teacher.</li><li>The mobile money and postal tables are samples for practice, not real tariffs.</li><li>Hatua is independent and is not an official KICD or KNEC product.</li></ul>
      <p class="muted small">Version ${APPV}</p></article>`;
  }

  updateWho();
  authLink().then(route);
  if (LS) sync().then((changed) => { if (changed && me() && (needsPlan(me()) || location.hash === '#/' || location.hash === '' || location.hash === '#/plan')) route(); });
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();

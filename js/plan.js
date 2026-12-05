/* Hatua study plan: the weekly timetable and the daily-target record.
   Pure functions (no page, no storage) so they can be tested in node. */
(function (G) {
  'use strict';
  const H = (G.H = G.H || {});
  const P = {};

  /* All Junior School subjects (KICD rationalised curriculum, 2024).
     Only some are on Hatua yet; the others appear on the timetable as book study. */
  P.SUBJECTS = [
    { id: 'maths', name: 'Mathematics', short: 'Maths' },
    { id: 'eng', name: 'English', short: 'English' },
    { id: 'kis', name: 'Kiswahili', short: 'Kiswahili' },
    { id: 'sci', name: 'Integrated Science', short: 'Science' },
    { id: 'sst', name: 'Social Studies', short: 'Social St.' },
    { id: 'pts', name: 'Pre-Technical Studies', short: 'Pre-Tech' },
    { id: 'agr', name: 'Agriculture and Nutrition', short: 'Agriculture' },
    { id: 're', name: 'Christian Religious Education', short: 'CRE' },
    { id: 'cas', name: 'Creative Arts and Sports', short: 'Creative Arts' },
  ];
  P.subject = (id) => P.SUBJECTS.find((s) => s.id === id) || null;
  P.MIN_SUBJECTS = 3;
  /** the subjects a learner takes (plans made before subjects were chosen take all of them) */
  P.subjectsOf = (plan) => {
    const all = P.SUBJECTS.map((s) => s.id);
    if (!plan || !Array.isArray(plan.subjects)) return all;
    return all.filter((id) => plan.subjects.indexOf(id) >= 0);
  };

  /* Study windows (minutes after midnight) */
  P.AM = [510, 720];   // 8:30 – 12:00
  P.PM = [870, 1020];  // 2:30 – 5:00
  P.LESSON = 40;       // KICD Junior School lesson length
  P.BREAK = 10;
  P.MIN_SESSION = 90;  // room for at least one lesson + the practice & assessment slot
  P.MAX_WEAK = 4;
  P.DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  P.DAYS3 = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  P.DEFAULT_RULES = { practice: 20, assess: 2, days: 31 }; // days: bit 0 = Monday … bit 6 = Sunday; 31 = Mon–Fri
  P.CARRY_DAYS = 2; // missed work carries over, at most two days' worth

  P.hhmm = (m) => { const h = Math.floor(m / 60), mm = m % 60; return (h > 12 ? h - 12 : h) + ':' + String(mm).padStart(2, '0') + (h >= 12 ? ' pm' : ' am'); };
  P.hm = (m) => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');

  /** check a plan the learner keyed in; returns a list of problems (empty = fine) */
  P.validate = function (plan) {
    const bad = [];
    if (!plan || typeof plan !== 'object') return ['No plan.'];
    const chk = (s, win, name) => {
      if (s == null) return;
      if (!Array.isArray(s) || s.length !== 2 || !s.every((x) => Number.isInteger(x))) { bad.push(name + ': times are not valid.'); return; }
      const [a, b] = s;
      if (a < win[0] || b > win[1]) bad.push(`${name} study must be between ${P.hhmm(win[0])} and ${P.hhmm(win[1])}.`);
      else if (b - a < P.MIN_SESSION) bad.push(`${name} study must be at least ${P.MIN_SESSION / 60} hours long (one lesson plus practice and assessment).`);
    };
    chk(plan.am, P.AM, 'Morning'); chk(plan.pm, P.PM, 'Afternoon');
    if (!plan.am && !plan.pm) bad.push('Choose at least one study session.');
    const weak = Array.isArray(plan.weak) ? plan.weak : [];
    if (plan.subjects != null) {
      if (!Array.isArray(plan.subjects) || plan.subjects.some((x) => !P.subject(x))) bad.push('Unknown subject.');
      else if (new Set(plan.subjects).size !== plan.subjects.length) bad.push('A subject is listed twice.');
      else if (plan.subjects.length < P.MIN_SUBJECTS) bad.push(`Choose at least ${P.MIN_SUBJECTS} subjects that you are doing.`);
      else if (weak.some((w) => plan.subjects.indexOf(w) < 0)) bad.push('A weak subject must be one of the subjects you are doing.');
    }
    if (weak.some((w) => !P.subject(w))) bad.push('Unknown subject.');
    if (weak.length > P.MAX_WEAK) bad.push(`Choose at most ${P.MAX_WEAK} weak subjects.`);
    if (new Set(weak).size !== weak.length) bad.push('A subject is listed twice.');
    return bad;
  };

  /** the slots of one session: 40-minute lessons with 10-minute breaks; the last slot is practice & assessment */
  P.sessionSlots = function (s, which) {
    if (!s) return [];
    const [a, b] = s;
    const out = [];
    let t = a;
    while (t + P.LESSON <= b) { out.push({ s: t, e: t + P.LESSON }); t += P.LESSON + P.BREAK; }
    if (b - t >= 20) out.push({ s: t, e: b }); // a shorter final slot if 20+ minutes are left
    out.forEach((x, i) => { x.type = i === out.length - 1 ? 'pa' : 'learn'; x.session = which; });
    return out;
  };
  P.daySlots = (plan) => P.sessionSlots(plan.am, 'am').concat(P.sessionSlots(plan.pm, 'pm'));
  P.studyDays = (mask) => [0, 1, 2, 3, 4, 5, 6].filter((d) => mask & (1 << d));

  function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  /** lessons per subject for the week: every subject at least once, weak subjects weighted double (largest remainder) */
  P.quotas = function (n, weak, subjects) {
    const ids = subjects || P.SUBJECTS.map((s) => s.id);
    const W = ids.map((id) => (weak.indexOf(id) >= 0 ? 2 : 1));
    const tot = W.reduce((a, b) => a + b, 0);
    const exact = W.map((w) => (n * w) / tot);
    const q = exact.map(Math.floor);
    let left = n - q.reduce((a, b) => a + b, 0);
    const order = exact.map((x, i) => [x - Math.floor(x), W[i], -i, i]).sort((x, y) => y[0] - x[0] || y[1] - x[1] || y[2] - x[2]);
    for (let k = 0; left > 0; k = (k + 1) % order.length, left--) q[order[k][3]]++;
    const out = {}; P.SUBJECTS.forEach((s) => { out[s.id] = 0; }); ids.forEach((id, i) => { out[id] = q[i]; });
    return out;
  };

  /**
   * The weekly timetable. Same plan + same learner = same timetable.
   * returns { slots: [{s,e,type,session}], days: [{dow, cells: [subjectId | null(pa)]}], quotas, perWeek }
   */
  P.timetable = function (plan, mask, seedStr) {
    const slots = P.daySlots(plan);
    const days = P.studyDays(mask == null ? P.DEFAULT_RULES.days : mask);
    const learnIdx = slots.map((x, i) => (x.type === 'learn' ? i : -1)).filter((i) => i >= 0);
    const n = learnIdx.length * days.length;
    const subjects = P.subjectsOf(plan);
    const weak = (plan.weak || []).filter((w) => subjects.indexOf(w) >= 0);
    const quotas = P.quotas(n, weak, subjects);
    const left = Object.assign({}, quotas);
    // a fixed shuffled order per learner breaks ties, so classmates get different timetables
    const tie = {}; P.SUBJECTS.forEach((s) => { tie[s.id] = hash((seedStr || '') + ':' + s.id); });
    const out = days.map((dow) => {
      const cells = slots.map(() => null);
      const today = {};
      learnIdx.forEach((si, k) => {
        const prev = k > 0 ? cells[learnIdx[k - 1]] : null;
        const cand = subjects.filter((id) => left[id] > 0);
        cand.sort((x, y) =>
          (today[x] || 0) - (today[y] || 0) ||          // a subject not yet studied today first
          (x === prev) - (y === prev) ||                // never the same subject twice in a row if avoidable
          left[y] - left[x] ||                          // then the one with most lessons still to place
          (weak.indexOf(y) >= 0) - (weak.indexOf(x) >= 0) ||
          (tie[x] ^ dow) - (tie[y] ^ dow));
        const pick = cand[0];
        cells[si] = pick; left[pick]--; today[pick] = (today[pick] || 0) + 1;
      });
      // arrange the day: weak subjects first (mornings, when learners are freshest), each group rotated by weekday for variety
      const picks = learnIdx.map((si) => cells[si]);
      const rot = (a) => (a.length ? a.slice(dow % a.length).concat(a.slice(0, dow % a.length)) : a);
      const ordered = rot(picks.filter((x) => weak.indexOf(x) >= 0)).concat(rot(picks.filter((x) => weak.indexOf(x) < 0)));
      for (let k = 1; k < ordered.length; k++) if (ordered[k] === ordered[k - 1]) { // keep repeats apart where possible
        const j = ordered.findIndex((x, m) => m > k && x !== ordered[k] && (m + 1 >= ordered.length || ordered[m + 1] !== ordered[k - 1]));
        if (j > 0) { const t = ordered[k]; ordered[k] = ordered[j]; ordered[j] = t; }
      }
      learnIdx.forEach((si, k) => { cells[si] = ordered[k]; });
      return { dow, cells };
    });
    return { slots, days: out, quotas, perWeek: n };
  };

  /* ---------- days (Kenya time: UTC+3, no daylight saving) ---------- */
  P.dayKey = (ms) => new Date(ms + 3 * 3600e3).toISOString().slice(0, 10);
  P.minuteNow = (ms) => { const d = new Date(ms + 3 * 3600e3); return d.getUTCHours() * 60 + d.getUTCMinutes(); };
  P.dow = (day) => (new Date(day + 'T00:00:00Z').getUTCDay() + 6) % 7; // 0 = Monday
  P.addDays = (day, n) => new Date(Date.parse(day + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10);
  P.daysBetween = (a, b) => Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 864e5);
  P.fmtDay = (day) => { const d = new Date(day + 'T00:00:00Z'); return P.DAYS3[P.dow(day)] + ' ' + d.getUTCDate() + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getUTCMonth()]; };
  /** the first day that counts: today if the plan is made before noon, otherwise tomorrow */
  P.firstDay = (ms) => (P.minuteNow(ms) < 720 ? P.dayKey(ms) : P.addDays(P.dayKey(ms), 1));

  /**
   * Day-by-day record from the plan's first day to today.
   * counts: { 'YYYY-MM-DD': { p: practice questions, a: assessments } }
   * Missed work carries to the next study day (at most CARRY_DAYS days' worth).
   * Work on a rest day pays off what is owed. Statuses:
   *   met · part (some work, not enough) · missed (nothing) · rest · extra (work on a rest day) · today · before (before the plan started)
   */
  P.ledger = function (o) {
    const rules = Object.assign({}, P.DEFAULT_RULES, o.rules || {});
    const today = o.today, start = o.start;
    const counts = o.counts || {};
    const rows = [];
    if (!start || !today) return { rows, today: null, streak: 0, missed: 0 };
    let from = start;
    const span = P.daysBetween(start, today);
    if (span > 180) from = P.addDays(today, -180); // keep it bounded
    let owedP = 0, owedA = 0;
    const capP = P.CARRY_DAYS * rules.practice, capA = P.CARRY_DAYS * rules.assess;
    for (let d = from, guard = 0; d <= today && guard < 400; d = P.addDays(d, 1), guard++) {
      const study = !!(rules.days & (1 << P.dow(d)));
      const c = counts[d] || {};
      const doneP = c.p || 0, doneA = c.a || 0;
      const carryP = owedP, carryA = owedA;
      const dueP = carryP + (study ? rules.practice : 0), dueA = carryA + (study ? rules.assess : 0);
      const leftP = Math.max(0, dueP - doneP), leftA = Math.max(0, dueA - doneA);
      let status;
      if (d === today) status = 'today';
      else if (!study) status = doneP || doneA ? 'extra' : 'rest';
      else if (!leftP && !leftA) status = 'met';
      else if (doneP || doneA) status = 'part';
      else status = 'missed';
      rows.push({ day: d, study, carryP, carryA, dueP, dueA, doneP, doneA, leftP, leftA, status });
      owedP = Math.min(leftP, capP); owedA = Math.min(leftA, capA);
    }
    if (start > today) rows.push({ day: today, study: !!(rules.days & (1 << P.dow(today))), carryP: 0, carryA: 0, dueP: 0, dueA: 0, doneP: (counts[today] || {}).p || 0, doneA: (counts[today] || {}).a || 0, leftP: 0, leftA: 0, status: 'before' });
    const t = rows[rows.length - 1] || null;
    if (t && t.status === 'today' && t.study && !t.leftP && !t.leftA) t.metToday = true;
    // streak: study days met in a row, counting back from today (today counts once met)
    let streak = 0;
    for (let i = rows.length - 1; i >= 0; i--) {
      const r = rows[i];
      if (r.status === 'today') { if (r.metToday) streak++; continue; }
      if (r.status === 'rest' || r.status === 'extra' || r.status === 'before') continue;
      if (r.status === 'met') streak++; else break;
    }
    const missed = rows.filter((r) => r.status === 'missed' || r.status === 'part').length;
    return { rows, today: t, streak, missed, rules };
  };

  H.plan = P;
  if (typeof module !== 'undefined' && module.exports) module.exports = P;
})(typeof window !== 'undefined' ? window : globalThis);

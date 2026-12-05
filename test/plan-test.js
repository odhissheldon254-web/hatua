/* Tests for js/plan.js — run: node test/plan-test.js */
const P = require('../js/plan.js');
let n = 0;
const ok = (c, m) => { if (!c) { console.error('FAILED: ' + m); process.exit(1); } n++; };
const eq = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), m + ' — got ' + JSON.stringify(a) + ', want ' + JSON.stringify(b));

// ---- slots for the hours Sheldon gave: 8:30/9:00–12:00 and 2:30–5:00
const am830 = P.sessionSlots([510, 720], 'am');
eq(am830.map((x) => P.hm(x.s) + '-' + P.hm(x.e)), ['08:30-09:10', '09:20-10:00', '10:10-10:50', '11:00-11:40'], '8:30–12:00 slots');
eq(am830.map((x) => x.type), ['learn', 'learn', 'learn', 'pa'], 'last morning slot is practice & assessment');
const am900 = P.sessionSlots([540, 720], 'am');
eq(am900.map((x) => P.hm(x.s) + '-' + P.hm(x.e)), ['09:00-09:40', '09:50-10:30', '10:40-11:20', '11:30-12:00'], '9:00–12:00 slots (short final slot)');
const pm = P.sessionSlots([870, 1020], 'pm');
eq(pm.map((x) => P.hm(x.s) + '-' + P.hm(x.e)), ['14:30-15:10', '15:20-16:00', '16:10-16:50'], '2:30–5:00 slots');

// ---- every slot stays inside its window and slots never overlap, for every allowed start/end
let combos = 0;
for (let a = 510; a <= 720 - 90; a += 10) for (let b = a + 90; b <= 720; b += 10) for (const pmOn of [0, 1]) {
  const plan = { am: [a, b], pm: pmOn ? [870, 1020] : null, weak: [] };
  ok(P.validate(plan).length === 0, 'valid plan rejected ' + JSON.stringify(plan));
  const s = P.daySlots(plan);
  s.forEach((x, i) => {
    const win = x.session === 'am' ? P.AM : P.PM;
    ok(x.s >= win[0] && x.e <= win[1] && x.e > x.s, 'slot outside window');
    if (i) ok(x.s >= s[i - 1].e, 'slots overlap');
  });
  ok(s.filter((x) => x.type === 'pa').length === (pmOn ? 2 : 1), 'one practice & assessment slot per session');
  ok(s.some((x) => x.type === 'learn'), 'at least one lesson');
  combos++;
}

// ---- validation
ok(P.validate({ am: [480, 720], pm: null, weak: [] }).length, 'start before 8:30 rejected');
ok(P.validate({ am: [510, 750], pm: null, weak: [] }).length, 'end after 12:00 rejected');
ok(P.validate({ am: null, pm: [870, 930], weak: [] }).length, 'too-short session rejected');
ok(P.validate({ am: null, pm: null, weak: [] }).length, 'no session rejected');
ok(P.validate({ am: [510, 720], pm: null, weak: ['maths', 'maths'] }).length, 'duplicate weak rejected');
ok(P.validate({ am: [510, 720], pm: null, weak: ['maths', 'eng', 'kis', 'sci', 'sst'] }).length, 'more than 4 weak rejected');
ok(P.validate({ am: [510, 720], pm: null, weak: ['hacking'] }).length, 'unknown subject rejected');

// ---- quotas and timetable
for (const weak of [[], ['maths'], ['maths', 'sci'], ['eng', 'kis', 'sst', 'agr']]) for (const mask of [31, 63, 127, 1, 21]) {
  const plan = { am: [510, 720], pm: [870, 1020], weak };
  const tt = P.timetable(plan, mask, 'learner-1');
  const days = P.studyDays(mask).length;
  ok(tt.perWeek === 5 * days, 'lessons per week');
  const count = {};
  tt.days.forEach((d) => d.cells.forEach((c, i) => {
    if (tt.slots[i].type === 'pa') ok(c === null, 'practice slot has no subject');
    else { ok(!!P.subject(c), 'lesson has a subject'); count[c] = (count[c] || 0) + 1; }
  }));
  const srt = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v).sort());
  eq(srt(count), srt(tt.quotas), 'placed lessons match quotas');
  const total = Object.values(tt.quotas).reduce((a, b) => a + b, 0);
  ok(total === tt.perWeek, 'quotas add up');
  if (tt.perWeek >= 9) P.SUBJECTS.forEach((s) => ok(tt.quotas[s.id] >= 1, 'every subject at least once a week: ' + s.id));
  weak.forEach((w) => P.SUBJECTS.filter((s) => weak.indexOf(s.id) < 0).forEach((s) => ok(tt.quotas[w] >= tt.quotas[s.id], `weak ${w} gets at least as many lessons as ${s.id}`)));
  // a subject is not repeated in one day while other subjects still had lessons to place
  if (tt.perWeek >= 9) tt.days.forEach((d) => {
    const lessons = d.cells.filter(Boolean);
    ok(new Set(lessons).size === lessons.length, 'no subject twice in a day (mask ' + mask + ', weak ' + weak + ')');
  });
}
const t1 = P.timetable({ am: [510, 720], pm: [870, 1020], weak: ['maths', 'sci'] }, 31, 'a');
ok(t1.quotas.maths === 5 && t1.quotas.sci === 5, 'two weak subjects on Mon–Fri get a lesson every day: ' + JSON.stringify(t1.quotas));
eq(P.timetable({ am: [510, 720], pm: [870, 1020], weak: ['maths'] }, 31, 'a'), P.timetable({ am: [510, 720], pm: [870, 1020], weak: ['maths'] }, 31, 'a'), 'same input → same timetable');

// ---- days
eq(P.dayKey(Date.parse('2026-12-04T21:30:00Z')), '2026-12-05', '00:30 Nairobi is the next day');
eq(P.dayKey(Date.parse('2026-12-05T20:59:00Z')), '2026-12-05', '23:59 Nairobi is the same day');
eq(P.dow('2026-12-07'), 0, '7 Dec 2026 is a Monday');
eq(P.addDays('2026-12-31', 1), '2027-01-01', 'year rolls over');
eq(P.firstDay(Date.parse('2026-12-07T05:00:00Z')), '2026-12-07', 'plan made at 8:00 counts today');
eq(P.firstDay(Date.parse('2026-12-07T12:00:00Z')), '2026-12-08', 'plan made at 15:00 counts from tomorrow');

// ---- ledger: Mon 7 Dec 2026 … ; rules 20 practice, 2 assessments, Mon–Fri
const rules = { practice: 20, assess: 2, days: 31 };
let L = P.ledger({ rules, start: '2026-12-07', today: '2026-12-07', counts: {} });
eq([L.today.status, L.today.dueP, L.today.dueA], ['today', 20, 2], 'first day due');
L = P.ledger({ rules, start: '2026-12-07', today: '2026-12-07', counts: { '2026-12-07': { p: 20, a: 2 } } });
ok(L.today.metToday && L.streak === 1, 'met today counts in streak');
// missed Monday entirely → Tuesday owes 40 + 4
L = P.ledger({ rules, start: '2026-12-07', today: '2026-12-08', counts: {} });
eq([L.rows[0].status, L.today.carryP, L.today.carryA, L.today.dueP, L.today.dueA], ['missed', 20, 2, 40, 4], 'missed day carries over');
ok(L.missed === 1 && L.streak === 0, 'missed count and broken streak');
// part of Monday done → only the rest carries
L = P.ledger({ rules, start: '2026-12-07', today: '2026-12-08', counts: { '2026-12-07': { p: 15, a: 1 } } });
eq([L.rows[0].status, L.today.carryP, L.today.carryA], ['part', 5, 1], 'partial day carries the remainder');
// a week of nothing → carry is capped at two days' worth
L = P.ledger({ rules, start: '2026-12-07', today: '2026-12-14', counts: {} });
eq([L.today.carryP, L.today.carryA, L.today.dueP], [40, 4, 60], 'carry capped at two days');
// missed Friday → carry waits over the weekend (no red on Sat/Sun) and lands on Monday
L = P.ledger({ rules, start: '2026-12-07', today: '2026-12-14', counts: { '2026-12-07': { p: 20, a: 2 }, '2026-12-08': { p: 20, a: 2 }, '2026-12-09': { p: 20, a: 2 }, '2026-12-10': { p: 20, a: 2 } } });
eq(L.rows.map((r) => r.status), ['met', 'met', 'met', 'met', 'missed', 'rest', 'rest', 'today'], 'weekend is rest');
eq([L.today.carryP, L.today.carryA], [20, 2], 'Friday carries to Monday');
// working on Saturday pays off Friday
L = P.ledger({ rules, start: '2026-12-07', today: '2026-12-14', counts: { '2026-12-07': { p: 20, a: 2 }, '2026-12-08': { p: 20, a: 2 }, '2026-12-09': { p: 20, a: 2 }, '2026-12-10': { p: 20, a: 2 }, '2026-12-12': { p: 25, a: 3 } } });
eq([L.rows[5].status, L.today.carryP, L.today.carryA], ['extra', 0, 0], 'Saturday work pays off Friday');
// doing more than asked carries nothing and does not bank credit
L = P.ledger({ rules, start: '2026-12-07', today: '2026-12-08', counts: { '2026-12-07': { p: 90, a: 9 } } });
eq([L.rows[0].status, L.today.dueP], ['met', 20], 'no banked credit');
// streak skips rest days
L = P.ledger({ rules, start: '2026-12-10', today: '2026-12-14', counts: { '2026-12-10': { p: 20, a: 2 }, '2026-12-11': { p: 20, a: 2 } } });
ok(L.streak === 2, 'streak across a weekend: ' + L.streak);
// plan starting tomorrow
L = P.ledger({ rules, start: '2026-12-08', today: '2026-12-07', counts: { '2026-12-07': { p: 3, a: 0 } } });
eq([L.today.status, L.today.doneP], ['before', 3], 'before the plan starts');
// teacher adds Saturday
L = P.ledger({ rules: { practice: 20, assess: 2, days: 63 }, start: '2026-12-12', today: '2026-12-13', counts: {} });
eq([L.rows[0].status, L.today.carryP], ['missed', 20], 'Saturday counts once the teacher adds it');

// ---- chosen subjects: only those are timetabled; weak must be among them
const six = ['maths', 'eng', 'kis', 'sci', 'sst', 're'];
for (const weak of [[], ['maths'], ['re', 'kis']]) for (const mask of [31, 63, 127]) {
  const plan = { am: [510, 720], pm: [870, 1020], subjects: six, weak };
  ok(P.validate(plan).length === 0, 'six subjects valid');
  const tt = P.timetable(plan, mask, 'x');
  const placed = new Set(); tt.days.forEach((d) => d.cells.forEach((c) => c && placed.add(c)));
  eq([...placed].sort(), six.slice().sort(), 'only chosen subjects placed, all of them');
  ok(Object.values(tt.quotas).reduce((a, b) => a + b, 0) === tt.perWeek, 'quotas add up (subjects)');
  weak.forEach((w) => six.filter((x) => weak.indexOf(x) < 0).forEach((x) => ok(tt.quotas[w] >= tt.quotas[x], 'weak gets at least as many')));
}
ok(P.validate({ am: [510, 720], pm: null, subjects: ['maths', 'eng'], weak: [] }).length, 'fewer than 3 subjects rejected');
ok(P.validate({ am: [510, 720], pm: null, subjects: ['maths', 'eng', 'sci'], weak: ['kis'] }).length, 'weak subject not taken rejected');
ok(P.validate({ am: [510, 720], pm: null, subjects: ['maths', 'eng', 'hacking'], weak: [] }).length, 'unknown chosen subject rejected');
eq(P.subjectsOf({ am: [510, 720] }).length, 9, 'old plans take all 9 subjects');
eq(P.subject('re').short, 'CRE', 'Religious Education is CRE');

console.log(`plan tests: ${n} checks passed (${combos} time combinations)`);

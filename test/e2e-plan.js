/* End-to-end test of the study plan: timetable, daily targets, carry-over, teacher view (test mode).
   usage: node test/e2e-plan.js <path to playwright-core> <base url> <screenshot dir> */
const { chromium } = require(process.argv[2]);
const BASE = process.argv[3], SHOTS = process.argv[4];
const assert = (c, m) => { if (!c) throw new Error('FAILED: ' + m); console.log('  ✓ ' + m); };
// Kenya time = UTC+3. Mon 7 Dec 2026 08:00 EAT = 05:00Z
const at = (day, hhmm) => new Date(`${day}T${hhmm}:00+03:00`);
(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  const go = async (h) => { await page.goto('about:blank'); await page.goto(BASE + h); await page.waitForTimeout(350); };
  const shot = (n, full) => page.screenshot({ path: `${SHOTS}/${n}.png`, fullPage: !!full });
  const text = () => page.textContent('main');
  const setTime = async (d) => { await page.clock.setFixedTime(d); };

  await setTime(at('2026-12-07', '08:00'));
  console.log('Teacher: class, learner, daily rules');
  await go('#/teacher');
  await page.click('[data-tab=up]');
  await page.fill('#tup [name=name]', 'Jane Mwangi'); await page.fill('#tup [name=email]', 't@example.test'); await page.fill('#tup [name=pw]', 'testpass123');
  await page.check('#tup [name=ok]'); await page.click('#tup button[type=submit]');
  await page.waitForSelector('#newc');
  await page.fill('#newc [name=name]', '7 Blue'); await page.fill('#newc [name=school]', 'Test Junior School'); await page.click('#newc button[type=submit]');
  await page.waitForSelector('.bigcode b');
  const code = (await page.textContent('.bigcode b')).trim(), classUrl = page.url();
  assert((await page.inputValue('#rules [name=practice]')) === '20' && (await page.inputValue('#rules [name=assess]')) === '2', 'default rules: 20 practice, 2 assessments');
  const checkedDays = await page.$$eval('#rules [name=day]', (els) => els.filter((e) => e.checked).map((e) => e.value).join(''));
  assert(checkedDays === '01234', 'default study days Monday–Friday');
  await page.fill('#rules [name=practice]', '3'); await page.fill('#rules [name=assess]', '1');
  await page.click('#rules button[type=submit]'); await page.waitForSelector('.toast'); await page.waitForTimeout(400);
  assert((await page.inputValue('#rules [name=practice]')) === '3', 'teacher set 3 practice questions a day');
  await page.fill('#addl textarea', 'Achieng Wanjiru\nBrian Otieno'); await page.click('#addl button[type=submit]');
  await page.waitForSelector('.slip');
  const pin = (await page.$$eval('.slip', (els) => els[0].textContent)).match(/PIN: (\d{4})/)[1];
  await page.click('#doneslips'); await page.waitForTimeout(500); await page.waitForSelector('#daily');
  assert((await page.textContent('#daily')).includes('No study plan yet'), 'learners without a plan are flagged');

  console.log('Learner: must key in a study plan');
  await go('#/learners');
  await page.fill('#lin [name=code]', code); await page.fill('#lin [name=user]', 'achieng'); await page.fill('#lin [name=pin]', pin);
  await page.click('#lin button[type=submit]');
  await page.waitForSelector('#pf');
  await go('#/t/g7-whole/practice'); await page.waitForSelector('#pf');
  assert(page.url().endsWith('#/plan/edit'), 'topics redirect to the plan until it is made');
  await page.uncheck('#pf [name=amon]'); await page.uncheck('#pf [name=pmon]');
  assert((await page.textContent('#pfsum')).includes('at least one study session'), 'no session → error');
  await page.click('#pf button[type=submit]'); await page.waitForTimeout(300);
  assert(page.url().endsWith('#/plan/edit'), 'invalid plan not saved');
  await page.check('#pf [name=amon]'); await page.check('#pf [name=pmon]');
  await page.selectOption('#pf [name=ams]', '540'); // 9:00
  await page.selectOption('#pf [name=pme]', '960'); // to 4:00 → 1 lesson in the afternoon
  assert((await page.textContent('#pfsum')).includes('4 lessons'), '9:00–12:00 + 2:30–4:00 = 4 lessons');
  await page.selectOption('#pf [name=pme]', '1020'); // back to 5:00
  assert((await page.textContent('#pfsum')).includes('5 lessons'), 'summary counts lessons: ' + (await page.textContent('#pfsum')).trim());
  for (const w of ['maths', 'sci', 'eng', 'kis']) await page.check(`#pf [name=weak][value=${w}]`);
  await page.click('#pf [name=weak][value=sst]'); await page.waitForSelector('.toast.bad');
  assert(!(await page.isChecked('#pf [name=weak][value=sst]')), 'a 5th weak subject is refused');
  await page.uncheck('#pf [name=weak][value=kis]'); await page.uncheck('#pf [name=weak][value=eng]');
  await shot('p1-plan-form', true);
  await page.click('#pf button[type=submit]');
  await page.waitForSelector('.ttcard');
  const tt = await page.textContent('.ttcard');
  assert(tt.includes('9:00 am') && tt.includes('Lunch break') && tt.includes('Practice & assessment'), 'timetable built from 9:00 with lunch and practice slots');
  const weakCells = await page.$$eval('.tt td.weak', (els) => els.map((e) => e.textContent));
  assert(weakCells.filter((x) => x.startsWith('Maths')).length === 5 && weakCells.filter((x) => x.startsWith('Science')).length === 5, 'weak Maths and Science get a lesson every day');
  assert((await page.$$('.tt td.tday a')).length >= 2, "today's column links Hatua topics");
  let today = await page.textContent('.today');
  assert(today.includes('Mon 7 Dec') && today.includes('0 / 3') && today.includes('0 / 1'), 'today: 0/3 practice, 0/1 assessment');
  assert(today.includes('Next') && today.includes('9:00 am'), 'next slot shown before study starts');
  await shot('p2-plan-page', true);

  console.log('Monday: 3 practice questions, no assessment');
  await setTime(at('2026-12-07', '09:15')); await go('#/');
  today = await page.textContent('.today');
  assert(today.includes('Now') && /Mathematics|Integrated Science/.test(today), 'during study time the current lesson is shown: ' + today.replace(/\s+/g, ' ').slice(0, 120));
  await shot('p3-home-today');
  for (let k = 0; k < 3; k++) {
    if (k === 0) await go('#/t/g7-whole/practice'); else await page.click('#skip');
    await page.waitForSelector('.qcard textarea.work');
    await page.fill('.qcard textarea.work', '2 + 2 = 4');
    if (await page.$('.qcard input[type=radio]')) await page.check('.qcard input[type=radio] >> nth=0'); else for (const inp of await page.$$('.qcard input.ans')) await inp.fill('4');
    await page.click('#chk'); await page.waitForSelector('#fb .note');
    await page.click('#chk').catch(() => {}); // a second check of the same question must not count again
    await page.waitForTimeout(150);
  }
  await go('#/plan');
  today = await page.textContent('.today');
  assert(today.includes('3 / 3') && today.includes('0 / 1'), 'practice counted once per question: 3/3');
  await page.waitForTimeout(4500); // practice is sent to the server a few seconds later

  console.log('Tuesday missed; Wednesday shows the carry-over');
  await setTime(at('2026-12-09', '10:00')); await go('#/plan');
  today = await page.textContent('.today');
  assert(today.includes('Tue 8 Dec') && today.includes('3 practice questions and 2 assessments were added'), 'carry-over explained: ' + today.replace(/\s+/g, ' ').slice(0, 220));
  assert(today.includes('0 / 6') && today.includes('0 / 3'), 'Wednesday due: 6 practice, 3 assessments');
  const cal = await page.$$eval('.cal .cd', (els) => els.map((e) => e.className.replace('cd ', '')));
  assert(cal.includes('y') && cal.includes('r') && cal.includes('t'), 'calendar shows part-done Monday, missed Tuesday, today');
  await shot('p4-carry-over', true);

  console.log('Wednesday: one assessment');
  await go('#/t/g7-whole/assess'); await page.click('#go');
  for (let q = 0; q < 8; q++) {
    await page.waitForSelector('.qcard textarea.work');
    await page.fill('.qcard textarea.work', '12 + 30 = 42');
    if (await page.$('.qcard input[type=radio]')) await page.check('.qcard input[type=radio] >> nth=0'); else for (const inp of await page.$$('.qcard input.ans')) await inp.fill('42');
    if (q < 7) await page.click('#next'); else await page.click('#submit');
  }
  await page.waitForSelector('.scorecard'); await page.waitForTimeout(300);
  await go('#/');
  assert((await page.textContent('.today')).includes('1 / 3'), 'assessment counted toward today');
  await go('#/plan');
  assert((await page.textContent('.weaksub')).includes('Starting point'), 'weak subject progress shows a starting point');

  console.log('Changing the plan keeps the start day');
  await go('#/plan/edit');
  assert((await page.textContent('#pf')).includes('started on Mon 7 Dec'), 'start day shown');
  await page.check('#pf [name=weak][value=eng]'); await page.click('#pf button[type=submit]'); await page.waitForSelector('.ttcard');
  const st = await page.evaluate(() => JSON.parse(localStorage.getItem('hatua.demo-server.v1')).learners.find((l) => l.username === 'achieng').plan);
  assert(st.start === '2026-12-07' && st.weak.includes('eng'), 'server kept start 2026-12-07 and saved the new weak subject');
  const forged = await page.evaluate(async () => H.cloud.rpc('hatua_save_plan', { p_token: JSON.parse(localStorage.getItem('hatua.lsess')).token, p_plan: { am: [540, 720], pm: [870, 1020], weak: ['maths', 'sci', 'eng'], start: '2026-12-20' } }));
  assert(forged.plan.start === '2026-12-07', 'a learner cannot move the start day to hide missed days');

  console.log('Teacher sees daily work');
  await go(classUrl.replace(BASE, '')); await page.waitForSelector('#daily .tbl');
  const row = await page.$eval('#daily tbody tr', (tr) => tr.textContent);
  assert(row.includes('Achieng') && row.includes('0/6 practice') && row.includes('1/3 assessments'), 'teacher: today 0/6 practice, 1/3 assessments');
  assert((await page.$$('#daily tbody tr:first-child .sq.r')).length === 1 && (await page.textContent('#daily tbody tr:first-child')).includes('2 days missed') && (await page.$$('#daily tbody tr:first-child .sq.y')).length === 1, 'teacher strip: Monday part done, Tuesday missed');
  assert((await page.textContent('#daily')).includes('0 of 2'), 'class summary: 0 of 2 finished today');
  await shot('p5-teacher-daily', true);
  await page.click('#daily tbody tr:first-child a');
  await page.waitForSelector('.cal');
  const lp = await text();
  assert(lp.includes('Morning 9:00 am') && lp.includes('Mathematics') && lp.includes('Lunch break'), 'learner page: hours, weak subjects, timetable');
  assert(/Mon 7 Dec\s*3 \/ 3\s*0 \/ 1\s*Part done/.test(lp.replace(/\s+/g, ' ')), 'day by day: Monday 3/3 practice, 0/1 assessments, part done');
  assert(lp.includes('Mathematics') && /Mathematics\s*3/.test(lp.replace(/\s+/g, ' ')), 'practice by subject: 3 Maths questions');
  await shot('p6-teacher-learner', true);

  console.log('Teacher adds Saturday');
  await go(classUrl.replace(BASE, '')); await page.waitForSelector('#rules');
  await page.check('#rules [name=day][value="5"]'); await page.click('#rules button[type=submit]'); await page.waitForSelector('.toast'); await page.waitForTimeout(400);
  assert(await page.isChecked('#rules [name=day][value="5"]'), 'Saturday saved');
  await go('#/plan'); await page.waitForTimeout(500);
  assert((await page.textContent('main')).includes('Study days: Monday to Saturday'), 'learner sees the new study days');
  assert((await page.$$eval('.tt thead th', (els) => els.length)) === 7, 'timetable now has a Saturday column');

  console.log('Saturday with nothing owed is fine; Sunday is a rest day');
  await setTime(at('2026-12-13', '11:00')); await go('#/plan');
  assert((await page.textContent('.today')).includes('rest day'), 'Sunday is a rest day');

  console.log('Guest learner: plan is optional, kept on the phone');
  await go('#/learners');
  await page.fill('#newp [name=name]', 'Guest Learner'); await page.fill('#newp [name=school]', 'Test Junior School'); await page.click('#newp button[type=submit]');
  await page.waitForSelector('.hero h1');
  assert((await page.textContent('main')).includes('Make a study plan'), 'guest is offered a plan, not forced');
  await go('#/plan/edit'); await page.click('#pf button[type=submit]'); await page.waitForSelector('.ttcard');
  assert((await page.textContent('.today')).includes('rest day'), 'guest plan works (Sunday, Mon–Fri default)');

  console.log('Print view of the timetable hides everything else');
  await page.evaluate(() => document.body.classList.add('printtt'));
  await page.emulateMedia({ media: 'print' });
  assert(await page.isVisible('.ttcard') && !(await page.isVisible('.today')), 'print shows only the timetable');
  await page.emulateMedia({ media: 'screen' });

  assert(errors.length === 0, 'no page errors' + (errors.length ? ': ' + errors.join(' | ') : ''));
  await browser.close();
  console.log('STUDY PLAN E2E PASSED');
})().catch((e) => { console.error(e.message); process.exit(1); });

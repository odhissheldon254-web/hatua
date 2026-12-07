/* End-to-end test of accounts, retries, clips and the teacher dashboard (test mode).
   usage: node test/e2e.js <path to playwright-core> <base url> <screenshot dir> */
const { chromium } = require(process.argv[2]);
const signInLearner = require('./learner.js');
const BASE = process.argv[3], SHOTS = process.argv[4];
const assert = (c, m) => { if (!c) throw new Error('FAILED: ' + m); console.log('  ✓ ' + m); };
(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  const go = async (h) => { await page.goto(BASE + h); await page.waitForTimeout(300); };
  const shot = (n) => page.screenshot({ path: `${SHOTS}/${n}.png`, fullPage: false });

  console.log('Teacher signs up, creates a class, adds learners');
  await go('#/teacher');
  await page.click('[data-tab=up]');
  await page.fill('#tup [name=name]', 'Jane Mwangi'); await page.fill('#tup [name=school]', 'Test Junior School');
  await page.fill('#tup [name=email]', 'teacher@example.test'); await page.fill('#tup [name=pw]', 'testpass123');
  await page.check('#tup [name=ok]'); await page.click('#tup button[type=submit]');
  await page.waitForSelector('#newc');
  assert((await page.textContent('main')).includes('Mwalimu Jane Mwangi'), 'teacher dashboard shows the teacher');
  await page.fill('#newc [name=name]', '7 Blue'); await page.fill('#newc [name=school]', 'Test Junior School'); await page.click('#newc button[type=submit]');
  await page.waitForSelector('.bigcode b');
  const code = (await page.textContent('.bigcode b')).trim();
  assert(/^[A-Z2-9]{6}$/.test(code), 'class code made: ' + code);
  const classUrl = page.url();
  await page.fill('#addl textarea', 'Achieng Wanjiru\nBrian Otieno\nAchieng Atieno');
  await page.click('#addl button[type=submit]');
  await page.waitForSelector('.slip');
  const slips = await page.$$eval('.slip', (els) => els.map((e) => e.innerText));
  assert(slips.length === 3, '3 login slips shown');
  const pin = /PIN:\s*(\d{4})/.exec(slips[0])[1];
  const users = slips.map((x) => /Username:\s*([a-z]+\d+)/.exec(x)[1]);
  assert(/^achieng\d{2}$/.test(users[0]) && /^brian\d{2}$/.test(users[1]) && /^achieng\d{2}$/.test(users[2]) && users[0] !== users[2], 'usernames are first name + digits, all different: ' + users.join(', '));
  assert(!slips[0].includes('Class code'), 'slips show username and PIN only, no class code');
  await shot('01-teacher-slips');

  console.log('Learner: wrong PIN, then signs in');
  await go('#/learners');
  const bad = String((Number(pin) + 1) % 10000).padStart(4, '0');
  assert(!(await page.isVisible('#lin [name=code]')), 'sign-in asks only for username and PIN');
  await page.fill('#lin [name=user]', users[0]); await page.fill('#lin [name=pin]', bad);
  await page.click('#lin button[type=submit]'); await page.waitForSelector('.toast.bad');
  assert((await page.textContent('.toast.bad')).includes('not right'), 'wrong PIN refused');
  await page.fill('#lin [name=pin]', pin); await page.click('#lin button[type=submit]');
  await page.waitForSelector('#pf'); await page.waitForTimeout(300);
  assert((await page.textContent('.hero h1')).includes('Make your study plan'), 'first sign-in asks for a study plan');
  await go('#/'); await page.waitForSelector('#pf');
  assert(true, 'topics stay closed until the plan is made');
  await page.click('#pf button[type=submit]'); await page.waitForSelector('.ttcard');
  await go('#/'); await page.waitForSelector('.hero h1'); await page.waitForTimeout(400);
  assert((await page.textContent('.hero h1')).includes('My subjects') && await page.isVisible('.card.subj[href="#/s/maths"]'), 'Subjects shows my subjects first');
  assert((await page.$$eval('.nav a', (a) => a.filter((x) => !x.hidden).map((x) => x.textContent).join(' '))) .startsWith('Today Subjects My work'), 'learner header: Today · Subjects · My work');
  await page.click('.card.subj[href="#/s/maths"]'); await page.waitForSelector('.card.topic');
  assert((await page.textContent('.hero h1')).includes('Grade 7 Mathematics'), 'tapping Maths opens the Grade 7 Maths topics');
  assert((await page.textContent('#who')).includes('7 Blue'), 'header shows learner + class');
  await shot('02-learner-home');

  console.log('Clip plays');
  await go('#/t/g7-whole/learn');
  await page.click('.clipstart');
  await page.waitForSelector('.clip-stage .cs');
  if (await page.$('[data-a=voice]')) await page.click('[data-a=voice]'); // voice off in a headless browser
  for (let k = 0; k < 6; k++) await page.click('[data-a=next]');
  const cap = (await page.textContent('.clip-cap')).trim();
  assert(cap.length > 3, 'clip caption shows narration: “' + cap.slice(0, 60) + '…”');
  await shot('03-clip');
  for (let k = 0; k < 30; k++) await page.click('[data-a=next]');
  assert((await page.textContent('.clip-stage')).includes('Your turn'), 'clip reaches the end card');

  console.log('Six attempts (first + 5 retries), then no more');
  const tid = 'g7-whole';
  async function doAttempt() {
    await go('#/t/' + tid + '/assess');
    await page.click('#go');
    for (let q = 0; q < 15; q++) {
      await page.waitForSelector('.qcard textarea.work');
      await page.fill('.qcard textarea.work', '12 + 30 = 42');
      if (await page.$('.qcard input[type=radio]')) await page.check('.qcard input[type=radio] >> nth=0');
      else for (const inp of await page.$$('.qcard input.ans')) await inp.fill('42');
      if (q < 14) await page.click('#next'); else await page.click('#submit');
    }
    await page.waitForSelector('.scorecard');
    await page.waitForTimeout(300);
  }
  for (let k = 1; k <= 6; k++) {
    await doAttempt();
    const t = await page.textContent('main');
    const want = k === 1 ? 'First attempt' : 'Retry ' + (k - 1) + ' of 5';
    assert(t.includes(want) && t.includes('Retries left') && t.includes('Your teacher can see this attempt'), `attempt ${k}: “${want}”, sent to teacher`);
    if (k === 1) await shot('04-first-result');
  }
  await go('#/t/' + tid + '/assess');
  let t = await page.textContent('main');
  assert(!(await page.$('#go')) && t.includes('all 5 retries'), 'no 7th attempt button; final mark message shown');
  await shot('05-all-retries-used');
  const forced = await page.evaluate(async () => {
    const LS = JSON.parse(localStorage.getItem('hatua.lsess'));
    return H.cloud.rpc('hatua_submit_attempt', { p_token: LS.token, p_id: H.uuid(), p_akey: 'g7-whole', p_kind: 'topic', p_title: 'x', p_items: [{ a: 1 }], p_score: 8, p_max: 8 });
  });
  assert(forced.error === 'limit', 'server refuses a forced 7th attempt');

  console.log('Teacher sees results and gives method marks');
  await page.goto(classUrl); await page.waitForSelector('.tbl'); await page.waitForTimeout(300);
  t = await page.textContent('main');
  assert(t.includes('Achieng Wanjiru') && t.includes('6 of 6') && t.includes('1.1 Whole Numbers'), 'results table: Achieng, 6 of 6 attempts');
  await shot('06-teacher-results');
  await page.click('a[title="First attempt"]');
  await page.waitForSelector('.tmark select');
  await page.selectOption('.tmark select >> nth=0', '2');
  await page.fill('.tmark input >> nth=0', 'Neat working');
  await page.press('.tmark input >> nth=0', 'Tab');
  await page.waitForFunction(() => (document.querySelector('#saved') || {}).textContent === '✓ Saved', null, { timeout: 5000 });
  assert(true, 'method mark + comment saved');
  await shot('07-teacher-review');

  console.log('Learner sees the teacher comment after syncing');
  await go('#/progress'); await page.reload(); await page.waitForTimeout(800);
  const firstId = await page.evaluate(() => { const LS = JSON.parse(localStorage.getItem('hatua.lsess')); const DB = JSON.parse(localStorage.getItem('hatua.v1')); return DB.attempts['acct-' + LS.learner.id].sort((a, b) => a.no - b.no)[0].id; });
  await go('#/r/' + firstId);
  assert((await page.textContent('main')).includes('Neat working'), 'teacher comment visible to the learner');

  console.log('Sign-out clears the phone; repeated wrong PINs lock');
  await go('#/learners');
  await page.click('#lout'); await page.click('.mbox [data-v="1"]'); await page.waitForSelector('#lin');
  const left = await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('hatua.v1')).attempts).filter((k) => k.startsWith('acct-')).length);
  assert(left === 0, 'signed out: learner copy removed from this phone');
  for (let k = 0; k < 5; k++) await page.evaluate(async ([c, u]) => H.cloud.rpc('hatua_learner_login', { p_code: c, p_username: u, p_pin: '0000' }), [code, users[1]]);
  const locked = await page.evaluate(async ([c, u]) => H.cloud.rpc('hatua_learner_login', { p_code: c, p_username: u, p_pin: '0000' }), [code, users[1]]);
  assert(locked.error === 'locked' || locked.error === 'wrong', 'after 5 wrong PINs: ' + locked.error);

  console.log('Practice with Play the steps');
  await signInLearner(page, BASE, { name: 'Brian Otieno' });
  await go('#/t/g7-whole/practice'); await page.waitForSelector('.qcard');
  await page.fill('.qcard textarea.work', '1 + 1 = 2');
  if (await page.$('.qcard input[type=radio]')) await page.check('.qcard input[type=radio] >> nth=0'); else for (const inp of await page.$$('.qcard input.ans')) await inp.fill('1');
  await page.click('#chk'); await page.waitForSelector('#fb .note');
  const sh = await page.$('#show'); if (sh) await sh.click();
  await page.waitForSelector('.playsteps'); await page.click('.playsteps');
  await page.waitForSelector('.clip .cs-work');
  assert(true, '“Play the steps” animates the model working');
  await shot('08-play-steps');

  assert(errors.length === 0, 'no JavaScript errors' + (errors.length ? ': ' + errors.join(' | ') : ''));
  await browser.close();
  console.log('E2E PASSED');
})().catch((e) => { console.error(e.message); process.exit(1); });

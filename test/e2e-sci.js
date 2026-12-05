/* Browser test of the Integrated Science subject (guest learner, no server needed).
   usage: node test/e2e-sci.js <path to playwright-core> <base url> <screenshot dir> */
const { chromium } = require(process.argv[2]);
const BASE = process.argv[3], SHOTS = process.argv[4];
const assert = (c, m) => { if (!c) throw new Error('FAILED: ' + m); console.log('  ✓ ' + m); };
(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const page = await (await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })).newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  const go = async (h) => { await page.goto(BASE + h); await page.waitForTimeout(300); };
  const shot = (n) => page.screenshot({ path: `${SHOTS}/${n}.png` });

  await go('#/learners');
  await page.fill('#newp [name=name]', 'Science Tester'); await page.fill('#newp [name=school]', 'Test Junior School'); await page.click('#newp button[type=submit]');
  await page.waitForSelector('.hero h1');
  assert((await page.textContent('.hero h1')).includes('Grade 7 Mathematics'), 'home still opens on Maths');
  await page.click('[data-sj=sci]'); await page.waitForTimeout(200);
  assert((await page.textContent('.hero h1')).includes('Grade 7 Integrated Science'), 'Science tab switches the subject');
  const cards = await page.$$eval('.card.topic b', (els) => els.map((e) => e.textContent));
  assert(cards.length === 9 && cards.includes('Magnetism') && cards.includes('Laboratory Safety'), '9 Grade 7 Science topics listed');
  await shot('s1-science-home');

  await go('#/t/g7s-safety/learn');
  assert((await page.$$('.hazrow svg.haz')).length === 5, 'Laboratory Safety lesson shows the 5 hazard symbols');
  await page.click('.clipstart'); await page.waitForSelector('.clip-stage .cs');
  if (await page.$('[data-a=voice]')) await page.click('[data-a=voice]');
  for (let k = 0; k < 40; k++) await page.click('[data-a=next]');
  assert((await page.textContent('.clip-stage')).includes('Explain each answer'), 'clip plays to a Science end card');
  await shot('s2-clip');

  await go('#/t/g7s-mixtures/practice'); await page.waitForSelector('.qcard');
  assert(!(await page.$('.qcard .keys')), 'no maths keypad on a Science reasoning question');
  await page.check('.qcard input[type=radio] >> nth=0');
  await page.fill('.qcard textarea.work', 'I chose this because of what the lesson says.');
  await page.click('#chk'); await page.waitForSelector('#fb .note, #fb .expl');
  assert((await page.textContent('#fb')).includes('I chose this because'), 'practice feedback shows the learner’s reasoning');
  await shot('s3-practice');

  // full topic assessment with a calculation topic
  await go('#/t/g7s-apparatus/assess'); await page.click('#go');
  const seen = [];
  for (let q = 0; q < 8; q++) {
    await page.waitForSelector('.qcard textarea.work');
    seen.push((await page.textContent('.qcard .qtext, .qcard .q')) || '');
    await page.fill('.qcard textarea.work', 'Density = mass ÷ volume\n= 60 ÷ 20\n= 3');
    if (await page.$('.qcard input[type=radio]')) await page.check('.qcard input[type=radio] >> nth=0');
    else for (const inp of await page.$$('.qcard input.ans')) await inp.fill('3');
    if (q < 7) await page.click('#next'); else await page.click('#submit');
  }
  await page.waitForSelector('.scorecard');
  assert((await page.textContent('main')).includes('First attempt'), 'Science assessment submits and gives a first mark');
  assert(new Set(seen.filter(Boolean)).size === seen.filter(Boolean).length, 'no repeated question inside the assessment');
  await shot('s4-result');

  await go('#/test/7/sci');
  assert((await page.textContent('main')).includes('Grade 7 Integrated Science mixed test') && (await page.textContent('main')).includes('9 questions'), 'Science mixed test page: 9 questions');
  await page.click('#go');
  for (let q = 0; q < 9; q++) {
    await page.waitForSelector('.qcard textarea.work');
    await page.fill('.qcard textarea.work', 'Because the lesson explains it.\n= 1');
    if (await page.$('.qcard input[type=radio]')) await page.check('.qcard input[type=radio] >> nth=0');
    else for (const inp of await page.$$('.qcard input.ans')) await inp.fill('1');
    if (q < 8) await page.click('#next'); else await page.click('#submit');
  }
  await page.waitForSelector('.scorecard');
  const key = await page.evaluate(() => { const DB = JSON.parse(localStorage.getItem('hatua.v1')); return DB.attempts[DB.current].map((a) => a.topicId); });
  assert(key.includes('test7-sci') && key.includes('g7s-apparatus'), 'attempts saved under g7s-apparatus and test7-sci');
  assert(await page.$('a[href="#/test/7/sci"]'), 'retry button goes back to the Science mixed test');

  await go('#/'); assert((await page.textContent('.hero h1')).includes('Integrated Science'), 'home remembers the chosen subject');
  await page.click('[data-sj=maths]'); await page.waitForTimeout(200);
  await go('#/t/g7-whole/practice'); await page.waitForSelector('.qcard');
  assert(await page.$('.qcard .keys'), 'maths questions still show the keypad (control check)');
  await go('#/');
  assert((await page.textContent('.hero h1')).includes('Mathematics') && (await page.$$('.card.topic')).length > 9, 'Maths tab still lists the maths topics');
  assert(errors.length === 0, 'no JavaScript errors' + (errors.length ? ': ' + errors.join(' | ') : ''));
  await browser.close();
  console.log('SCIENCE E2E PASSED');
})().catch((e) => { console.error(e.message); process.exit(1); });

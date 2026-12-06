/* Free taste without an account: two maths questions, three checks, then sign up.
   usage: node test/e2e-taste.js <path to playwright-core> <base url> <screenshot dir> */
const { chromium } = require(process.argv[2]);
const BASE = process.argv[3], SHOTS = process.argv[4];
const assert = (c, m) => { if (!c) throw new Error('FAILED: ' + m); console.log('  ✓ ' + m); };
(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  const go = async (h) => { await page.goto('about:blank'); await page.goto(BASE + h); await page.waitForTimeout(350); };
  const left = () => page.textContent('#tleft');
  const answer = (i) => page.evaluate((i) => { const st = JSON.parse(localStorage.getItem('hatua.taste')); const x = st.qs[i]; const t = H.TOPICS.find((t) => t.id === x.t); const q = t.gens[x.g](H.rng(x.s)); return { text: H.show(q.ans.value), steps: q.steps }; }, i);
  const card = (i) => `.qcard[data-i="${i}"]`;

  console.log('Without an account everything is locked except the taste');
  await go('#/');
  assert(await page.isVisible('.grid.roles') && !(await page.$('.card.topic')), '#/ → welcome page with Learner · Teacher · Supervisor, no topics');
  assert((await page.textContent('#who')) === 'Sign in' && (await page.$$eval('.nav a', (a) => a.filter((x) => !x.hidden).length)) === 0, 'signed out: header shows only “Sign in”');
  assert((await page.$$eval('.card.role a', (a) => a.map((x) => x.textContent + '>' + x.getAttribute('href')).join(' '))) === 'Sign in>#/learners Create account>#/join Sign in>#/teacher Create account>#/teacher/signup Sign in>#/supervisor Create account>#/supervisor/signup', 'each role has Sign in and Create account');
  await go('#/teacher/signup');
  assert(await page.isVisible('#tup') && (await page.textContent('[data-tab=up]')).includes('teacher'), 'Teacher “Create account” opens the teacher sign-up form');
  await go('#/supervisor/signup');
  assert(await page.isVisible('#tup') && (await page.textContent('[data-tab=up]')).includes('supervisor'), 'Supervisor “Create account” opens the supervisor sign-up form');
  for (const h of ['#/learners', '#/t/g7-whole/practice', '#/t/g7-whole/assess', '#/test/7', '#/plan', '#/progress']) {
    await go(h);
    assert(await page.isVisible('#lin'), h + ' → sign-in page');
  }
  assert(!(await page.$('#newp')), 'no form to practise without an account');
  await page.click('.taste a[href="#/try"]'); await page.waitForSelector('.qcard');
  assert((await page.$$('.qcard')).length === 2, 'two questions');
  assert((await left()).includes('3 chances'), '3 chances to start');
  await page.screenshot({ path: `${SHOTS}/t1-taste.png` });

  console.log('Working is required, and does not use a chance');
  await page.fill(`${card(0)} input.ans`, '1'); await page.click(`${card(0)} .chk`);
  assert((await page.textContent(`${card(0)} .fb`)).includes('Show your working'), 'empty working refused');
  assert((await left()).includes('3 chances'), 'still 3 chances');

  console.log('A wrong answer uses a chance; reloading does not reset it');
  await page.fill(`${card(0)} textarea.work`, '1 + 1 = 2'); await page.fill(`${card(0)} input.ans`, '99999'); await page.click(`${card(0)} .chk`);
  assert((await page.textContent(`${card(0)} .fb`)).includes('Not quite'), 'wrong answer marked');
  assert((await left()).includes('2 chances'), '2 chances left');
  await go('#/try');
  assert((await left()).includes('2 chances'), 'reload keeps 2 chances, same questions');

  console.log('A right answer locks that question');
  const a1 = await answer(1);
  await page.fill(`${card(1)} textarea.work`, a1.steps.join('\n')); await page.fill(`${card(1)} input.ans`, a1.text); await page.click(`${card(1)} .chk`);
  assert((await page.textContent(`${card(1)} .fb`)).includes('Correct'), 'question 2 correct');
  assert(!(await page.isVisible(`${card(1)} .chk`)), 'its Check button is gone');
  assert((await left()).includes('1 chance left'), '1 chance left');

  console.log('Last chance used → taste over');
  await page.fill(`${card(0)} textarea.work`, '2 + 2 = 4'); await page.fill(`${card(0)} input.ans`, '88888'); await page.click(`${card(0)} .chk`);
  await page.waitForSelector('#tend');
  assert((await left()).includes('No chances left'), 'no chances left');
  assert((await page.textContent('#tend')).includes('one of the two'), 'end card counts 1 of 2 right');
  assert(await page.isVisible('#tend a[href="#/teacher/signup"]') && await page.isVisible('#tend a[href="#/learners"]'), 'end card links to sign-in and teacher sign-up');
  assert(!(await page.isVisible('.chk')), 'no more Check buttons');
  await page.screenshot({ path: `${SHOTS}/t2-taste-over.png`, fullPage: true });
  await go('#/try');
  assert(await page.isVisible('#tend') && !(await page.$('.chk')), 'still over after reload');
  const tamper = await page.evaluate(() => { const st = JSON.parse(localStorage.getItem('hatua.taste')); st.left = 99; localStorage.setItem('hatua.taste', JSON.stringify(st)); return true; });
  void tamper; await go('#/try');
  assert(await page.isVisible('#tend'), 'raising the chance count by hand does not reopen it');

  assert(errors.length === 0, 'no page errors' + (errors.length ? ': ' + errors.join(' | ') : ''));
  await browser.close();
  console.log('TASTE E2E PASSED');
})().catch((e) => { console.error(e.message); process.exit(1); });

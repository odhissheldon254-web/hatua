/* Challenge questions (test mode).
   usage: node test/e2e-challenge.js <path to playwright-core> <base url> <screenshot dir> */
const { chromium } = require(process.argv[2]);
const signInLearner = require('./learner.js');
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

  await signInLearner(page, BASE, { name: 'Challenge Tester' });

  console.log('Every maths topic has a Challenge tab; a science fact topic without one does not');
  const ids = await page.evaluate(() => H.TOPICS.filter((t) => H.hardIndexes(t).length).map((t) => t.id));
  assert(ids.length >= 30, ids.length + ' topics have challenge questions');
  // v10: every topic has challenge (hard) questions, so every topic shows a Challenge tab
  assert(await page.evaluate(() => H.TOPICS.every((t) => H.hardIndexes(t).length > 0)), 'every topic has challenge questions');
  await go('#/t/g7sst-maps');
  assert(await page.$('a[href="#/t/g7sst-maps/challenge"]'), 'Social Studies topic has a Challenge tab');
  await go('#/t/g7sst-maps/challenge'); await page.waitForSelector('.qcard');
  assert(await page.isVisible('.pill.hard'), 'Social Studies challenge question is marked hard');

  console.log('Challenge practice only serves hard questions');
  await go('#/t/g8-ratio/challenge');
  for (let k = 0; k < 4; k++) {
    await page.waitForSelector('.qcard');
    assert(await page.isVisible('.pill.hard'), 'question ' + (k + 1) + ' is labelled Challenge');
    await page.click('#skip'); await page.waitForTimeout(150);
  }
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), 'no sideways scrolling with four tabs');
  await page.screenshot({ path: `${SHOTS}/c1-challenge.png` });

  console.log('Answering a challenge question right counts as practice');
  const before = await page.evaluate(() => JSON.stringify(JSON.parse(localStorage.getItem('hatua.v1')).pday || {}));
  await go('#/t/g7-whole/challenge'); await page.waitForSelector('.qcard');
  const txt = await page.textContent('.qtext');
  const m = /taking ([\d,]+) learners.*?(\d+) buses that carry (\d+).*?(\d+) vans that carry (\d+)/.exec(txt);
  assert(!!m, 'question text read');
  const n = Number(m[1].replace(/,/g, '')) - m[2] * m[3] - m[4] * m[5];
  await page.fill('.qcard textarea', `${m[2]} × ${m[3]} = ${m[2] * m[3]}\n${m[4]} × ${m[5]} = ${m[4] * m[5]}\n${m[1].replace(/,/g, '')} − ${m[2] * m[3] + m[4] * m[5]} = ${n}`);
  await page.fill('.qcard input.ans', String(n));
  await page.click('#chk'); await page.waitForTimeout(300);
  assert(/correct|well done|right/i.test(await page.textContent('#fb')), 'correct answer accepted: ' + (await page.textContent('#fb')).slice(0, 60));
  const after = await page.evaluate(() => JSON.stringify(JSON.parse(localStorage.getItem('hatua.v1')).pday || {}));
  assert(after !== before, 'practice count went up');

  console.log('Grade 8 Integrated Science is listed and works');
  await page.evaluate(() => { sessionStorage.setItem('hatua.grade', '8'); });
  await go('#/s/sci');
  assert((await page.textContent('.hero h1')).includes('Grade 8 Integrated Science'), 'Grade 8 Science home');
  const n8 = await page.$$eval('a.card.topic', (a) => a.length);
  assert(n8 === 8, n8 + ' Grade 8 Science topics shown');
  await go('#/t/g8s-pressure');
  assert((await page.textContent('.lesson')).includes('Pressure = force ÷ area'), 'pressure lesson shows');
  await page.click('.clipstart'); await page.waitForTimeout(800);
  await go('#/t/g8s-pressure/challenge'); await page.waitForSelector('.qcard');
  assert(await page.isVisible('.pill.hard'), 'science challenge question shown');
  await go('#/t/g8s-fire/practice'); await page.waitForSelector('.qcard .mcq');
  assert((await page.$$('.qcard .opt')).length >= 2, 'fire question has options');
  await go('#/test/8/sci'); await page.waitForSelector('#go');
  assert((await page.textContent('.card')).includes('8 questions'), 'Grade 8 Science mixed test has 8 questions');
  await page.screenshot({ path: `${SHOTS}/c3-sci8-test.png` });

  assert(errors.length === 0, 'no page errors' + (errors.length ? ': ' + errors.join(' | ') : ''));
  await browser.close();
  console.log('CHALLENGE E2E PASSED');
})().catch((e) => { console.error(e.message); process.exit(1); });

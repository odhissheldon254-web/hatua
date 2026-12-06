/* Smoke test against the real Supabase project (no accounts are created).
   usage: node test/live-smoke.js <path to playwright-core> <base url> */
const { chromium } = require(process.argv[2]);
const BASE = process.argv[3];
const assert = (c, m) => { if (!c) throw new Error('FAILED: ' + m); console.log('  ✓ ' + m); };
(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const page = await (await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true })).newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/400|401|403/.test(m.text())) errors.push(m.text()); });
  await page.goto(BASE + '#/learners'); await page.waitForSelector('#lin');
  assert(await page.evaluate(() => H.cloud.live === true), 'site is connected to Supabase (live mode)');
  assert(!(await page.textContent('main')).includes('Test mode'), 'no “Test mode” notice');
  if (await page.$('#chcls')) await page.click('#chcls');
  await page.fill('#lin [name=code]', 'ZZZZZZ'); await page.fill('#lin [name=user]', 'nobody'); await page.fill('#lin [name=pin]', '1234');
  await page.click('#lin button[type=submit]'); await page.waitForSelector('.toast.bad');
  assert((await page.textContent('.toast.bad')).includes('not right'), 'wrong class code answered by the real server');
  await page.goto(BASE + '#/teacher'); await page.waitForSelector('#tin');
  await page.fill('#tin [name=email]', 'nobody@example.invalid'); await page.fill('#tin [name=pw]', 'wrongpass1');
  await page.evaluate(() => document.querySelectorAll('.toast').forEach((t) => t.remove()));
  await page.click('#tin button[type=submit]'); await page.waitForSelector('.toast.bad');
  assert(/Wrong email or password|Confirm/.test(await page.textContent('.toast.bad')), 'teacher sign-in answered by Supabase Auth: ' + (await page.textContent('.toast.bad')));
  await page.goto(BASE + '#/t/g7-whole/learn'); await page.waitForSelector('main');
  assert(errors.length === 0, 'no JavaScript errors' + (errors.length ? ': ' + errors.join(' | ') : ''));
  await browser.close();
  console.log('LIVE SMOKE PASSED');
})().catch((e) => { console.error(e.message); process.exit(1); });

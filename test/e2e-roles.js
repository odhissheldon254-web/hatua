/* Supervisors and schools (test mode).
   usage: node test/e2e-roles.js <path to playwright-core> <base url> <screenshot dir> */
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
  const shot = (n) => page.screenshot({ path: `${SHOTS}/${n}.png`, fullPage: true });

  console.log('Supervisor signs up with no school');
  await go('#/learners');
  assert((await page.$$eval('.whotabs a', (x) => x.map((a) => a.textContent).join(' '))) === 'Learner Teacher Supervisor', 'sign-in page offers Learner · Teacher · Supervisor');
  assert(await page.isVisible('#lin'), 'Learner is chosen by default, with the class-code form');
  await page.click('.whotabs a[href="#/supervisor"]'); await page.waitForSelector('#tin');
  assert((await page.textContent('#tin h2')).includes('Supervisor sign in'), 'Supervisor tab shows supervisor sign-in');
  await page.click('[data-tab=up]');
  assert(await page.isVisible('#suphelp'), 'supervisor tab explains what a supervisor is');
  assert(!(await page.isVisible('#tin')), 'sign-in form is hidden while signing up');
  assert((await page.textContent('#okt')).startsWith('I supervise'), 'consent wording fits a supervisor');
  assert((await page.textContent('#tup')).includes('School or organisation (optional)'), 'school is marked optional');
  await shot('r1-supervisor-signup');
  await page.fill('#tup [name=name]', 'Sheldon Odhiambo'); await page.fill('#tup [name=email]', 'sup@example.test'); await page.fill('#tup [name=pw]', 'testpass123');
  await page.check('#tup [name=ok]'); await page.click('#tup button[type=submit]');
  await page.waitForSelector('#newc');
  const hero = await page.textContent('.hero');
  assert(hero.includes('Supervisor') && hero.includes('Sheldon Odhiambo · supervisor') && !hero.includes('Mwalimu'), 'dashboard says Supervisor');
  assert((await page.inputValue('#newc [name=school]')) === '', 'no school to prefill');

  console.log('A class must have a school');
  await page.fill('#newc [name=name]', 'Holiday group'); await page.click('#newc button[type=submit]'); await page.waitForTimeout(400);
  assert(await page.isVisible('#newc'), 'class not created without a school');
  const bypass = await page.evaluate(() => H.cloud.rpc('hatua_create_class', { p_name: 'X', p_grade: 7, p_school: ' ' }, true));
  assert(bypass.error === 'school', 'server refuses a class without a school');
  await page.fill('#newc [name=school]', 'Kilimani Junior School'); await page.click('#newc button[type=submit]');
  await page.waitForSelector('.bigcode b');
  const code = (await page.textContent('.bigcode b')).trim(), classUrl = page.url().replace(BASE, '');
  assert((await page.textContent('.classhead')).includes('Kilimani Junior School'), 'class shows its school');
  assert(await page.isVisible('#rules'), 'supervisor has daily rules like a teacher');
  await page.fill('#addl textarea', 'Achieng Wanjiru'); await page.click('#addl button[type=submit]'); await page.waitForSelector('.slip');
  const pin = (await page.textContent('.slip')).match(/PIN: (\d{4})/)[1];

  console.log('Learner gets the school from the class');
  await go('#/learners');
  if (await page.$('#chcls')) await page.click('#chcls');
  await page.fill('#lin [name=code]', code); await page.fill('#lin [name=user]', 'achieng'); await page.fill('#lin [name=pin]', pin);
  await page.click('#lin button[type=submit]'); await page.waitForSelector('#pf');
  const prof = await page.evaluate(() => JSON.parse(localStorage.getItem('hatua.v1')).profiles.find((p) => p.acct));
  assert(prof.school === 'Kilimani Junior School', 'learner profile school = class school');

  console.log('Older class without a school asks for one');
  await page.evaluate(() => { const k = 'hatua.demo-server.v1'; const d = JSON.parse(localStorage.getItem(k)); d.classes[0].school = ''; localStorage.setItem(k, JSON.stringify(d)); });
  await go(classUrl); await page.waitForSelector('#setsch');
  await shot('r2-set-school');
  await page.fill('#setsch [name=school]', 'Kilimani JS'); await page.click('#setsch button[type=submit]');
  await page.waitForTimeout(600);
  assert(!(await page.$('#setsch')) && (await page.textContent('.classhead')).includes('Kilimani JS'), 'school saved');

  console.log('Switch role in Your details; teacher with a school gets it prefilled');
  await go('#/teacher'); await page.waitForSelector('#tme');
  await page.check('#tme [name=role][value=teacher]'); await page.fill('#tme [name=school]', 'Moi Avenue School'); await page.click('#tme button[type=submit]');
  await page.waitForTimeout(600);
  assert((await page.textContent('.hero')).includes('Mwalimu Sheldon Odhiambo'), 'now shown as a teacher');
  assert((await page.inputValue('#newc [name=school]')) === 'Moi Avenue School', 'class school prefilled from the teacher');

  console.log('Teacher tab and guest learner');
  await page.click('#tout'); await page.waitForTimeout(600);
  assert(!/teacher/.test(await page.evaluate(() => location.hash)) && !/Teacher|Supervisor/.test(await page.textContent('#who')) && await page.isHidden('.nav a[href="#/teacher"]'), 'signing out of the teacher account leaves the teacher workspace');
  await go('#/teacher'); await page.click('[data-tab=up]');
  assert((await page.textContent('#okt')).startsWith('I am a teacher') && (await page.textContent('#tup')).includes('School (optional)') && !(await page.isVisible('#suphelp')), 'teacher tab wording');
  await go('#/learners');
  assert(!(await page.$('#newp')), 'no way to practise without an account');

  console.log('Opening Hatua from an email link');
  await page.goto('about:blank'); await page.goto(BASE + '#access_token=abc&refresh_token=def&expires_in=3600&type=signup'); await page.waitForTimeout(500);
  assert((await page.evaluate(() => location.hash)) === '#/teacher' && await page.isVisible('#tin'), 'the sign-in key is removed from the address and the teacher page opens');
  await page.goto('about:blank'); await page.goto(BASE + '#error=access_denied&error_code=otp_expired&error_description=expired'); await page.waitForSelector('.toast');
  assert((await page.textContent('.toast')).includes('expired or was already used'), 'an expired link explains what to do');
  await shot('r9-sign-in-chooser');

  assert(errors.length === 0, 'no page errors' + (errors.length ? ': ' + errors.join(' | ') : ''));
  await browser.close();
  console.log('ROLES E2E PASSED');
})().catch((e) => { console.error(e.message); process.exit(1); });

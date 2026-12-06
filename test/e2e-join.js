/* Learners ask to join a class with the class code; the teacher or supervisor approves (test mode).
   usage: node test/e2e-join.js <path to playwright-core> <base url> <screenshot dir> */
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
  const toast = async () => { await page.waitForSelector('.toast'); const t = await page.textContent('.toast'); await page.evaluate(() => document.querySelectorAll('.toast').forEach((x) => x.remove())); return t; };
  const yes = async () => { await page.waitForSelector('.modal [data-v="1"]'); await page.click('.modal [data-v="1"]'); };

  console.log('Supervisor makes a class');
  await go('#/learners');
  const { code, cid, email } = await page.evaluate(async () => {
    const email = 'sup' + Math.random().toString(36).slice(2, 7) + '@example.test';
    await H.cloud.teacher.signUp(email, 'testpass123', 'Sheldon O', '', 'supervisor');
    const c = await H.cloud.rpc('hatua_create_class', { p_name: '7 Blue', p_grade: 7, p_school: 'Kilimani Junior School' }, true);
    await H.cloud.teacher.signOut();
    return { code: c.code, cid: c.id, email };
  });

  console.log('A learner with only the class code asks to join');
  await go('#/learners');
  assert(await page.isVisible('a.btn[href="#/join"]'), 'sign-in page offers “Ask to join my class”');
  await page.click('a.btn[href="#/join"]'); await page.waitForSelector('#join');
  await shot('k1-join-form');
  const fill = async (c, n, p, p2) => { await page.fill('#join [name=code]', c); await page.fill('#join [name=name]', n); await page.fill('#join [name=pin]', p); await page.fill('#join [name=pin2]', p2 == null ? p : p2); await page.click('#join button[type=submit]'); };
  await fill(code, 'Brian Otieno', '2580', '2581');
  assert((await toast()).includes('not the same'), 'PINs that differ are refused');
  await fill('ZZZZZZ', 'Brian Otieno', '2580');
  assert((await toast()).includes('not found'), 'unknown class code is refused');
  await fill(code, 'Brian', '2580');
  assert((await toast()).includes('first and last name'), 'first name only is refused');
  await fill(code, 'Brian Otieno', '1234');
  assert((await toast()).includes('too easy'), '1234 is refused as too easy');
  await fill(code.toLowerCase(), 'Brian  Otieno', '2580');
  await page.waitForSelector('.joined');
  const sent = (await page.textContent('.joined')).replace(/\s+/g, ' ');
  const buser = (/username is (brian\d{2})/.exec(sent) || [])[1];
  assert(sent.includes('Account created') && sent.includes('7 Blue') && buser, 'account created; username shown: ' + buser);
  assert(sent.includes('username and PIN only'), 'learner is told the class code was only for joining');
  await shot('k2-request-sent');

  console.log('Before approval the learner cannot sign in');
  await page.click('.joined a.btn[href="#/learners"]'); await page.waitForSelector('#lin');
  assert((await page.inputValue('#lin [name=user]')) === buser && !(await page.isVisible('#lin [name=code]')), 'sign-in form: username filled in, no class code asked');
  await page.fill('#lin [name=pin]', '2580'); await page.click('#lin button[type=submit]');
  assert((await toast()).includes('not approved you yet'), 'pending learner is told to wait for approval');
  await go('#/plan');
  assert(await page.isVisible('#lin'), 'pending learner cannot reach the topics');

  console.log('A second request, then the same name again');
  await go('#/join');
  await fill(code, 'Faith Chebet', '3691'); await page.waitForSelector('.joined');
  await go('#/join');
  await fill(code, 'faith chebet', '3692');
  assert((await toast()).includes('already waiting'), 'the same name cannot ask twice');

  console.log('Supervisor sees the requests and approves one, declines one');
  await page.evaluate((em) => H.cloud.teacher.signIn(em, 'testpass123'), email);
  await go('#/teacher');
  assert((await page.textContent('main')).includes('2 waiting to join'), 'class list shows “2 waiting to join”');
  await go('#/teacher/c/' + cid); await page.waitForSelector('#reqs');
  const reqs = (await page.textContent('#reqs')).replace(/\s+/g, ' ');
  assert(reqs.includes('Asking to join (2)') && reqs.includes('Brian Otieno') && reqs.includes('Faith Chebet'), 'both requests listed');
  assert(!(await page.textContent('.lcard')).includes('Brian Otieno'), 'pending learners are not in the class list yet');
  await shot('k3-requests');
  await page.click('#reqs li:has-text("Brian Otieno") .ok');
  assert((await toast()).includes('Brian Otieno approved'), 'approve says so');
  await page.waitForSelector('.lcard');
  assert((await page.textContent('.lcard')).includes('Brian Otieno'), 'Brian is now in the class');
  await page.click('#reqs li:has-text("Faith Chebet") .no'); await yes();
  assert((await toast()).includes('declined'), 'decline says so');
  await page.waitForTimeout(400);
  assert(!(await page.$('#reqs')), 'no requests left');

  console.log('Supervisor stops requests');
  assert((await page.textContent('.joinset')).includes('on.'), 'joining is on by default');
  await page.click('#jtog'); await toast(); await page.waitForTimeout(300);
  assert((await page.textContent('.joinset')).includes('off.'), 'joining switched off');
  await shot('k4-joining-off');
  await page.evaluate(() => H.cloud.teacher.signOut());

  console.log('A closed class refuses requests; the approved learner signs in with their own PIN');
  await go('#/join');
  await fill(code, 'Kevin Mwangi', '4826');
  assert((await toast()).includes('not taking requests'), 'closed class refuses');
  await go('#/learners');
  await page.fill('#lin [name=user]', buser); await page.fill('#lin [name=pin]', '2580');
  await page.click('#lin button[type=submit]'); await page.waitForSelector('#pf');
  assert((await page.textContent('main')).includes('Subjects I am doing'), 'approved learner signs in and makes a study plan');
  assert(!(await page.evaluate(() => localStorage.getItem('hatua.joined'))), 'the saved join details are cleared after sign-in');
  await shot('k5-approved-signs-in');

  console.log('On a NEW phone: only username and PIN, then straight to Today');
  await page.click('#pf button[type=submit]'); await page.waitForSelector('.ttcard');
  await go('#/t/g7-fractions/practice'); await page.waitForSelector('.qcard');
  await go('#/learners'); await page.click('#lout'); await yes(); await page.waitForSelector('#lin');
  await page.evaluate(() => Object.keys(localStorage).filter((k) => k !== 'hatua.demo-server.v1' && !/^hatua\.last\./.test(k)).forEach((k) => localStorage.removeItem(k)));
  await go('#/learners');
  assert(!(await page.isVisible('#lin [name=code]')) && (await page.inputValue('#lin [name=user]')) === '', 'a fresh phone asks only for username and PIN');

  assert((await page.textContent('#who')) === 'Sign in', 'signed out: header says Sign in');
  await page.fill('#lin [name=user]', buser); await page.fill('#lin [name=pin]', '2580');
  await page.click('#lin button[type=submit]'); await page.waitForSelector('.ttcard');
  assert((await page.evaluate(() => location.hash)) === '#/plan', 'sign-in opens Today (my plan)');
  const cont = (await page.textContent('.card.continue')).replace(/\s+/g, ' ');
  assert(cont.includes('Pick up where you left off') && cont.includes('Practice') && (await page.getAttribute('.card.continue', 'href')) === '#/t/g7-fractions/practice', 'Today offers “Continue” to the practice I left: ' + cont.slice(0, 90));
  await shot('k6-today-after-signin');
  await page.click('.nav a[href="#/"]'); await page.waitForSelector('.grid.subjects');
  await shot('k7-my-subjects');
  await page.click('.card.subj[data-sj=sci]'); await page.waitForSelector('.card.topic');
  assert((await page.textContent('.crumbs')).includes('My subjects'), 'Science topics page links back to My subjects');
  await shot('k8-science-topics');

  console.log('An older username used in two classes: Hatua asks for the class code once');
  await go('#/learners'); await page.click('#lout'); await yes(); await page.waitForSelector('#lin');
  const code2 = await page.evaluate(async () => {
    const k = 'hatua.demo-server.v1', d = JSON.parse(localStorage.getItem(k));
    const src = d.learners.find((l) => l.status !== 'pending');
    const c2 = { id: 'c2-' + Date.now(), teacher_id: 'x', name: '8 Red', grade: 8, code: 'OLD222', school: 'Old School' };
    d.classes.push(c2);
    for (const cid of [src.class_id, c2.id]) d.learners.push(Object.assign({}, src, { id: 'old-' + cid, class_id: cid, username: 'wanjiku', name: 'Old Wanjiku', status: 'active', fails: 0, locked: 0 }));
    localStorage.setItem(k, JSON.stringify(d));
    return d.classes.find((c) => c.id === src.class_id).code;
  });
  await page.fill('#lin [name=user]', 'wanjiku'); await page.fill('#lin [name=pin]', '2580'); await page.click('#lin button[type=submit]');
  assert((await toast()).includes('Type your class code'), 'duplicate username: asked for the class code');
  assert(await page.isVisible('#lin [name=code]'), 'class code box appears');
  await page.fill('#lin [name=code]', code2); await page.click('#lin button[type=submit]');
  await page.waitForFunction(() => !!localStorage.getItem('hatua.lsess'));
  assert(true, 'with the class code the older learner signs in');

  assert(errors.length === 0, 'no page errors' + (errors.length ? ': ' + errors.join(' | ') : ''));
  await browser.close();
  console.log('JOIN E2E PASSED');
})().catch((e) => { console.error(e.message); process.exit(1); });

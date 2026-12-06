/* Test helper: make a teacher, a class and a learner on the test-mode server, then sign the
   learner in through the real sign-in form and save the default study plan.
   Returns { code, username, pin }. */
module.exports = async function signInLearner(page, BASE, opts = {}) {
  const name = opts.name || 'Test Learner', grade = opts.grade || 7;
  await page.goto('about:blank'); await page.goto(BASE + '#/learners'); await page.waitForTimeout(300);
  const r = await page.evaluate(async ([name, grade]) => {
    const email = 'helper' + Math.random().toString(36).slice(2, 8) + '@example.test';
    await H.cloud.teacher.signUp(email, 'testpass123', 'Helper Teacher', '', 'teacher');
    const c = await H.cloud.rpc('hatua_create_class', { p_name: 'Helper class', p_grade: grade, p_school: 'Test Junior School' }, true);
    const l = await H.cloud.rpc('hatua_add_learner', { p_class: c.id, p_name: name }, true);
    await H.cloud.teacher.signOut();
    return { code: c.code, username: l.username, pin: l.pin };
  }, [name, grade]);
  if (await page.$('#chcls')) await page.click('#chcls');
  await page.fill('#lin [name=code]', r.code); await page.fill('#lin [name=user]', r.username); await page.fill('#lin [name=pin]', r.pin);
  await page.click('#lin button[type=submit]');
  await page.waitForSelector('#pf');
  if (opts.plan !== false) { await page.click('#pf button[type=submit]'); await page.waitForSelector('.ttcard'); }
  return r;
};

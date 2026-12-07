/* All nine subjects, choosing my subjects in the study plan, and lesson → assessment in the timetable (test mode).
   usage: node test/e2e-subjects.js <path to playwright-core> <base url> <screenshot dir> */
const { chromium } = require(process.argv[2]);
const signInLearner = require('./learner.js');
const BASE = process.argv[3], SHOTS = process.argv[4];
const assert = (c, m) => { if (!c) throw new Error('FAILED: ' + m); console.log('  ✓ ' + m); };
(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  // a Monday morning, so today has lesson slots
  await ctx.clock.setFixedTime(new Date('2026-12-07T10:00:00'));
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  const go = async (h) => { await page.goto('about:blank'); await page.goto(BASE + h); await page.waitForTimeout(400); };
  const shot = (n, full) => page.screenshot({ path: `${SHOTS}/${n}.png`, fullPage: !!full });

  console.log('Every subject has topics in both grades');
  await page.goto(BASE + '#/learners'); await page.waitForTimeout(300);
  const counts = await page.evaluate(() => { const c = {}; H.TOPICS.forEach((t) => { const k = t.subject + t.grade; c[k] = (c[k] || 0) + 1; }); return c; });
  for (const s of ['maths', 'sci', 'eng', 'kis', 'sst', 'pts', 'agr', 're', 'cas']) assert(counts[s + 7] >= 4 && counts[s + 8] >= 4, `${s}: G7 ${counts[s + 7]} topics, G8 ${counts[s + 8]} topics`);
  assert(await page.evaluate(() => H.SUBJECTS.find((s) => s.id === 're').short === 'CRE' && !H.TOPICS.some((t) => /IRE|HRE|Islamic|Hindu/.test(t.title))), 'religious education is CRE only');

  console.log('New learner chooses the subjects they are doing');
  await signInLearner(page, BASE, { name: 'Subject Chooser', plan: false });
  assert(await page.isVisible('.subjset'), 'plan form asks "Subjects I am doing"');
  assert((await page.$$('#pf [name=subj]:checked')).length === 9, 'all nine ticked by default');
  await shot('j1-subjects', true);
  await page.check('#pf [name=weak][value="pts"]');
  await page.uncheck('#pf [name=subj][value="pts"]');
  assert(!(await page.isChecked('#pf [name=weak][value="pts"]')) && await page.isDisabled('#pf [name=weak][value="pts"]'), 'unticking a subject clears and locks it as a weak subject');
  await page.uncheck('#pf [name=subj][value="cas"]'); await page.uncheck('#pf [name=subj][value="agr"]');
  await page.check('#pf [name=weak][value="kis"]'); await page.check('#pf [name=weak][value="re"]');
  for (const s of ['maths', 'eng', 'kis', 'sci', 'sst', 're']) assert(await page.isChecked(`#pf [name=subj][value="${s}"]`), s + ' still ticked');
  await page.uncheck('#pf [name=subj][value="sst"]'); await page.uncheck('#pf [name=subj][value="sci"]'); await page.uncheck('#pf [name=subj][value="eng"]'); await page.uncheck('#pf [name=subj][value="maths"]');
  assert((await page.textContent('#pfsum')).includes('at least 3 subjects'), 'fewer than 3 subjects is refused with a message');
  for (const s of ['maths', 'eng', 'sci', 'sst']) await page.check(`#pf [name=subj][value="${s}"]`);
  await page.click('#pf button[type=submit]'); await page.waitForSelector('.ttcard');
  const tt = (await page.textContent('.ttcard')).replace(/\s+/g, ' ');
  assert(!/Pre-Tech|Creative Arts|Agriculture/.test(tt), 'timetable has no Pre-Tech, Creative Arts or Agriculture');
  assert(/CRE/.test(tt) && /Kiswahili/.test(tt) && /English/.test(tt), 'timetable has CRE, Kiswahili and English');
  await shot('j2-timetable', true);

  console.log('Home shows only my subjects');
  await go('#/');
  const tabs = (await page.textContent('main')).replace(/\s+/g, ' ');
  assert(/English/.test(tabs) && /Kiswahili/.test(tabs) && /Christian Religious/.test(tabs) && /Social St/.test(tabs), 'my subjects: English, Kiswahili, CRE, Social Studies');
  assert(!/Pre-Tech|Creative Arts/.test(tabs), 'no tabs for subjects I do not take');
  await shot('j3-home');

  console.log('Today’s lesson slots: 1 · Lesson, then 2 · Assessment');
  await go('#/plan'); await page.waitForTimeout(300);
  const lessonBtns = await page.$$('a.btn:has-text("1 · Lesson")');
  const assessBtns = await page.$$('a.btn:has-text("2 · Assessment")');
  if (lessonBtns.length) {
    assert(lessonBtns.length === assessBtns.length, `each of today’s ${lessonBtns.length} lesson slots has its assessment`);
    const href = await assessBtns[0].getAttribute('href');
    assert(/^#\/t\/[\w-]+\/assess$/.test(href), 'assessment button opens that topic’s assessment: ' + href);
    const tid = href.split('/')[2];
    await go('#/t/' + tid);
    assert(await page.isVisible('a.btn:has-text("Take the assessment")'), 'the lesson ends with “Take the assessment”');
    await shot('j4-lesson-end', true);
    // follow the button's link (clicking 0.4 s after load is flaky under the frozen test clock; overlap is checked for every topic separately)
    assert((await page.getAttribute('a.btn:has-text("Take the assessment")', 'href')) === '#/t/' + tid + '/assess', '“Take the assessment” links to this topic’s assessment');
    await go('#/t/' + tid + '/assess'); await page.waitForSelector('#go'); await page.click('#go');
    const seen = [];
    for (let q = 0; q < 15; q++) {
      await page.waitForSelector('.qcard textarea.work');
      seen.push((await page.textContent('.qcard .qtext')) || '');
      await page.fill('.qcard textarea.work', 'I chose this because of what the lesson says.\n= 1');
      if (await page.$('.qcard input[type=radio]')) await page.check('.qcard input[type=radio] >> nth=0');
      else for (const inp of await page.$$('.qcard input.ans')) await inp.fill('1');
      if (q < 14) await page.click('#next'); else await page.click('#submit');
    }
    await page.waitForSelector('.scorecard');
    assert(new Set(seen).size === 15, 'fifteen different questions in the assessment');
    await go('#/plan'); await page.waitForTimeout(300);
    const done = await page.$(`a.btn[href="#/t/${tid}/assess"]`);
    assert(done && (await done.textContent()).includes('✓'), 'the slot shows the assessment done ✓');
    await shot('j5-slot-done', true);
  } else throw new Error('FAILED: no lesson slots on a Monday');

  console.log('A topic from each new subject opens, practises and has an assessment');
  for (const id of ['g7eng-verbs', 'g7kis-ngeli', 'g7sst-maps', 'g7pts-measure', 'g7agr-crops', 'g7cre-moses', 'g7cas-music']) {
    await go('#/t/' + id);
    assert(await page.isVisible('article.lesson'), id + ' lesson shows');
    await go('#/t/' + id + '/practice'); await page.waitForSelector('.qcard, .qtext');
    assert(await page.isVisible('.qtext'), id + ' practice question shows');
  }
  await shot('j6-practice');

  console.log('An old plan without subjects asks the learner to choose once');
  await page.evaluate(async () => H.cloud.rpc('hatua_save_plan', { p_token: JSON.parse(localStorage.getItem('hatua.lsess')).token, p_plan: { am: [510, 720], pm: [870, 1020], weak: [] } }));
  await page.evaluate(() => { const k = Object.keys(localStorage).find((x) => x === 'hatua.v1'); if (k) { const D = JSON.parse(localStorage.getItem(k)); Object.values(D.srv || {}).forEach((s) => { if (s.plan) delete s.plan.subjects; }); localStorage.setItem(k, JSON.stringify(D)); } });
  await go('#/'); await page.waitForTimeout(600);
  assert(await page.isVisible('.subjset'), 'learner is asked to choose their subjects');

  assert(errors.length === 0, 'no page errors' + (errors.length ? ': ' + errors.join(' | ') : ''));
  await browser.close();
  console.log('SUBJECTS E2E PASSED');
})().catch((e) => { console.error(e.message); process.exit(1); });

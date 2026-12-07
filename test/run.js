/* Hatua self-test: every generator, many seeds. Model working must pass the
   working checker; the stated answer must pass the answer checker. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
for (const f of ['js/core.js', 'js/gen.js', 'js/topics-g7.js', 'js/topics-g8.js', 'js/topics-sci7.js', 'js/topics-sci8.js', 'js/topics-sst.js', 'js/topics-pts.js', 'js/topics-agr.js', 'js/topics-cre.js', 'js/topics-cas.js', 'js/topics-eng.js', 'js/topics-kis.js', 'js/topics-more-sst.js', 'js/topics-more-pts.js', 'js/topics-more-cre.js', 'js/topics-more-lang.js', 'js/topics-more-sci.js', 'js/topics-hard-sst.js', 'js/topics-hard-pts.js', 'js/topics-hard-cre.js', 'js/topics-hard-lang.js', 'js/topics-hard-sci.js', 'js/challenge.js']) {
  if (fs.existsSync(path.join(root, f))) vm.runInThisContext(fs.readFileSync(path.join(root, f), 'utf8'), { filename: f });
}
const H = globalThis.H;
const N = Number(process.argv[2] || 300);
let fails = 0, total = 0, warns = 0, negTotal = 0, corruptTotal = 0, corruptCaught = 0;
const bad = (topic, gen, seed, msg, extra) => { fails++; if (fails <= 40) console.log(`✗ ${topic}/${gen} seed=${seed}: ${msg}`, extra ? '\n   ' + JSON.stringify(extra).slice(0, 600) : ''); };
const plain = (s) => String(s).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ');
function answerInput(q) {
  const a = q.ans;
  const t = plain(q.answerText);
  switch (a.type) {
    case 'num': return t.replace(/^KES\s*/, '').replace(/\s*(g\/cm³|N\/m²|km²|cm²|m²|cm³|m³|km\/h|m\/s|V|litres|packets|minutes|min|cm|mm|km|ha|m|h|s|K|°C|°|%|N|J)$/, '').replace(/^[a-zA-Z]+\s*≈\s*/, '').replace(/^x = /, '');
    case 'mcq': return String(a.correct);
    case 'time': return t.split(' (')[0];
    case 'pair': return a.values.map((v) => H.show(v));
    default: return t;
  }
}
for (const topic of H.TOPICS) {
  for (const gen of topic.gens) {
    const counts = {};
    for (let seed = 1; seed <= N; seed++) {
      total++;
      let q;
      try { q = gen(H.rng(seed * 7919 + gen.name.length)); } catch (e) { bad(topic.id, gen.name, seed, 'threw ' + e.stack.split('\n').slice(0, 2).join(' ')); continue; }
      const all = [q.q, q.answerText].concat(q.steps || []).join(' | ');
      if (/NaN|undefined|Infinity|\[object/.test(all)) { bad(topic.id, gen.name, seed, 'bad text', all); continue; }
      if (!q.steps || !q.steps.length) { bad(topic.id, gen.name, seed, 'no steps'); continue; }
      if (q.ans.type === 'mcq') {
        const o = q.ans.options;
        if (o.length < 2 || new Set(o).size !== o.length || q.ans.correct < 0 || q.ans.correct >= o.length) { bad(topic.id, gen.name, seed, 'mcq options', o); continue; }
      }
      const ctx = q.ctx || { kind: 'arith' };
      const chk = H.checkWorking(q.steps.join('\n'), ctx);
      const b = chk.filter((c) => c.status === 'bad');
      if (b.length) { bad(topic.id, gen.name, seed, 'model working flagged', b.map((x) => [x.line, x.msg])); continue; }
      warns += chk.filter((c) => c.status === 'warn').length;
      chk.forEach((c) => (counts[c.status] = (counts[c.status] || 0) + 1));
      const inp = answerInput(q);
      const res = H.checkAnswer(q.ans, inp);
      if (q.ans.type !== 'task' && res.ok !== true) { bad(topic.id, gen.name, seed, 'answer text fails own checker', { inp, msg: res.msg, spec: q.ans.type, value: String(q.ans.value) }); continue; }
    }
    // negative tests: a wrong answer must be rejected, corrupted working must be flagged
    for (let seed = 1; seed <= Math.min(N, 100); seed++) {
      const q = gen(H.rng(seed * 104729 + 3));
      const a = q.ans;
      let wrong = null;
      if (a.type === 'num') wrong = a.tol != null ? H.show(H.toN(a.value) + a.tol * 3 + 1) : H.show(H.toN(a.value) + 1);
      if (a.type === 'mcq') wrong = String((a.correct + 1) % a.options.length);
      if (a.type === 'expr') wrong = a.value + '+1';
      if (a.type === 'pair') wrong = a.values.map((v) => H.show(H.toN(v) + 1));
      if (a.type === 'time') wrong = '23:59';
      if (a.type === 'ratio') wrong = a.parts.map((x, i) => (i === 0 ? x + 1 : x)).join(':');
      if (a.type === 'stdform') wrong = '9.99 x 10^9';
      if (a.type === 'primefac') wrong = '2 x 3 x 5 x 7 x 11 x 13';
      if (wrong !== null) { negTotal++; const res = H.checkAnswer(a, wrong); if (res.ok) { fails++; console.log(`✗ ${topic.id}/${gen.name}: wrong answer accepted`, wrong); } }
      // corrupt the last number on the last line that has "= <number>"
      const steps = q.steps.slice();
      for (let k = steps.length - 1; k >= 0; k--) {
        const m = /^(.*=\s*-?)(\d+)(\s*[a-zA-Z°%²³]*\s*)$/.exec(steps[k]);
        if (m && !/≈/.test(steps[k])) { steps[k] = m[1] + (Number(m[2]) + 7) + m[3]; corruptTotal++;
          const chk = H.checkWorking(steps.join('\n'), q.ctx || { kind: 'arith' });
          if (chk[k].status === 'bad') corruptCaught++; else if (process.argv.includes('-c')) console.log('  missed:', topic.id, gen.name, steps[k], chk[k].status);
          break; }
      }
    }
    if (process.argv.includes('-v')) console.log(topic.id.padEnd(18), gen.name.padEnd(18), JSON.stringify(counts));
  }
}
console.log(`wrong answers tried: ${negTotal}; corrupted working lines: ${corruptTotal}, caught: ${corruptCaught}`);
console.log(`${H.TOPICS.length} topics, ${H.TOPICS.reduce((a, t) => a + t.gens.length, 0)} generators, ${total} questions checked, ${fails} failures, ${warns} rounding warnings`);
process.exit(fails ? 1 : 0);

/* No topic assessment repeats a question, and every topic has enough different questions for one.
   usage: node test/assess-pick-test.js [assessments per topic] */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
for (const f of fs.readFileSync(path.join(root, 'index.html'), 'utf8').match(/js\/[\w-]+\.js/g).filter((x) => !/app|cloud|clip|sketch|config|plan/.test(x))) {
  vm.runInThisContext(fs.readFileSync(path.join(root, f), 'utf8'), { filename: f });
}
const H = globalThis.H, N = Number(process.argv[2] || 200), QPER = 15;
const newSeed = () => ((Math.random() * 2 ** 32) >>> 0) || 1;
let bad = 0;
for (const t of H.TOPICS) {
  for (let i = 0; i < N; i++) {
    const qs = H.pickAssessment(t, newSeed, QPER).map((x) => t.gens[x.genIndex](H.rng(x.seed)).q);
    if (qs.length !== QPER || new Set(qs).size !== QPER) { bad++; console.log('✗ repeat in ' + t.id); break; }
    const nh = H.pickAssessment(t, newSeed, QPER).filter((x) => t.gens[x.genIndex].hard).length;
    if (nh < 4) { bad++; console.log('✗ only ' + nh + ' hard questions in ' + t.id); break; }
  }
}
if (bad) { console.log(bad + ' topics repeat a question'); process.exit(1); }
console.log(`ASSESSMENT PICK TEST PASSED: ${H.TOPICS.length} topics × ${N} assessments, no repeated question, at least 4 hard questions each`);

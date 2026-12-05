/* Grade 7 Mathematics — topics follow the KICD Junior School Grade 7 curriculum design (2024). */
(function (G) {
  'use strict';
  const H = G.H;
  const { F, gcd, lcm, commas, fmtNum, isPrime, primeFactors, words } = H;
  const { f, M, ksh, MINUS, neg, sgn, mcq, ex, numberLine, barChart } = H.G;
  const add = (t) => H.addTopic(Object.assign({ grade: 7 }, t));

  const PLACES = ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands', 'hundred thousands', 'millions', 'ten millions', 'hundred millions'];
  const pow10 = (k) => Math.pow(10, k);
  const factorStr = (n, sep = ' × ') => { const c = {}; for (const p of primeFactors(n)) c[p] = (c[p] || 0) + 1; return Object.keys(c).map((p) => (c[p] > 1 ? p + '^' + c[p] : p)).join(sep); };
  const factorPretty = (n) => factorStr(n).replace(/\^(\d+)/g, (m, e) => e.split('').map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join(''));

  /* ============ 1.1 WHOLE NUMBERS ============ */
  add({
    id: 'g7-whole', strand: 'Numbers', sub: '1.1', title: 'Whole Numbers',
    lesson: `
<p>A <b>whole number</b> is any of 0, 1, 2, 3, … Each digit in a number has a <b>place value</b> that depends on its position.</p>
<table class="pv"><tr><th>Hundred millions</th><th>Ten millions</th><th>Millions</th><th>Hundred thousands</th><th>Ten thousands</th><th>Thousands</th><th>Hundreds</th><th>Tens</th><th>Ones</th></tr>
<tr><td>3</td><td>4</td><td>5</td><td>2</td><td>0</td><td>7</td><td>1</td><td>8</td><td>6</td></tr></table>
<p>In 345,207,186 the digit 7 is in the <b>thousands</b> place, so its <b>total value</b> is 7 × 1,000 = 7,000.</p>
<h4>Reading and writing numbers</h4>
<p>Split the number into groups of three from the right: 345 | 207 | 186 → “three hundred and forty-five million, two hundred and seven thousand, one hundred and eighty-six”.</p>
<h4>Rounding off</h4>
<p>To round to a place, look at the digit just to its right: <b>5 or more → round up</b>, <b>4 or less → round down</b>. 48,362 to the nearest thousand is 48,000 (the next digit, 3, is less than 5).</p>
<h4>Order of operations (BODMAS)</h4>
<p><b>B</b>rackets, <b>O</b>f, <b>D</b>ivision and <b>M</b>ultiplication (left to right), then <b>A</b>ddition and <b>S</b>ubtraction (left to right).</p>
<div class="ex"><b>Example:</b> 36 + 24 ÷ 6 × 2 − 5
<pre>= 36 + 4 × 2 − 5
= 36 + 8 − 5
= 39</pre></div>
<h4>Number sequences</h4>
<p>Find the rule. In 7, 12, 17, 22, … each term is 5 more than the one before, so the next term is 22 + 5 = 27.</p>
<h4>Classifying numbers</h4>
<p><b>Even</b> numbers divide exactly by 2; <b>odd</b> numbers do not. A <b>prime</b> number has exactly two factors, 1 and itself (2, 3, 5, 7, 11, 13, …). 1 is not prime.</p>`,
    gens: [
      function placeValue(r) {
        const k = r.int(2, 8);
        const len = r.int(k + 1, 9);
        const d = r.int(1, 9);
        const digits = [];
        for (let i = 0; i < len; i++) {
          if (i === k) { digits.push(d); continue; }
          let x; do x = r.int(i === len - 1 ? 1 : 0, 9); while (x === d);
          digits.push(x);
        }
        const N = digits.reduce((s, x, i) => s + x * pow10(i), 0);
        const total = d * pow10(k);
        if (r.next() < 0.5) {
          const wrong = r.sample(PLACES.filter((p, i) => i !== k && i < len), 3);
          return { q: `What is the place value of the digit <b>${d}</b> in <b>${commas(N)}</b>?`, ans: mcq(r, PLACES[k], wrong), answerText: PLACES[k],
            steps: [`Count the places from the right: ones, tens, hundreds, …`, `The digit ${d} is in the ${PLACES[k]} place.`] };
        }
        return { q: `What is the total value of the digit <b>${d}</b> in <b>${commas(N)}</b>?`, ans: { type: 'num', value: f(total) }, answerText: commas(total),
          steps: [`The digit ${d} is in the ${PLACES[k]} place.`, `Total value = ${d} × ${commas(pow10(k))} = ${commas(total)}`] };
      },
      function rounding(r) {
        const k = r.int(1, 5);
        const N = r.int(pow10(k + 1), pow10(k + 2) * 9);
        const R = Math.round(N / pow10(k)) * pow10(k); // N positive, .5 rounds up
        const next = Math.floor(N / pow10(k - 1)) % 10;
        const name = ['', 'ten', 'hundred', 'thousand', 'ten thousand', 'hundred thousand'][k];
        return { q: `Round off <b>${commas(N)}</b> to the nearest ${name}.`, ans: { type: 'num', value: f(R) }, answerText: commas(R),
          steps: [`The digit to the right of the ${PLACES[k]} place is ${next}.`, next >= 5 ? `${next} is 5 or more, so round up.` : `${next} is less than 5, so round down.`, `${commas(N)} rounded to the nearest ${name} is ${commas(R)}`] };
      },
      function readWrite(r) {
        const N = r.int(1000000, 999999999);
        const s = String(N).split('');
        const i = r.int(0, s.length - 2);
        const sw = s.slice(); [sw[i], sw[i + 1]] = [sw[i + 1], sw[i]];
        const wrongs = [Number(sw.join('')), Math.floor(N / 10), N + pow10(r.int(3, 6))].filter((x) => x !== N && x > 0);
        if (r.next() < 0.5) {
          return { q: `Which is the correct way to write <b>${commas(N)}</b> in words?`, ans: mcq(r, words(N), wrongs.map(words)), answerText: words(N),
            steps: [`Split into groups of three from the right: ${commas(N).replace(/,/g, ' | ')}`, `Read each group with its name: ${words(N)}`] };
        }
        return { q: `Write in figures: <i>${words(N)}</i>`, ans: { type: 'num', value: f(N) }, answerText: commas(N),
          steps: [`Write each group of three digits: ${commas(N).replace(/,/g, ' | ')}`, `The number is ${commas(N)}`] };
      },
      function bodmas(r) {
        const t = r.int(0, 2);
        if (t === 0) {
          const b = r.int(2, 12), c = r.int(2, 9), a = r.int(10, 99), d = r.int(1, 40);
          const v = a + b * c - d;
          return { q: `Work out: ${a} + ${b} × ${c} − ${d}`, ans: { type: 'num', value: f(v) }, answerText: String(v),
            steps: [`Multiply first: ${b} × ${c} = ${b * c}`, `${a} + ${b * c} − ${d} = ${a + b * c} − ${d} = ${v}`] };
        }
        if (t === 1) {
          const a = r.int(5, 40), b = r.int(5, 40), c = r.int(2, 9);
          let d; const prod = (a + b) * c;
          const divs = [2, 3, 4, 5, 6, 8, 9, 10, 12].filter((x) => prod % x === 0);
          d = r.pick(divs.length ? divs : [1]);
          const v = prod / d;
          return { q: `Work out: (${a} + ${b}) × ${c} ÷ ${d}`, ans: { type: 'num', value: f(v) }, answerText: String(v),
            steps: [`Brackets first: ${a} + ${b} = ${a + b}`, `Then from left to right: ${a + b} × ${c} = ${prod}`, `${prod} ÷ ${d} = ${v}`] };
        }
        const d = r.int(2, 9), q = r.int(3, 20), c = d * q, a = r.int(3, 15), b = r.int(3, 15);
        const v = a * b - c / d;
        return { q: `Work out: ${a} × ${b} − ${c} ÷ ${d}`, ans: { type: 'num', value: f(v) }, answerText: String(v),
          steps: [`${a} × ${b} = ${a * b}`, `${c} ÷ ${d} = ${q}`, `${a * b} − ${q} = ${v}`] };
      },
      function sequence(r) {
        if (r.next() < 0.7) {
          const a = r.int(1, 60), d = r.pick([2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 15, 25]) * (r.next() < 0.25 ? -1 : 1);
          const start = d < 0 ? a + 6 * Math.abs(d) : a;
          const seq = [0, 1, 2, 3].map((i) => start + i * d);
          const nxt = start + 4 * d;
          return { q: `What is the next number in the sequence: ${seq.join(', ')}, … ?`, ans: { type: 'num', value: f(nxt) }, answerText: String(nxt),
            steps: [`Difference between terms: ${seq[1]} − ${seq[0]} = ${d < 0 ? MINUS + Math.abs(d) : d}`, `Next term = ${seq[3]} ${d < 0 ? MINUS : '+'} ${Math.abs(d)} = ${nxt}`] };
        }
        const m = r.pick([2, 3]), a = r.int(1, 5);
        const seq = [0, 1, 2, 3].map((i) => a * Math.pow(m, i));
        const nxt = a * Math.pow(m, 4);
        return { q: `What is the next number in the sequence: ${seq.join(', ')}, … ?`, ans: { type: 'num', value: f(nxt) }, answerText: String(nxt),
          steps: [`Each term is multiplied by ${m}: ${seq[1]} ÷ ${seq[0]} = ${m}`, `Next term = ${seq[3]} × ${m} = ${nxt}`] };
      },
      function classify(r) {
        let p; do p = r.int(11, 97); while (!isPrime(p));
        const comps = [];
        while (comps.length < 3) { const c = r.int(2, 49) * 2 + 1; if (!isPrime(c) && c > 9 && !comps.includes(c)) comps.push(c); }
        const c0 = comps[0], pf = primeFactors(c0);
        return { q: `Which of these numbers is a <b>prime</b> number?`, ans: mcq(r, String(p), comps.map(String)), answerText: String(p),
          steps: [`A prime number has exactly two factors: 1 and itself.`, `${p} can only be divided exactly by 1 and ${p}, so it is prime.`, `The others have more factors, e.g. ${c0} = ${pf[0]} × ${c0 / pf[0]}`] };
      },
    ],
  });

  /* ============ 1.2 FACTORS ============ */
  const DIV_RULES = {
    2: 'the last digit is even (0, 2, 4, 6 or 8)', 3: 'the sum of its digits is divisible by 3', 4: 'the number formed by the last two digits is divisible by 4',
    5: 'the last digit is 0 or 5', 6: 'it is divisible by both 2 and 3', 8: 'the number formed by the last three digits is divisible by 8',
    9: 'the sum of its digits is divisible by 9', 10: 'the last digit is 0', 11: 'the difference between the sums of alternate digits is 0 or divisible by 11',
  };
  add({
    id: 'g7-factors', strand: 'Numbers', sub: '1.2', title: 'Factors',
    lesson: `
<p>A <b>factor</b> of a number divides it exactly. The factors of 12 are 1, 2, 3, 4, 6 and 12.</p>
<h4>Divisibility tests</h4>
<ul>${Object.entries(DIV_RULES).map(([k, v]) => `<li>Divisible by <b>${k}</b> if ${v}.</li>`).join('')}</ul>
<h4>Prime factors</h4>
<p>Keep dividing by the smallest prime that works until you reach 1:</p>
<div class="ex"><pre>360 ÷ 2 = 180
180 ÷ 2 = 90
90 ÷ 2 = 45
45 ÷ 3 = 15
15 ÷ 3 = 5
5 ÷ 5 = 1
360 = 2^3 × 3^2 × 5</pre></div>
<h4>GCD (Greatest Common Divisor)</h4>
<p>Write each number as prime factors and multiply the primes they <b>share</b>, using the <b>lowest</b> power of each.<br>24 = 2³ × 3, 36 = 2² × 3² → GCD = 2² × 3 = 12.</p>
<h4>LCM (Least Common Multiple)</h4>
<p>Multiply <b>every</b> prime that appears, using the <b>highest</b> power of each.<br>LCM of 24 and 36 = 2³ × 3² = 72.</p>
<p class="tip">Use the GCD for “largest equal pieces / groups” problems and the LCM for “when will they happen together again” problems.</p>`,
    gens: [
      function divisibility(r) {
        const k = r.pick([2, 3, 4, 5, 6, 8, 9, 10, 11]);
        const yes = k * r.int(Math.ceil(100 / k), Math.floor(9999 / k));
        const nos = [];
        while (nos.length < 3) { const n = r.int(100, 9999); if (n % k !== 0 && !nos.includes(n)) nos.push(n); }
        const steps = [`Test: a number is divisible by ${k} if ${DIV_RULES[k]}.`];
        if (k === 3 || k === 9) steps.push(`Digit sum of ${yes}: ${String(yes).split('').join(' + ')} = ${String(yes).split('').reduce((a, b) => a + Number(b), 0)}`);
        steps.push(`Check: ${yes} ÷ ${k} = ${yes / k}`);
        return { q: `Which of these numbers is divisible by <b>${k}</b>?`, ans: mcq(r, String(yes), nos.map(String)), answerText: String(yes), steps };
      },
      function primeFactorise(r) {
        let n; do { n = 1; const k = r.int(3, 5); for (let i = 0; i < k; i++) n *= r.pick([2, 2, 3, 3, 5, 7, 11]); } while (n > 3000 || n < 24);
        const steps = []; let m = n;
        for (const p of primeFactors(n)) { steps.push(`${m} ÷ ${p} = ${m / p}`); m /= p; }
        steps.push(`${n} = ${factorStr(n)}`);
        return { q: `Express <b>${n}</b> as a product of its prime factors.`, ans: { type: 'primefac', n }, answerText: factorPretty(n), steps,
          inputHint: 'e.g. 2^3 × 3 × 5' };
      },
      function gcdLcm(r) {
        let a, b, g;
        do { g = r.pick([2, 3, 4, 5, 6, 8, 9, 10, 12, 14, 15]); const x = r.int(2, 9); let y; do y = r.int(2, 9); while (y === x || gcd(x, y) !== 1); a = g * x; b = g * y; } while (a > 150 || b > 150);
        const wantG = r.next() < 0.5;
        const v = wantG ? gcd(a, b) : lcm(a, b);
        const name = wantG ? 'GCD' : 'LCM';
        const steps = [`${a} = ${factorStr(a)}`, `${b} = ${factorStr(b)}`];
        const fa = {}, fb = {};
        primeFactors(a).forEach((p) => (fa[p] = (fa[p] || 0) + 1)); primeFactors(b).forEach((p) => (fb[p] = (fb[p] || 0) + 1));
        const ps = [...new Set(Object.keys(fa).concat(Object.keys(fb)))].sort((x, y) => x - y);
        const used = ps.map((p) => [p, wantG ? Math.min(fa[p] || 0, fb[p] || 0) : Math.max(fa[p] || 0, fb[p] || 0)]).filter((x) => x[1] > 0);
        steps.push(`${name} = ${used.map(([p, e]) => (e > 1 ? p + '^' + e : p)).join(' × ')} = ${v}`);
        return { q: `Find the <b>${name === 'GCD' ? 'Greatest Common Divisor (GCD)' : 'Least Common Multiple (LCM)'}</b> of ${a} and ${b}.`, ans: { type: 'num', value: f(v) }, answerText: String(v), steps };
      },
      function wordProblem(r) {
        if (r.next() < 0.5) {
          const g = r.pick([6, 7, 8, 9, 12, 14, 15, 18, 21]); let x, y; do { x = r.int(2, 9); y = r.int(2, 9); } while (x === y || gcd(x, y) !== 1);
          const a = g * x, b = g * y;
          return { q: `Two ropes are ${a} m and ${b} m long. They are cut into pieces of equal length with nothing left over. What is the <b>longest</b> possible length of each piece (in metres)?`,
            ans: { type: 'num', value: f(g) }, answerText: g + ' m', unit: 'm',
            steps: [`The length must divide both ${a} and ${b}, and be as large as possible → GCD.`, `${a} = ${factorStr(a)}`, `${b} = ${factorStr(b)}`, `GCD = ${g}`, `Each piece is ${g} m long.`] };
        }
        let a, b; do { a = r.pick([6, 8, 9, 10, 12, 15, 18, 20]); b = r.pick([6, 8, 9, 10, 12, 15, 18, 20, 24]); } while (a === b || a % b === 0 || b % a === 0);
        const L = lcm(a, b);
        return { q: `Two school bells ring every ${a} minutes and every ${b} minutes. They ring together at 8:00 a.m. After how many minutes will they next ring together?`,
          ans: { type: 'num', value: f(L) }, answerText: L + ' minutes', unit: 'min',
          steps: [`They ring together after a common multiple of ${a} and ${b} minutes; the first time is the LCM.`, `${a} = ${factorStr(a)}`, `${b} = ${factorStr(b)}`, `LCM = ${L}`, `They ring together again after ${L} minutes.`] };
      },
    ],
  });

  /* ============ 1.3 FRACTIONS ============ */
  const randFrac = (r, maxD = 12) => { const d = r.int(2, maxD); const n = r.int(1, d - 1); return f(n, d); };
  add({
    id: 'g7-fractions', strand: 'Numbers', sub: '1.3', title: 'Fractions',
    lesson: `
<p>A fraction a/b means a parts out of b equal parts. Always give answers in their <b>simplest form</b> (divide top and bottom by their GCD).</p>
<h4>Comparing fractions</h4><p>Change them to the same denominator (use the LCM of the denominators), then compare the numerators. 2/3 = 8/12 and 3/4 = 9/12, so 3/4 is larger.</p>
<h4>Adding and subtracting</h4>
<div class="ex"><b>Example:</b> 3/4 + 1/6<pre>LCM of 4 and 6 is 12
3/4 + 1/6 = 9/12 + 2/12 = 11/12</pre></div>
<p>With mixed numbers you can change them to improper fractions first: 2 1/2 = 5/2.</p>
<h4>Multiplying</h4><p>Multiply the numerators and multiply the denominators, then simplify: 2/3 × 9/10 = 18/30 = 3/5.</p>
<h4>Reciprocals and dividing</h4><p>The <b>reciprocal</b> of a/b is b/a (their product is 1). To divide, multiply by the reciprocal of the divisor:</p>
<div class="ex"><pre>3/4 ÷ 2/5 = 3/4 × 5/2 = 15/8 = 1 7/8</pre></div>`,
    gens: [
      function compare(r) {
        const fs = [];
        while (fs.length < 4) { const x = randFrac(r, 10); if (!fs.some((y) => y.eq(x))) fs.push(x); }
        const big = r.next() < 0.5;
        const sorted = fs.slice().sort((a, b) => a.cmp(b));
        const want = big ? sorted[3] : sorted[0];
        const L = fs.reduce((a, x) => lcm(a, x.d), 1);
        return { q: `Which fraction is the <b>${big ? 'largest' : 'smallest'}</b>? &nbsp; ${fs.map(String).join(', &nbsp;')}`,
          ans: mcq(r, String(want), fs.filter((x) => x !== want).map(String)), answerText: String(want),
          steps: [`LCM of the denominators ${fs.map((x) => x.d).join(', ')} is ${L}.`].concat(fs.map((x) => `${x} = ${x.n * (L / x.d)}/${L}`)).concat([`The ${big ? 'largest' : 'smallest'} numerator is ${want.n * (L / want.d)}, so the answer is ${want}.`]) };
      },
      function addSub(r) {
        const mixed = r.next() < 0.35;
        let a, b; do { a = randFrac(r); b = randFrac(r); } while (a.d === b.d);
        if (mixed) { a = a.add(r.int(1, 4)); b = b.add(r.int(1, 3)); }
        let op = r.next() < 0.5 ? '+' : '−';
        if (op === '−' && a.cmp(b) <= 0) [a, b] = [b, a];
        const v = op === '+' ? a.add(b) : a.sub(b);
        const L = lcm(a.d, b.d);
        const steps = [`LCM of ${a.d} and ${b.d} is ${L}.`];
        if (mixed) steps.push(`${a.mixed()} ${op} ${b.mixed()} = ${a} ${op} ${b}`);
        steps.push(`${a} ${op} ${b} = ${a.n * (L / a.d)}/${L} ${op} ${b.n * (L / b.d)}/${L} = ${op === '+' ? a.n * (L / a.d) + b.n * (L / b.d) : a.n * (L / a.d) - b.n * (L / b.d)}/${L}`);
        steps.push(`= ${v.mixed()}`);
        return { q: `Work out and give your answer in its simplest form: &nbsp; ${a.mixed()} ${op} ${b.mixed()}`, ans: { type: 'num', value: v, simplest: true }, answerText: v.mixed(), steps };
      },
      function multiply(r) {
        const t = r.int(0, 2);
        let a, b, sa, sb;
        if (t === 0) { a = randFrac(r); b = f(r.int(2, 15)); }
        else if (t === 1) { a = randFrac(r); b = randFrac(r); }
        else { a = randFrac(r, 6).add(r.int(1, 3)); b = randFrac(r, 8); }
        sa = a.mixed(); sb = b.mixed();
        const v = a.mul(b);
        const steps = [];
        if (t === 2) steps.push(`${sa} × ${sb} = ${a} × ${b}`);
        steps.push(`${a} × ${b} = ${a.n * b.n}/${a.d * b.d}`);
        steps.push(`= ${v.mixed()}`);
        return { q: `Work out and simplify: &nbsp; ${sa} × ${sb}`, ans: { type: 'num', value: v, simplest: true }, answerText: v.mixed(), steps };
      },
      function reciprocal(r) {
        const a = r.next() < 0.6 ? randFrac(r) : randFrac(r, 6).add(r.int(1, 4));
        const v = f(a.d, a.n);
        return { q: `What is the <b>reciprocal</b> of ${a.mixed()}?`, ans: { type: 'num', value: v, simplest: true }, answerText: v.mixed(),
          steps: (a.isInt() || a.n > a.d ? [`${a.mixed()} = ${a}`] : []).concat([`Turn the fraction upside down: the reciprocal of ${a} is ${a.d}/${a.n}`, `Check: ${a} × ${a.d}/${a.n} = 1`]) };
      },
      function divide(r) {
        const t = r.int(0, 2);
        let a, b;
        if (t === 0) { a = randFrac(r); b = f(r.int(2, 9)); }
        else if (t === 1) { a = f(r.int(2, 12)); b = randFrac(r); }
        else { a = randFrac(r); b = randFrac(r); }
        const v = a.div(b);
        const rb = f(b.d, b.n);
        return { q: `Work out and simplify: &nbsp; ${a.mixed()} ÷ ${b.mixed()}`, ans: { type: 'num', value: v, simplest: true }, answerText: v.mixed(),
          steps: [`Multiply by the reciprocal of ${b.mixed()}, which is ${rb}.`, `${a} ÷ ${b} = ${a} × ${rb} = ${a.n * rb.n}/${a.d * rb.d}`, `= ${v.mixed()}`] };
      },
      function wordProblem(r) {
        if (r.next() < 0.5) {
          const kg = r.int(3, 12), p = r.pick([f(1, 4), f(1, 2), f(3, 4), f(1, 8)]);
          const v = f(kg).div(p);
          return { q: `A trader packs ${kg} kg of sugar into packets of ${p} kg each. How many packets does she get?`, ans: { type: 'num', value: v }, answerText: M(v) + ' packets', unit: 'packets',
            steps: [`Number of packets = ${kg} ÷ ${p}`, `${kg} ÷ ${p} = ${kg} × ${p.d}/${p.n} = ${M(v)}`] };
        }
        const a = r.pick([f(3, 4), f(2, 3), f(4, 5), f(5, 6), f(3, 5)]), b = r.pick([f(1, 2), f(2, 3), f(3, 4), f(1, 3), f(2, 5)]);
        const v = a.mul(b);
        return { q: `Mr. Kamau planted crops on ${a} of his farm. He planted maize on ${b} of that part. What fraction of the whole farm has maize?`,
          ans: { type: 'num', value: v, simplest: true }, answerText: M(v),
          steps: [`“${b} of ${a}” means ${b} × ${a}.`, `${b} × ${a} = ${b.n * a.n}/${b.d * a.d} = ${M(v)}`] };
      },
    ],
  });

  /* ============ 1.4 DECIMALS ============ */
  const DPLACES = { '-1': 'tenths', '-2': 'hundredths', '-3': 'thousandths', 0: 'ones', 1: 'tens', 2: 'hundreds' };
  const dec = (n, dp) => F.fromDecimal((n / pow10(dp)).toFixed(dp));
  add({
    id: 'g7-decimals', strand: 'Numbers', sub: '1.4', title: 'Decimals',
    lesson: `
<p>Places to the right of the decimal point are <b>tenths</b>, <b>hundredths</b>, <b>thousandths</b>, …</p>
<table class="pv"><tr><th>Tens</th><th>Ones</th><th>.</th><th>Tenths</th><th>Hundredths</th><th>Thousandths</th></tr><tr><td>4</td><td>7</td><td>.</td><td>2</td><td>5</td><td>8</td></tr></table>
<p>In 47.258 the 5 is in the hundredths place; its total value is 5 × 0.01 = 0.05.</p>
<h4>Multiplying decimals</h4><p>Multiply as whole numbers, then count the total decimal places in the question and put that many in the answer.</p>
<div class="ex"><b>Example:</b> 2.4 × 0.35<pre>24 × 35 = 840
1 + 2 = 3 decimal places
2.4 × 0.35 = 0.840 = 0.84</pre></div>
<h4>Dividing a decimal by a whole number</h4><p>Divide as usual and keep the decimal point in line: 7.56 ÷ 4 = 1.89.</p>`,
    gens: [
      function placeValue(r) {
        const k = r.pick([-3, -2, -1, -1, -2, 0, 1]);
        const ds = {}; const d = r.int(1, 9);
        for (let p = 2; p >= -3; p--) { let x; do x = r.int(p === 1 ? 1 : 0, 9); while (x === d); ds[p] = x; }
        ds[k] = d;
        const txt = `${ds[1]}${ds[0]}.${ds[-1]}${ds[-2]}${ds[-3]}`;
        const tv = F.fromDecimal((d * Math.pow(10, k)).toFixed(Math.max(0, -k)));
        if (r.next() < 0.5) {
          const wrong = r.sample(Object.values(DPLACES).filter((x) => x !== DPLACES[k]), 3);
          return { q: `What is the place value of the digit <b>${d}</b> in <b>${txt}</b>?`, ans: mcq(r, DPLACES[k], wrong), answerText: DPLACES[k],
            steps: [`After the decimal point the places are tenths, hundredths, thousandths.`, `${d} is in the ${DPLACES[k]} place.`] };
        }
        return { q: `What is the total value of the digit <b>${d}</b> in <b>${txt}</b>?`, ans: { type: 'num', value: tv }, answerText: tv.decimal(),
          steps: [`${d} is in the ${DPLACES[k]} place.`, `Total value = ${d} × ${fmtNum(Math.pow(10, k))} = ${tv.decimal()}`] };
      },
      function mulWhole(r) {
        const dp = r.int(1, 2); let n0; do n0 = r.int(11, 999); while (n0 % 10 === 0); const a = dec(n0, dp), b = r.int(2, 12);
        const v = a.mul(b);
        return { q: `Work out: ${a.decimal()} × ${b}`, ans: { type: 'num', value: v }, answerText: v.decimal(),
          steps: [`${Math.round(a * pow10(dp))} × ${b} = ${Math.round(a * pow10(dp)) * b}`, `There ${dp === 1 ? 'is 1 decimal place' : 'are 2 decimal places'} in the question.`, `${a.decimal()} × ${b} = ${v.decimal()}`] };
      },
      function mulDec(r) {
        const p1 = r.int(1, 2), p2 = r.int(1, 2);
        let n1, n2; do { n1 = r.int(2, 99); n2 = r.int(2, 99); } while (n1 % 10 === 0 || n2 % 10 === 0);
        const a = dec(n1, p1), b = dec(n2, p2);
        const v = a.mul(b);
        return { q: `Work out: ${a.decimal()} × ${b.decimal()}`, ans: { type: 'num', value: v }, answerText: v.decimal(),
          steps: [`Ignore the points: ${n1} × ${n2} = ${n1 * n2}`, `Decimal places: ${p1} + ${p2} = ${p1 + p2}`, `${a.decimal()} × ${b.decimal()} = ${v.decimal()}`] };
      },
      function divWhole(r) {
        const b = r.int(2, 9), qn = r.int(11, 999), dp = r.int(1, 2);
        const q = dec(qn, dp), a = q.mul(b);
        return { q: `Work out: ${a.decimal()} ÷ ${b}`, ans: { type: 'num', value: q }, answerText: q.decimal(),
          steps: [`Divide as whole numbers, keeping the decimal point in line.`, `${a.decimal()} ÷ ${b} = ${q.decimal()}`, `Check: ${q.decimal()} × ${b} = ${a.decimal()}`] };
      },
      function money(r) {
        const price = dec(r.int(500, 30000), 2), qty = r.int(2, 9);
        const v = price.mul(qty);
        const item = r.pick(['kilogram of sugar', 'litre of milk', 'metre of cloth', 'kilogram of rice']);
        return { q: `One ${item} costs ${ksh(price.decimal())}. How much do ${qty} ${item.replace(/^(\w+)/, '$1s')} cost (in KES)?`, ans: { type: 'num', value: v }, answerText: ksh(v.decimal()), unit: 'KES',
          steps: [`Cost = ${price.decimal()} × ${qty} = ${v.decimal()}`, `The cost is ${ksh(v.decimal())}`] };
      },
    ],
  });

  /* ============ 1.5 SQUARES AND SQUARE ROOTS ============ */
  add({
    id: 'g7-squares', strand: 'Numbers', sub: '1.5', title: 'Squares and Square Roots',
    lesson: `
<p>The <b>square</b> of a number is the number multiplied by itself: 13² = 13 × 13 = 169.</p>
<p>The <b>square root</b> (√) reverses squaring: √169 = 13 because 13 × 13 = 169.</p>
<h4>Square roots by prime factors</h4>
<div class="ex"><b>Example:</b> √576<pre>576 = 2^6 × 3^2
√576 = 2^3 × 3 = 24</pre>Halve each power, then multiply.</div>
<h4>Fractions</h4><p>(3/4)² = 9/16 and √(49/64) = 7/8 — square or root the top and bottom separately.</p>`,
    gens: [
      function squareWhole(r) {
        const n = r.int(11, 99);
        return { q: `Work out ${n}².`, ans: { type: 'num', value: f(n * n) }, answerText: commas(n * n),
          steps: [`${n}² = ${n} × ${n} = ${n * n}`] };
      },
      function rootFactor(r) {
        let k; do k = r.int(12, 60); while (primeFactors(k).some((p) => p > 7));
        const n = k * k;
        const half = factorStr(k);
        return { q: `Use prime factors to find √${commas(n)}.`, ans: { type: 'num', value: f(k) }, answerText: String(k),
          steps: [`${n} = ${factorStr(n)}`, `Halve each power: √${n} = ${half} = ${k}`] };
      },
      function fracSquareRoot(r) {
        let a, b; do { a = r.int(1, 12); b = r.int(2, 15); } while (gcd(a, b) !== 1 || a >= b);
        if (r.next() < 0.5) {
          const v = f(a * a, b * b);
          return { q: `Work out (${a}/${b})².`, ans: { type: 'num', value: v, simplest: true }, answerText: String(v),
            steps: [`(${a}/${b})² = ${a}/${b} × ${a}/${b} = ${a * a}/${b * b}`] };
        }
        const v = f(a, b);
        return { q: `Work out √(${a * a}/${b * b}).`, ans: { type: 'num', value: v, simplest: true }, answerText: String(v),
          steps: [`√${a * a} = ${a} and √${b * b} = ${b}`, `√(${a * a}/${b * b}) = ${a}/${b}`] };
      },
      function areaSide(r) {
        const s = r.int(6, 40);
        return { q: `A square garden has an area of ${s * s} m². What is the length of one side (in metres)?`, ans: { type: 'num', value: f(s) }, answerText: s + ' m', unit: 'm',
          steps: [`Area of a square = side × side, so side = √area.`, `Side = √${s * s} = ${s} m`] };
      },
    ],
  });

  /* ============ 2.1 ALGEBRAIC EXPRESSIONS ============ */
  add({
    id: 'g7-algexp', strand: 'Algebra', sub: '2.1', title: 'Algebraic Expressions',
    lesson: `
<p>In algebra a <b>letter</b> stands for an unknown number. 3a means 3 × a.</p>
<h4>Forming expressions</h4>
<ul><li>“5 more than x” → x + 5</li><li>“Twice y, less 4” → 2y − 4</li><li>“A pen costs p shillings; 3 pens and a 20-shilling ruler” → 3p + 20</li></ul>
<h4>Simplifying: collect like terms</h4>
<p><b>Like terms</b> have exactly the same letters: 4a and −a are like terms; 4a and 4b are not.</p>
<div class="ex"><b>Example:</b> 3a + 5b − a + 2b<pre>= 3a − a + 5b + 2b
= 2a + 7b</pre></div>
<p>Remove brackets first by multiplying: 3(2x + 1) − 2x = 6x + 3 − 2x = 4x + 3.</p>
<p class="tip">Type answers like <code>2a + 7b</code>. Letters next to numbers mean multiply.</p>`,
    gens: [
      function formExpr(r) {
        const name = r.pick(['Akinyi', 'Baraka', 'Chebet', 'Wanjiku', 'Otieno', 'Njeri']);
        const m = r.int(2, 5), k = r.int(1, 9);
        const t = r.int(0, 2);
        if (t === 0) {
          const right = `${m}x + ${k}`;
          return { q: `${name} has x mangoes. Musa has ${k} more than ${m} times as many as ${name}. Which expression gives the number of mangoes Musa has?`,
            ans: mcq(r, right, [`${k}x + ${m}`, `${m}(x + ${k})`, `x + ${m + k}`]), answerText: right,
            steps: [`${m} times as many as x → ${m}x`, `${k} more than that → ${m}x + ${k}`] };
        }
        if (t === 1) {
          const right = `${m}p + ${k * 10}`;
          return { q: `A pen costs p shillings and a ruler costs ${k * 10} shillings. Which expression gives the cost of ${m} pens and one ruler?`,
            ans: mcq(r, right, [`${m}(p + ${k * 10})`, `p + ${m * k * 10}`, `${k * 10}p + ${m}`]), answerText: right,
            steps: [`${m} pens cost ${m} × p = ${m}p`, `Add the ruler: ${m}p + ${k * 10}`] };
        }
        const right = `${m}(y ${MINUS} ${k})`;
        return { q: `Which expression means “${m} times the result of subtracting ${k} from y”?`,
          ans: mcq(r, right, [`${m}y ${MINUS} ${k}`, `${k} ${MINUS} ${m}y`, `${m}(${k} ${MINUS} y)`]), answerText: right,
          steps: [`Subtract ${k} from y → y − ${k}`, `${m} times the whole result needs brackets → ${m}(y − ${k})`] };
      },
      function collect(r) {
        const [u, v] = r.pick([['a', 'b'], ['x', 'y'], ['m', 'n'], ['p', 'q']]);
        let a1, a2, b1, b2;
        do { a1 = r.nz(-9, 9); a2 = r.nz(-9, 9); b1 = r.nz(-9, 9); b2 = r.nz(-9, 9); } while (a1 + a2 === 0 || b1 + b2 === 0 || a1 < 0);
        const q = ex([[a1, u], [b1, v], [a2, u], [b2, v]]);
        const ans = ex([[a1 + a2, u], [b1 + b2, v]]);
        return { q: `Simplify: &nbsp; ${q}`, ans: { type: 'expr', value: ans.replace(/−/g, '-'), form: 'simplify' }, answerText: ans,
          ctx: { kind: 'identity', letters: [u, v] },
          steps: [q, `= ${ex([[a1, u], [a2, u], [b1, v], [b2, v]])}`, `= ${ans}`] };
      },
      function brackets(r) {
        const x = r.pick(['x', 'y', 'k']);
        const a = r.int(2, 6), b = r.nz(-7, 7), c = r.nz(-6, 6), d = r.int(0, 9);
        if (a + c === 0) return brackets(r);
        const q = `${a}(${ex([[1, x], [b, '']])}) ${c < 0 ? MINUS : '+'} ${Math.abs(c) === 1 ? '' : Math.abs(c)}${x}${d ? ' + ' + d : ''}`;
        const expanded = ex([[a, x], [a * b, ''], [c, x], [d, '']]);
        const ans = ex([[a + c, x], [a * b + d, '']]);
        return { q: `Simplify: &nbsp; ${q}`, ans: { type: 'expr', value: ans.replace(/−/g, '-'), form: 'simplify' }, answerText: ans,
          ctx: { kind: 'identity', letters: [x] },
          steps: [q, `= ${expanded}`, `= ${ans}`] };
      },
    ],
  });

  /* ============ 2.2 LINEAR EQUATIONS ============ */
  add({
    id: 'g7-lineq', strand: 'Algebra', sub: '2.2', title: 'Linear Equations',
    lesson: `
<p>An <b>equation</b> says two things are equal. To solve it, do the <b>same thing to both sides</b> until the letter is alone.</p>
<div class="ex"><b>Example:</b> 3x + 5 = 20<pre>3x + 5 = 20
3x = 20 − 5
3x = 15
x = 15 ÷ 3
x = 5</pre>Check: 3 × 5 + 5 = 20 ✓</div>
<div class="ex"><b>Example:</b> 4(x − 2) = 12<pre>4x − 8 = 12
4x = 20
x = 5</pre></div>
<h4>Forming equations</h4><p>“I think of a number, multiply it by 4 and subtract 7. The result is 25.” → 4n − 7 = 25 → n = 8.</p>
<p class="tip">Write one step per line. The working checker tests every line, so you will see exactly where a mistake happens.</p>`,
    gens: [
      function axb(r) {
        const a = r.int(2, 9), x = r.int(-6, 12), b = r.nz(-15, 20), c = a * x + b;
        const L = `${a}x ${b < 0 ? MINUS : '+'} ${Math.abs(b)}`;
        return { q: `Solve for x: &nbsp; ${L} = ${sgn(c)}`, ans: { type: 'num', value: f(x) }, answerText: 'x = ' + sgn(x), inputHint: 'x = …',
          ctx: { kind: 'equation', sol: { x: f(x) }, letters: ['x'] },
          steps: [`${L} = ${sgn(c)}`, `${a}x = ${sgn(c)} ${b < 0 ? '+' : MINUS} ${Math.abs(b)}`, `${a}x = ${sgn(c - b)}`, `x = ${sgn(c - b)}/${a}`, `x = ${sgn(x)}`] };
      },
      function bracket(r) {
        const a = r.int(2, 7), x = r.int(-5, 12), b = r.nz(-9, 9), c = a * (x + b);
        const L = `${a}(x ${b < 0 ? MINUS : '+'} ${Math.abs(b)})`;
        return { q: `Solve for x: &nbsp; ${L} = ${sgn(c)}`, ans: { type: 'num', value: f(x) }, answerText: 'x = ' + sgn(x),
          ctx: { kind: 'equation', sol: { x: f(x) }, letters: ['x'] },
          steps: [`${L} = ${sgn(c)}`, `${a}x ${a * b < 0 ? MINUS : '+'} ${Math.abs(a * b)} = ${sgn(c)}`, `${a}x = ${sgn(c - a * b)}`, `x = ${sgn(x)}`] };
      },
      function divide(r) {
        const a = r.int(2, 6), y = r.int(-4, 8), x = a * y, b = r.nz(-9, 9), c = y + b;
        const L = `x/${a} ${b < 0 ? MINUS : '+'} ${Math.abs(b)}`;
        return { q: `Solve for x: &nbsp; ${L} = ${sgn(c)}`, ans: { type: 'num', value: f(x) }, answerText: 'x = ' + sgn(x),
          ctx: { kind: 'equation', sol: { x: f(x) }, letters: ['x'] },
          steps: [`${L} = ${sgn(c)}`, `x/${a} = ${sgn(c - b)}`, `x = ${sgn(c - b)} × ${a}`, `x = ${sgn(x)}`] };
      },
      function bothSides(r) {
        let a, c; do { a = r.int(2, 9); c = r.int(1, 8); } while (a === c);
        const x = r.int(-5, 10), b = r.int(-10, 15), d = a * x + b - c * x;
        const L = ex([[a, 'x'], [b, '']]), R = ex([[c, 'x'], [d, '']]);
        return { q: `Solve for x: &nbsp; ${L} = ${R}`, ans: { type: 'num', value: f(x) }, answerText: 'x = ' + sgn(x),
          ctx: { kind: 'equation', sol: { x: f(x) }, letters: ['x'] },
          steps: [`${L} = ${R}`, `${ex([[a, 'x'], [-c, 'x']])} = ${ex([[d, ''], [-b, '']])}`, `${ex([[a - c, 'x']])} = ${sgn(d - b)}`, `x = ${sgn(x)}`] };
      },
      function word(r) {
        if (r.next() < 0.5) {
          const m = r.int(2, 9), s = r.int(1, 20), n = r.int(2, 20), res = m * n - s;
          return { q: `I think of a number, multiply it by ${m} and then subtract ${s}. The result is ${res}. Form an equation and find the number.`,
            ans: { type: 'num', value: f(n) }, answerText: String(n), ctx: { kind: 'equation', sol: { n: f(n) }, letters: ['n'] },
            steps: [`Let the number be n.`, `${m}n − ${s} = ${res}`, `${m}n = ${res + s}`, `n = ${n}`] };
        }
        const w = r.int(3, 20), k = r.int(2, 10), P = 2 * (w + k + w);
        return { q: `A rectangle is ${k} cm longer than it is wide. Its perimeter is ${P} cm. Let the width be w cm. Form an equation and find the width.`,
          ans: { type: 'num', value: f(w) }, answerText: w + ' cm', unit: 'cm', ctx: { kind: 'equation', sol: { w: f(w) }, letters: ['w'] },
          steps: [`Length = w + ${k}`, `2(w + w + ${k}) = ${P}`, `4w + ${2 * k} = ${P}`, `4w = ${P - 2 * k}`, `w = ${w}`] };
      },
    ],
  });

  /* ============ 2.3 LINEAR INEQUALITIES ============ */
  add({
    id: 'g7-linineq', strand: 'Algebra', sub: '2.3', title: 'Linear Inequalities',
    lesson: `
<table class="pv"><tr><th>Symbol</th><th>Meaning</th><th>Example</th></tr>
<tr><td>&gt;</td><td>greater than</td><td>x &gt; 3</td></tr><tr><td>&lt;</td><td>less than</td><td>x &lt; 3</td></tr>
<tr><td>≥</td><td>greater than or equal to (at least)</td><td>x ≥ 3</td></tr><tr><td>≤</td><td>less than or equal to (at most)</td><td>x ≤ 3</td></tr></table>
<h4>On a number line</h4>
<p>An <b>open circle</b> ○ means the number is <b>not</b> included (&lt; or &gt;). A <b>filled circle</b> ● means it <b>is</b> included (≤ or ≥).</p>
${numberLine({ lo: f(2), loInc: true, hi: null }, -3, 6)}<p class="cap">x ≥ 2</p>
<h4>Compound inequalities</h4><p>“x is greater than −1 and at most 4” is written −1 &lt; x ≤ 4.</p>
${numberLine({ lo: f(-1), loInc: false, hi: f(4), hiInc: true }, -3, 6)}<p class="cap">−1 &lt; x ≤ 4</p>
<p class="tip">Type ≥ as <code>&gt;=</code> and ≤ as <code>&lt;=</code>.</p>`,
    gens: [
      function symbol(r) {
        const pairs = [() => { const a = r.int(-20, 20), b = r.int(-20, 20); return [a, b, sgn(a), sgn(b)]; },
          () => { const a = randFrac(r, 9), b = randFrac(r, 9); return [a, b, String(a), String(b)]; },
          () => { const a = r.int(1, 999) / 100, b = r.int(1, 999) / 100; return [a, b, fmtNum(a), fmtNum(b)]; }];
        const [a, b, sa, sb] = r.pick(pairs)();
        const cmp = Number(a) === Number(b) ? '=' : Number(a) > Number(b) ? '>' : '<';
        return { q: `Which symbol makes this true? &nbsp; ${sa} ☐ ${sb}`, ans: { type: 'mcq', options: ['&lt;', '&gt;', '='], correct: ['<', '>', '='].indexOf(cmp) }, answerText: cmp,
          steps: [`Compare the two numbers on the number line: the one further right is greater.`, `${sa} ${cmp} ${sb}`] };
      },
      function formIneq(r) {
        const t = r.pick([
          ['The number of learners, n, in a class must be at least', '≥', 'n'],
          ['A lift can carry a mass, m kg, of at most', '≤', 'm'],
          ['To ride, a child’s height, h cm, must be more than', '>', 'h'],
          ['The speed, s km/h, in a school zone must be less than', '<', 's'],
        ]);
        const k = r.int(10, 90);
        const right = `${t[2]} ${t[1]} ${k}`;
        const all = ['≥', '≤', '>', '<'].map((o) => `${t[2]} ${o} ${k}`);
        return { q: `${t[0]} ${k}. Which inequality shows this?`, ans: mcq(r, right, all.filter((x) => x !== right)), answerText: right,
          steps: [`“at least” → ≥, “at most” → ≤, “more than” → >, “less than” → <`, `So the inequality is ${right}`] };
      },
      function numberLineQ(r) {
        const a = r.int(-2, 3);
        const ops = [['>', { lo: f(a), loInc: false }], ['≥', { lo: f(a), loInc: true }], ['<', { hi: f(a), hiInc: false }], ['≤', { hi: f(a), hiInc: true }]];
        const pick = r.int(0, 3);
        const svg = ops.map(([, iv]) => numberLine(Object.assign({ lo: null, hi: null }, iv), -4, 6));
        const order = r.shuffle([0, 1, 2, 3]);
        return { q: `Which number line shows <b>x ${ops[pick][0]} ${sgn(a)}</b>?`, ans: { type: 'mcq', options: order.map((i) => svg[i]), correct: order.indexOf(pick) }, answerText: `x ${ops[pick][0]} ${sgn(a)}`,
          steps: [ops[pick][0] === '>' || ops[pick][0] === '<' ? `The sign ${ops[pick][0]} does not include ${sgn(a)}, so use an open circle.` : `The sign ${ops[pick][0]} includes ${sgn(a)}, so use a filled circle.`,
            ops[pick][0] === '>' || ops[pick][0] === '≥' ? 'The arrow points to the right (bigger numbers).' : 'The arrow points to the left (smaller numbers).'] };
      },
      function compound(r) {
        const lo = r.int(-6, 3), hi = lo + r.int(2, 8);
        const li = r.next() < 0.5, hiInc = r.next() < 0.5;
        const iv = { lo: f(lo), loInc: li, hi: f(hi), hiInc };
        const txt = H.ineqText(iv, 'x');
        if (r.next() < 0.5) {
          return { q: `Write as one compound inequality: &nbsp; x ${li ? '≥' : '>'} ${sgn(lo)} and x ${hiInc ? '≤' : '<'} ${hi}`, ans: { type: 'ineq', v: 'x', value: iv }, answerText: txt.replace(/-/g, MINUS),
            steps: [`x lies between ${sgn(lo)} and ${hi}.`, `Write the smaller number on the left: ${txt.replace(/-/g, MINUS)}`] };
        }
        return { q: `Write the inequality shown on the number line:<br>${numberLine(iv, -7, 12)}`, ans: { type: 'ineq', v: 'x', value: iv }, answerText: txt.replace(/-/g, MINUS),
          steps: [`Left end ${sgn(lo)}: ${li ? 'filled circle → ≤' : 'open circle → <'}`, `Right end ${hi}: ${hiInc ? 'filled circle → ≤' : 'open circle → <'}`, txt.replace(/-/g, MINUS)] };
      },
    ],
  });

  /* ============ 3.1 PYTHAGOREAN RELATIONSHIP ============ */
  const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]];
  add({
    id: 'g7-pythag', strand: 'Measurements', sub: '3.1', title: 'Pythagorean Relationship',
    lesson: `
<p>In a <b>right-angled triangle</b>, the longest side is opposite the right angle. It is called the <b>hypotenuse</b>.</p>
<svg class="fig" viewBox="0 0 220 140"><path d="M30 120 L190 120 L30 20 Z" fill="#eaf5ef" stroke="currentColor" stroke-width="2"/><path d="M30 105 h15 v15" fill="none" stroke="currentColor"/><text x="105" y="136" font-size="13" text-anchor="middle">a</text><text x="18" y="75" font-size="13">b</text><text x="118" y="62" font-size="13">c (hypotenuse)</text></svg>
<p class="big">a² + b² = c²</p>
<div class="ex"><b>Example:</b> the two shorter sides are 6 cm and 8 cm.<pre>c^2 = 6^2 + 8^2
c^2 = 36 + 64 = 100
c = √100 = 10 cm</pre></div>
<div class="ex"><b>Finding a shorter side:</b> hypotenuse 13 cm, one side 5 cm.<pre>a^2 = 13^2 − 5^2 = 169 − 25 = 144
a = √144 = 12 cm</pre></div>
<p>Sets of whole numbers that fit, like (3, 4, 5), (5, 12, 13) and (8, 15, 17), are called <b>Pythagorean triples</b>.</p>`,
    gens: [
      function hyp(r) {
        const [a, b, c] = r.pick(TRIPLES).map((x, i, arr) => x); const k = r.pick([1, 1, 2, 3]);
        const A = a * k, B = b * k, C = c * k;
        return { q: `A right-angled triangle has shorter sides of ${A} cm and ${B} cm. Find the length of the hypotenuse.`, ans: { type: 'num', value: f(C) }, answerText: C + ' cm', unit: 'cm',
          steps: [`c² = ${A}² + ${B}²`, `c² = ${A * A} + ${B * B} = ${C * C}`, `c = √${C * C} = ${C} cm`] };
      },
      function leg(r) {
        const [a, b, c] = r.pick(TRIPLES); const k = r.pick([1, 1, 2]);
        const A = a * k, C = c * k, B = b * k;
        return { q: `The hypotenuse of a right-angled triangle is ${C} cm and one of the other sides is ${A} cm. Find the third side.`, ans: { type: 'num', value: f(B) }, answerText: B + ' cm', unit: 'cm',
          steps: [`b² = ${C}² − ${A}²`, `b² = ${C * C} − ${A * A} = ${B * B}`, `b = √${B * B} = ${B} cm`] };
      },
      function identify(r) {
        const names = r.pick([['P', 'Q', 'R'], ['A', 'B', 'C'], ['X', 'Y', 'Z'], ['K', 'L', 'M']]);
        const right = r.int(0, 2);
        const others = names.filter((_, i) => i !== right);
        const hypName = others.join('');
        const wrong = [names[right] + others[0], names[right] + others[1], 'There is no hypotenuse'];
        return { q: `In triangle ${names.join('')}, angle ${names[right]} = 90°. Which side is the hypotenuse?`, ans: mcq(r, hypName, wrong), answerText: hypName,
          steps: [`The hypotenuse is the side opposite the right angle.`, `The right angle is at ${names[right]}, so the opposite side is ${hypName}.`] };
      },
      function isRight(r) {
        const [a, b, c] = r.pick(TRIPLES); const k = r.pick([1, 2, 3]);
        const bad = r.next() < 0.5;
        const A = a * k, B = b * k, C = c * k + (bad ? r.pick([1, -1]) : 0);
        const ok = A * A + B * B === C * C;
        return { q: `A triangle has sides ${A} cm, ${B} cm and ${C} cm. Is it a right-angled triangle?`, ans: { type: 'mcq', options: ['Yes', 'No'], correct: ok ? 0 : 1 }, answerText: ok ? 'Yes' : 'No',
          steps: [`${A}² + ${B}² = ${A * A} + ${B * B} = ${A * A + B * B}`, `${C}² = ${C * C}`, ok ? `They are equal, so it is right-angled.` : `They are not equal, so it is not right-angled.`] };
      },
      function ladder(r) {
        const [a, b, c] = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]]);
        return { q: `A ladder ${c} m long leans against a vertical wall. Its foot is ${a} m from the wall on level ground. How high up the wall does the ladder reach?`, ans: { type: 'num', value: f(b) }, answerText: b + ' m', unit: 'm',
          steps: [`The ladder is the hypotenuse.`, `h² = ${c}² − ${a}² = ${c * c} − ${a * a} = ${b * b}`, `h = √${b * b} = ${b} m`] };
      },
    ],
  });

  /* ============ 3.2 LENGTH ============ */
  const LU = { km: 1000000, hm: 100000, dam: 10000, m: 1000, dm: 100, cm: 10, mm: 1 };
  add({
    id: 'g7-length', strand: 'Measurements', sub: '3.2', title: 'Length',
    lesson: `
<table class="pv"><tr><th>km</th><th>hm</th><th>dam</th><th>m</th><th>dm</th><th>cm</th><th>mm</th></tr><tr><td colspan="7">each unit is 10 times the next one →</td></tr></table>
<p>1 km = 1,000 m &nbsp; · &nbsp; 1 m = 100 cm &nbsp; · &nbsp; 1 cm = 10 mm</p>
<p>To change a big unit to a small unit, <b>multiply</b>; small to big, <b>divide</b>.</p>
<h4>Perimeter</h4><p>The perimeter is the distance all the way round. Rectangle: P = 2(l + w).</p>
<h4>Circumference of a circle</h4><p>C = πd = 2πr. Use π = 22/7 or 3.14 as the question says.</p>
<div class="ex"><b>Example:</b> radius 14 cm, π = 22/7<pre>C = 2 × 22/7 × 14 = 88 cm</pre></div>`,
    gens: [
      function convert(r) {
        const pairs = [['km', 'm'], ['m', 'cm'], ['cm', 'mm'], ['m', 'mm'], ['km', 'cm'], ['m', 'km'], ['cm', 'm'], ['mm', 'cm'], ['dm', 'cm'], ['hm', 'm'], ['dam', 'm']];
        const [u1, u2] = r.pick(pairs);
        const ratio = LU[u1] / LU[u2];
        const x = ratio >= 1 ? F.fromDecimal((r.int(11, 999) / 100).toFixed(2)) : f(r.int(1, 99) * 50);
        const v = x.mul(f(LU[u1], LU[u2]));
        const step = ratio >= 1 ? `${x.decimal()} × ${commas(ratio)} = ${v.decimal()}` : `${commas(x.decimal())} ÷ ${commas(1 / ratio)} = ${v.decimal()}`;
        return { q: `Convert ${commas(x.decimal())} ${u1} to ${u2}.`, ans: { type: 'num', value: v }, answerText: commas(v.decimal()) + ' ' + u2, unit: u2,
          steps: [ratio >= 1 ? `1 ${u1} = ${commas(ratio)} ${u2}` : `1 ${u2} = ${commas(1 / ratio)} ${u1}`, step + ' ' + u2] };
      },
      function operations(r) {
        const a = [r.int(1, 9), r.int(100, 950)], b = [r.int(1, 9), r.int(100, 950)];
        const add = r.next() < 0.5 || a[0] * 1000 + a[1] <= b[0] * 1000 + b[1] ? true : false;
        const A = a[0] * 1000 + a[1], B = b[0] * 1000 + b[1];
        const v = add ? A + B : A - B;
        return { q: `Work out ${a[0]} km ${a[1]} m ${add ? '+' : '−'} ${b[0]} km ${b[1]} m. Give your answer in metres.`, ans: { type: 'num', value: f(v) }, answerText: commas(v) + ' m', unit: 'm',
          steps: [`${a[0]} km ${a[1]} m = ${commas(A)} m`, `${b[0]} km ${b[1]} m = ${commas(B)} m`, `${commas(A)} ${add ? '+' : '−'} ${commas(B)} = ${commas(v)} m`] };
      },
      function perimeter(r) {
        const t = r.int(0, 2);
        if (t === 0) {
          const l = r.int(5, 60), w = r.int(3, l);
          return { q: `Find the perimeter of a rectangle ${l} m long and ${w} m wide.`, ans: { type: 'num', value: f(2 * (l + w)) }, answerText: 2 * (l + w) + ' m', unit: 'm',
            steps: [`P = 2 × (${l} + ${w}) = 2 × ${l + w} = ${2 * (l + w)} m`] };
        }
        if (t === 1) {
          const n = r.pick([[5, 'pentagon'], [6, 'hexagon'], [8, 'octagon'], [3, 'equilateral triangle'], [4, 'square']]), s = r.int(3, 25);
          return { q: `A regular ${n[1]} has sides of ${s} cm. What is its perimeter?`, ans: { type: 'num', value: f(n[0] * s) }, answerText: n[0] * s + ' cm', unit: 'cm',
            steps: [`A regular ${n[1]} has ${n[0]} equal sides.`, `P = ${n[0]} × ${s} = ${n[0] * s} cm`] };
        }
        const a = r.int(4, 20), b = r.int(4, 20), c = r.int(Math.abs(a - b) + 1, a + b - 1);
        return { q: `A triangular plot has sides ${a} m, ${b} m and ${c} m. How much fencing goes once round it?`, ans: { type: 'num', value: f(a + b + c) }, answerText: a + b + c + ' m', unit: 'm',
          steps: [`P = ${a} + ${b} + ${c} = ${a + b + c} m`] };
      },
      function circumference(r) {
        if (r.next() < 0.6) {
          const rad = 7 * r.int(1, 8), useD = r.next() < 0.5;
          const C = f(2 * 22 * rad, 7);
          return { q: `Find the circumference of a circle of ${useD ? 'diameter ' + 2 * rad : 'radius ' + rad} cm. (Take π = 22/7)`, ans: { type: 'num', value: C }, answerText: M(C) + ' cm', unit: 'cm',
            steps: useD ? [`C = πd = 22/7 × ${2 * rad} = ${M(C)} cm`] : [`C = 2πr = 2 × 22/7 × ${rad} = ${M(C)} cm`] };
        }
        const rad = r.int(2, 30);
        const C = F.fromDecimal('3.14').mul(2 * rad);
        return { q: `Find the circumference of a circle of radius ${rad} m. (Take π = 3.14)`, ans: { type: 'num', value: C }, answerText: C.decimal() + ' m', unit: 'm',
          steps: [`C = 2πr = 2 × 3.14 × ${rad} = ${C.decimal()} m`] };
      },
    ],
  });

  /* ============ 3.3 AREA ============ */
  add({
    id: 'g7-area', strand: 'Measurements', sub: '3.3', title: 'Area',
    lesson: `
<p>Area is measured in square units: cm², m², km². Large pieces of land use <b>hectares</b>: 1 ha = 10,000 m².</p>
<p>1 m² = 100 cm × 100 cm = 10,000 cm² &nbsp; · &nbsp; 1 km² = 100 ha</p>
<table class="pv"><tr><th>Shape</th><th>Area</th></tr>
<tr><td>Rectangle</td><td>length × width</td></tr><tr><td>Triangle</td><td>½ × base × height</td></tr>
<tr><td>Parallelogram</td><td>base × perpendicular height</td></tr><tr><td>Rhombus</td><td>½ × d₁ × d₂ (diagonals)</td></tr>
<tr><td>Trapezium</td><td>½ × (a + b) × h</td></tr><tr><td>Circle</td><td>πr²</td></tr></table>
<div class="ex"><b>Example:</b> a trapezium with parallel sides 6 cm and 10 cm, height 4 cm<pre>A = 1/2 × (6 + 10) × 4 = 32 cm²</pre></div>
<p><b>Combined shapes:</b> split into simple shapes, find each area, then add (or subtract a hole).</p>`,
    gens: [
      function units(r) {
        const t = r.int(0, 3);
        if (t === 0) { const x = F.fromDecimal((r.int(5, 400) / 100).toFixed(2)); const v = x.mul(10000); return { q: `Convert ${x.decimal()} m² to cm².`, ans: { type: 'num', value: v }, answerText: commas(v.decimal()) + ' cm²', unit: 'cm²', steps: [`1 m² = 10,000 cm²`, `${x.decimal()} × 10000 = ${v.decimal()} cm²`] }; }
        if (t === 1) { const x = r.int(1, 99) * 500; const v = f(x, 10000); return { q: `Convert ${commas(x)} m² to hectares.`, ans: { type: 'num', value: v }, answerText: v.decimal() + ' ha', unit: 'ha', steps: [`1 ha = 10,000 m²`, `${x} ÷ 10000 = ${v.decimal()} ha`] }; }
        if (t === 2) { const x = F.fromDecimal((r.int(1, 200) / 10).toFixed(1)); const v = x.mul(10000); return { q: `A farm is ${x.decimal()} ha. What is its area in m²?`, ans: { type: 'num', value: v }, answerText: commas(v.decimal()) + ' m²', unit: 'm²', steps: [`1 ha = 10,000 m²`, `${x.decimal()} × 10000 = ${v.decimal()} m²`] }; }
        const x = r.int(1, 50); const v = f(x * 100); return { q: `Convert ${x} km² to hectares.`, ans: { type: 'num', value: v }, answerText: commas(v.n) + ' ha', unit: 'ha', steps: [`1 km² = 100 ha`, `${x} × 100 = ${x * 100} ha`] };
      },
      function triangle(r) {
        const b = r.int(3, 30), h = r.int(2, 24); const v = f(b * h, 2);
        return { q: `Find the area of a triangle with base ${b} cm and height ${h} cm.`, ans: { type: 'num', value: v }, answerText: v.decimal() + ' cm²', unit: 'cm²',
          steps: [`A = 1/2 × ${b} × ${h} = ${v.decimal()} cm²`] };
      },
      function quads(r) {
        const t = r.int(0, 2);
        if (t === 0) { const b = r.int(4, 30), h = r.int(3, 20); return { q: `A parallelogram has a base of ${b} cm and a perpendicular height of ${h} cm. Find its area.`, ans: { type: 'num', value: f(b * h) }, answerText: b * h + ' cm²', unit: 'cm²', steps: [`A = base × height = ${b} × ${h} = ${b * h} cm²`] }; }
        if (t === 1) { const d1 = r.int(4, 30), d2 = r.int(4, 30); const v = f(d1 * d2, 2); return { q: `The diagonals of a rhombus are ${d1} cm and ${d2} cm. Find its area.`, ans: { type: 'num', value: v }, answerText: v.decimal() + ' cm²', unit: 'cm²', steps: [`A = 1/2 × ${d1} × ${d2} = ${v.decimal()} cm²`] }; }
        const a = r.int(3, 20), b = r.int(a + 1, 30), h = r.int(2, 16); const v = f((a + b) * h, 2);
        return { q: `A trapezium has parallel sides of ${a} m and ${b} m, ${h} m apart. Find its area.`, ans: { type: 'num', value: v }, answerText: v.decimal() + ' m²', unit: 'm²', steps: [`A = 1/2 × (${a} + ${b}) × ${h}`, `= 1/2 × ${a + b} × ${h} = ${v.decimal()} m²`] };
      },
      function circle(r) {
        if (r.next() < 0.6) {
          const rad = 7 * r.int(1, 6); const v = f(22 * rad * rad, 7);
          return { q: `Find the area of a circle of radius ${rad} cm. (Take π = 22/7)`, ans: { type: 'num', value: v }, answerText: commas(M(v)) + ' cm²', unit: 'cm²',
            steps: [`A = πr² = 22/7 × ${rad} × ${rad} = ${M(v)} cm²`] };
        }
        const rad = r.int(2, 20); const v = F.fromDecimal('3.14').mul(rad * rad);
        return { q: `Find the area of a circle of radius ${rad} m. (Take π = 3.14)`, ans: { type: 'num', value: v }, answerText: v.decimal() + ' m²', unit: 'm²',
          steps: [`A = πr² = 3.14 × ${rad} × ${rad} = ${v.decimal()} m²`] };
      },
      function combined(r) {
        if (r.next() < 0.5) {
          const l = r.int(6, 20), w = r.int(4, 12), h = r.int(2, 9);
          const v = f(l * w).add(f(l * h, 2));
          return { q: `The end wall of a house is a rectangle ${l} m wide and ${w} m high, with a triangle on top of the same width and ${h} m high. Find the total area of the wall.`, ans: { type: 'num', value: v }, answerText: v.decimal() + ' m²', unit: 'm²',
            steps: [`Rectangle = ${l} × ${w} = ${l * w} m²`, `Triangle = 1/2 × ${l} × ${h} = ${f(l * h, 2).decimal()} m²`, `Total = ${l * w} + ${f(l * h, 2).decimal()} = ${v.decimal()} m²`] };
        }
        const L = r.int(10, 30), W = r.int(8, 20), s = r.int(2, Math.min(W, L) - 2);
        const v = L * W - s * s;
        return { q: `A rectangular board ${L} cm by ${W} cm has a square hole of side ${s} cm cut out of it. Find the area that remains.`, ans: { type: 'num', value: f(v) }, answerText: v + ' cm²', unit: 'cm²',
          steps: [`Board = ${L} × ${W} = ${L * W} cm²`, `Hole = ${s} × ${s} = ${s * s} cm²`, `Remaining = ${L * W} − ${s * s} = ${v} cm²`] };
      },
    ],
  });

  /* ============ 3.4 VOLUME AND CAPACITY ============ */
  add({
    id: 'g7-volume', strand: 'Measurements', sub: '3.4', title: 'Volume and Capacity',
    lesson: `
<p><b>Volume</b> is the space a solid takes up, in cubic units (cm³, m³). 1 m³ = 100 × 100 × 100 = 1,000,000 cm³.</p>
<table class="pv"><tr><th>Solid</th><th>Volume</th></tr><tr><td>Cube</td><td>side × side × side</td></tr><tr><td>Cuboid</td><td>length × width × height</td></tr><tr><td>Cylinder</td><td>πr²h</td></tr></table>
<p><b>Capacity</b> is how much a container holds, in litres (L) and millilitres (ml).</p>
<p class="big">1 cm³ = 1 ml &nbsp; · &nbsp; 1,000 cm³ = 1 litre &nbsp; · &nbsp; 1 m³ = 1,000 litres</p>
<div class="ex"><b>Example:</b> a tank 2 m × 1.5 m × 1 m<pre>V = 2 × 1.5 × 1 = 3 m³
Capacity = 3 × 1000 = 3000 litres</pre></div>`,
    gens: [
      function convert(r) {
        if (r.next() < 0.5) { const x = F.fromDecimal((r.int(1, 90) / 10).toFixed(1)); const v = x.mul(1000000); return { q: `Convert ${x.decimal()} m³ to cm³.`, ans: { type: 'num', value: v }, answerText: commas(v.decimal()) + ' cm³', unit: 'cm³', steps: [`1 m³ = 1,000,000 cm³`, `${x.decimal()} × 1000000 = ${v.decimal()} cm³`] }; }
        const x = r.int(1, 40) * 250000; const v = f(x, 1000000);
        return { q: `Convert ${commas(x)} cm³ to m³.`, ans: { type: 'num', value: v }, answerText: v.decimal() + ' m³', unit: 'm³', steps: [`1 m³ = 1,000,000 cm³`, `${x} ÷ 1000000 = ${v.decimal()} m³`] };
      },
      function cuboid(r) {
        if (r.next() < 0.35) { const s = r.int(2, 15); return { q: `Find the volume of a cube of side ${s} cm.`, ans: { type: 'num', value: f(s ** 3) }, answerText: commas(s ** 3) + ' cm³', unit: 'cm³', steps: [`V = ${s} × ${s} × ${s} = ${s ** 3} cm³`] }; }
        const l = r.int(3, 30), w = r.int(2, 20), h = r.int(2, 15);
        return { q: `Find the volume of a box (cuboid) ${l} cm long, ${w} cm wide and ${h} cm high.`, ans: { type: 'num', value: f(l * w * h) }, answerText: commas(l * w * h) + ' cm³', unit: 'cm³', steps: [`V = ${l} × ${w} × ${h} = ${l * w * h} cm³`] };
      },
      function cylinder(r) {
        const rad = 7 * r.int(1, 3), h = r.int(2, 20); const v = f(22 * rad * rad * h, 7);
        return { q: `Find the volume of a cylinder of radius ${rad} cm and height ${h} cm. (Take π = 22/7)`, ans: { type: 'num', value: v }, answerText: commas(M(v)) + ' cm³', unit: 'cm³',
          steps: [`V = πr²h = 22/7 × ${rad} × ${rad} × ${h} = ${M(v)} cm³`] };
      },
      function capacity(r) {
        const t = r.int(0, 2);
        if (t === 0) { const l = r.int(10, 60), w = r.int(10, 50), h = r.int(10, 40); const V = l * w * h; const L = f(V, 1000); return { q: `A container is ${l} cm long, ${w} cm wide and ${h} cm high. How many litres can it hold?`, ans: { type: 'num', value: L }, answerText: L.decimal() + ' litres', unit: 'litres', steps: [`V = ${l} × ${w} × ${h} = ${V} cm³`, `Capacity = ${V} ÷ 1000 = ${L.decimal()} litres`] }; }
        if (t === 1) { const a = F.fromDecimal((r.int(10, 40) / 10).toFixed(1)), b = F.fromDecimal((r.int(5, 30) / 10).toFixed(1)), c = r.int(1, 3); const V = a.mul(b).mul(c); const L = V.mul(1000); return { q: `A water tank is ${a.decimal()} m long, ${b.decimal()} m wide and ${c} m deep. How many litres of water can it hold when full?`, ans: { type: 'num', value: L }, answerText: commas(L.decimal()) + ' litres', unit: 'litres', steps: [`V = ${a.decimal()} × ${b.decimal()} × ${c} = ${V.decimal()} m³`, `Capacity = ${V.decimal()} × 1000 = ${L.decimal()} litres`] }; }
        const ml = r.int(2, 40) * 250; const L = f(ml, 1000);
        return { q: `A jug holds ${commas(ml)} ml. What is its capacity in litres?`, ans: { type: 'num', value: L }, answerText: L.decimal() + ' litres', unit: 'litres', steps: [`1 litre = 1000 ml`, `${ml} ÷ 1000 = ${L.decimal()} litres`] };
      },
    ],
  });

  /* ============ 3.5 TIME, DISTANCE AND SPEED ============ */
  const hhmm = (m) => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
  const ampm = (m) => { let h = Math.floor(m / 60); const s = h >= 12 ? 'p.m.' : 'a.m.'; h = h % 12 || 12; return h + ':' + String(m % 60).padStart(2, '0') + ' ' + s; };
  add({
    id: 'g7-speed', strand: 'Measurements', sub: '3.5', title: 'Time, Distance and Speed',
    lesson: `
<p>1 hour = 60 minutes &nbsp; · &nbsp; 1 minute = 60 seconds &nbsp; · &nbsp; 1 day = 24 hours</p>
<h4>12-hour and 24-hour clocks</h4>
<p>For p.m. times add 12 to the hour: 3:45 p.m. = 15:45 (1545h). For 12 midnight to 12:59 a.m. the hour is 00. Morning times keep their hour: 9:05 a.m. = 09:05.</p>
<h4>Speed</h4>
<p class="big">speed = distance ÷ time &nbsp; · &nbsp; distance = speed × time &nbsp; · &nbsp; time = distance ÷ speed</p>
<div class="ex"><b>Example:</b> a bus covers 180 km in 2 h 30 min.<pre>2 h 30 min = 2.5 h
speed = 180 ÷ 2.5 = 72 km/h</pre></div>
<h4>km/h and m/s</h4><p>1 km/h = 1000 m ÷ 3600 s. To change km/h to m/s multiply by 5/18; m/s to km/h multiply by 18/5.</p>
<div class="ex"><pre>72 km/h = 72 × 5/18 = 20 m/s</pre></div>`,
    gens: [
      function convertTime(r) {
        const t = r.int(0, 2);
        if (t === 0) { const h = r.int(1, 9), m = r.int(1, 59); return { q: `Convert ${h} h ${m} min to minutes.`, ans: { type: 'num', value: f(h * 60 + m) }, answerText: h * 60 + m + ' min', unit: 'min', steps: [`${h} h = ${h} × 60 = ${h * 60} min`, `${h * 60} + ${m} = ${h * 60 + m} min`] }; }
        if (t === 1) { const m = r.int(2, 30), s = r.int(1, 59); return { q: `Convert ${m} min ${s} s to seconds.`, ans: { type: 'num', value: f(m * 60 + s) }, answerText: m * 60 + s + ' s', unit: 's', steps: [`${m} × 60 = ${m * 60} s`, `${m * 60} + ${s} = ${m * 60 + s} s`] }; }
        const q = r.pick([15, 30, 45, 90, 150, 210, 270]); const v = f(q, 60);
        return { q: `Write ${q} minutes in hours (as a decimal).`, ans: { type: 'num', value: v }, answerText: v.decimal() + ' h', unit: 'h', steps: [`${q} ÷ 60 = ${v.decimal()} h`] };
      },
      function clock(r) {
        const mins = r.int(0, 23) * 60 + r.pick([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
        if (r.next() < 0.5) {
          return { q: `Write <b>${ampm(mins)}</b> in the 24-hour system.`, ans: { type: 'time', minutes: mins, ampm: false }, answerText: hhmm(mins) + ' (' + hhmm(mins).replace(':', '') + 'h)', inputHint: 'e.g. 15:45',
            steps: mins >= 720 && mins < 780 ? [`12 noon to 12:59 p.m. keeps the hour 12.`, `${ampm(mins)} = ${hhmm(mins)}`] : mins >= 780 ? [`For p.m. add 12 to the hour: ${Math.floor(mins / 60) - 12} + 12 = ${Math.floor(mins / 60)}`, `${ampm(mins)} → ${hhmm(mins)}`] : mins < 60 ? [`Between midnight and 1 a.m. the hour is 00.`, `${ampm(mins)} → ${hhmm(mins)}`] : [`Morning times keep their hour.`, `${ampm(mins)} → ${hhmm(mins)}`] };
        }
        return { q: `Write <b>${hhmm(mins).replace(':', '')}h</b> in the 12-hour system.`, ans: { type: 'time', minutes: mins, ampm: true }, answerText: ampm(mins), inputHint: 'e.g. 3:45 pm',
          steps: mins >= 780 ? [`The hour is more than 12, so subtract 12: ${Math.floor(mins / 60)} − 12 = ${Math.floor(mins / 60) - 12}`, `It is after noon → ${ampm(mins)}`] : [`${mins >= 720 ? 'Hour 12 is just after noon' : mins < 60 ? 'Hour 00 is just after midnight' : 'The hour is less than 12, so it is morning'}.`, `${hhmm(mins)} → ${ampm(mins)}`] };
      },
      function speed(r) {
        const t = r.pick([f(1), f(2), f(3), f(3, 2), f(5, 2), f(4), f(1, 2), f(9, 4)]);
        const s = r.int(4, 24) * 5; const d = t.mul(s);
        const tTxt = t.isInt() ? t.n + ' hours' : Math.floor(t) + ' h ' + Math.round((t - Math.floor(t)) * 60) + ' min';
        const k = r.int(0, 2);
        if (k === 0) return { q: `A matatu travels ${M(d)} km in ${tTxt}. Find its average speed in km/h.`, ans: { type: 'num', value: f(s) }, answerText: s + ' km/h', unit: 'km/h',
          steps: [`${tTxt} = ${t.decimal()} h`, `speed = ${M(d)} ÷ ${t.decimal()} = ${s} km/h`] };
        if (k === 1) return { q: `A lorry moves at ${s} km/h for ${tTxt}. How far does it travel (in km)?`, ans: { type: 'num', value: d }, answerText: M(d) + ' km', unit: 'km',
          steps: [`${tTxt} = ${t.decimal()} h`, `distance = ${s} × ${t.decimal()} = ${M(d)} km`] };
        return { q: `How long does it take a cyclist moving at ${s} km/h to cover ${M(d)} km? Give your answer in hours.`, ans: { type: 'num', value: t }, answerText: t.decimal() + ' h', unit: 'h',
          steps: [`time = ${M(d)} ÷ ${s} = ${t.decimal()} h`] };
      },
      function units(r) {
        if (r.next() < 0.5) { const k = r.int(1, 12) * 18; const v = f(k * 5, 18); return { q: `Convert ${k} km/h to m/s.`, ans: { type: 'num', value: v }, answerText: M(v) + ' m/s', unit: 'm/s', steps: [`${k} km/h = ${k} × 1000 m ÷ 3600 s`, `= ${k} × 5/18 = ${M(v)} m/s`] }; }
        const m = r.int(1, 12) * 5; const v = f(m * 18, 5);
        return { q: `Convert ${m} m/s to km/h.`, ans: { type: 'num', value: v }, answerText: M(v) + ' km/h', unit: 'km/h', steps: [`${m} m/s × 3600 s ÷ 1000 m`, `= ${m} × 18/5 = ${M(v)} km/h`] };
      },
    ],
  });

  /* ============ 3.6 TEMPERATURE ============ */
  add({
    id: 'g7-temp', strand: 'Measurements', sub: '3.6', title: 'Temperature',
    lesson: `
<p>Temperature tells us how hot or cold something is. It is measured with a thermometer in <b>degrees Celsius (°C)</b> or <b>Kelvin (K)</b>.</p>
<p>Water freezes at 0 °C and boils at 100 °C (at sea level). Temperatures below 0 °C are negative.</p>
<p class="big">K = °C + 273 &nbsp; · &nbsp; °C = K − 273</p>
<div class="ex"><b>Example:</b> the temperature was −3 °C at night and 14 °C at noon.<pre>Rise = 14 − (−3) = 17 °C</pre></div>
<p class="tip">On a number line, a lower (colder) temperature is further left.</p>`,
    gens: [
      function compare(r) {
        const ts = r.sample([-8, -5, -2, 0, 3, 7, 12, 15, 19, 24, 28, 31], 4);
        const cold = r.next() < 0.5;
        const want = cold ? Math.min(...ts) : Math.max(...ts);
        const labels = ['Station A', 'Station B', 'Station C', 'Station D'];
        return { q: `On one morning four weather stations recorded: ${ts.map((t, i) => `${labels[i]}: ${sgn(t)} °C`).join(', ')}. Which station was the <b>${cold ? 'coldest' : 'warmest'}</b>?`,
          ans: { type: 'mcq', options: labels, correct: ts.indexOf(want) }, answerText: labels[ts.indexOf(want)],
          steps: [`The ${cold ? 'lowest' : 'highest'} temperature is ${sgn(want)} °C.`, `That is ${labels[ts.indexOf(want)]}.`] };
      },
      function change(r) {
        const a = r.int(-10, 15), b = r.int(-10, 30);
        if (a === b) return change(r);
        if (r.next() < 0.5) {
          const d = b - a;
          return { q: `The temperature at 6 a.m. was ${sgn(a)} °C. At noon it was ${sgn(b)} °C. By how many degrees did it ${d > 0 ? 'rise' : 'fall'}?`, ans: { type: 'num', value: f(Math.abs(d)) }, answerText: Math.abs(d) + ' °C', unit: '°C',
            steps: [d > 0 ? `Rise = ${b} − ${neg(a)} = ${d} °C` : `Fall = ${a} − ${neg(b)} = ${-d} °C`] };
        }
        const drop = r.int(3, 20), v = a - drop;
        return { q: `The temperature was ${sgn(a)} °C. It then dropped by ${drop} °C. What is the new temperature?`, ans: { type: 'num', value: f(v) }, answerText: sgn(v) + ' °C', unit: '°C',
          steps: [`${a} − ${drop} = ${v} °C`] };
      },
      function kelvin(r) {
        if (r.next() < 0.5) { const c = r.int(-40, 120); return { q: `Convert ${sgn(c)} °C to Kelvin. (K = °C + 273)`, ans: { type: 'num', value: f(c + 273) }, answerText: c + 273 + ' K', unit: 'K', steps: [`K = ${c} + 273 = ${c + 273} K`] }; }
        const k = r.int(230, 400); return { q: `Convert ${k} K to degrees Celsius. (°C = K − 273)`, ans: { type: 'num', value: f(k - 273) }, answerText: sgn(k - 273) + ' °C', unit: '°C', steps: [`°C = ${k} − 273 = ${k - 273} °C`] };
      },
      function range(r) {
        const ts = Array.from({ length: 5 }, () => r.int(-6, 32));
        const hi = Math.max(...ts), lo = Math.min(...ts);
        if (hi === lo) return range(r);
        return { q: `The midday temperatures for five days were ${ts.map(sgn).join(' °C, ')} °C. What is the difference between the highest and the lowest temperature?`, ans: { type: 'num', value: f(hi - lo) }, answerText: hi - lo + ' °C', unit: '°C',
          steps: [`Highest = ${sgn(hi)} °C, lowest = ${sgn(lo)} °C`, `Difference = ${hi} − ${neg(lo)} = ${hi - lo} °C`] };
      },
    ],
  });

  /* ============ 3.7 MONEY ============ */
  // Sample mobile-money tariff (illustrative only, not any real provider's rates)
  const TARIFF = [[1, 100, 0], [101, 500, 7], [501, 1000, 13], [1001, 1500, 23], [1501, 2500, 33], [2501, 3500, 53], [3501, 5000, 57], [5001, 7500, 78], [7501, 10000, 90]];
  const POSTAL = [[0, 20, 50], [21, 100, 80], [101, 250, 120], [251, 500, 180], [501, 1000, 250], [1001, 2000, 340]];
  const tariffTable = () => `<table class="pv sm"><tr><th>Amount sent (KES)</th><th>Charge (KES)</th></tr>${TARIFF.map(([a, b, c]) => `<tr><td>${commas(a)} – ${commas(b)}</td><td>${c}</td></tr>`).join('')}</table><p class="cap">Sample tariff for practice only — not any real provider’s rates.</p>`;
  add({
    id: 'g7-money', strand: 'Measurements', sub: '3.7', title: 'Money',
    lesson: `
<p><b>Profit</b> = selling price − buying price. <b>Loss</b> = buying price − selling price.</p>
<p class="big">Percentage profit = profit ÷ buying price × 100%</p>
<div class="ex"><b>Example:</b> bought at KES 800, sold at KES 1,000.<pre>Profit = 1000 − 800 = 200
Percentage profit = 200/800 × 100 = 25%</pre></div>
<p><b>Discount</b> is money taken off the marked price. Percentage discount = discount ÷ marked price × 100%.</p>
<p><b>Commission</b> is money paid to an agent as a percentage of sales: 5% commission on KES 40,000 = 5/100 × 40,000 = KES 2,000.</p>
<p><b>Bills</b>: multiply each quantity by its unit price, then add. <b>Postal charges</b> and <b>mobile money</b> charges are read from a table of rates.</p>`,
    gens: [
      function profitLoss(r) {
        const bp = r.int(10, 200) * 50; let sp; do sp = bp + r.int(-30, 40) * 25; while (sp === bp || sp <= 0);
        const p = sp - bp;
        return { q: `A trader bought a radio for ${ksh(bp)} and sold it for ${ksh(sp)}. ${p > 0 ? 'How much profit did she make?' : 'How much money did she lose?'}`,
          ans: { type: 'num', value: f(Math.abs(p)) }, answerText: (p > 0 ? 'Profit of ' : 'Loss of ') + ksh(Math.abs(p)), unit: 'KES',
          steps: [p > 0 ? `Selling price is more than buying price → profit.` : `Selling price is less than buying price → loss.`, p > 0 ? `Profit = ${sp} − ${bp} = ${p}` : `Loss = ${bp} − ${sp} = ${-p}`] };
      },
      function percentPL(r) {
        const bp = r.pick([200, 400, 500, 800, 1000, 1200, 1500, 2000, 2500, 4000, 5000]);
        const pc = r.pick([5, 10, 12, 15, 20, 25, 30, 40, 50]) * (r.next() < 0.3 ? -1 : 1);
        const p = (bp * pc) / 100, sp = bp + p;
        return { q: `A shopkeeper bought a bag for ${ksh(bp)} and sold it for ${ksh(sp)}. Find the percentage ${pc > 0 ? 'profit' : 'loss'}.`, ans: { type: 'num', value: f(Math.abs(pc)) }, answerText: Math.abs(pc) + '%', unit: '%',
          steps: [pc > 0 ? `Profit = ${sp} − ${bp} = ${p}` : `Loss = ${bp} − ${sp} = ${-p}`, `Percentage = ${Math.abs(p)}/${bp} × 100 = ${Math.abs(pc)}%`] };
      },
      function discount(r) {
        const mp = r.int(4, 60) * 100, pc = r.pick([5, 10, 15, 20, 25, 30]);
        const d = (mp * pc) / 100;
        if (r.next() < 0.5) return { q: `A pair of shoes is marked ${ksh(mp)}. The shop gives a ${pc}% discount. How much does a customer pay?`, ans: { type: 'num', value: f(mp - d) }, answerText: ksh(mp - d), unit: 'KES',
          steps: [`Discount = ${pc}/100 × ${mp} = ${d}`, `Price paid = ${mp} − ${d} = ${mp - d}`] };
        return { q: `A school bag marked ${ksh(mp)} was sold for ${ksh(mp - d)}. What percentage discount was given?`, ans: { type: 'num', value: f(pc) }, answerText: pc + '%', unit: '%',
          steps: [`Discount = ${mp} − ${mp - d} = ${d}`, `Percentage discount = ${d}/${mp} × 100 = ${pc}%`] };
      },
      function commission(r) {
        const sales = r.int(10, 200) * 1000, pc = r.pick([2, 3, 4, 5, 6, 8, 10]);
        const c = (sales * pc) / 100;
        if (r.next() < 0.5) return { q: `A sales agent earns ${pc}% commission on all sales. In one month she sold goods worth ${ksh(sales)}. How much commission did she earn?`, ans: { type: 'num', value: f(c) }, answerText: ksh(c), unit: 'KES',
          steps: [`Commission = ${pc}/100 × ${sales} = ${c}`] };
        const sal = r.int(10, 30) * 1000;
        return { q: `An agent is paid a salary of ${ksh(sal)} plus ${pc}% commission on sales. Find his total earnings in a month when he sold goods worth ${ksh(sales)}.`, ans: { type: 'num', value: f(sal + c) }, answerText: ksh(sal + c), unit: 'KES',
          steps: [`Commission = ${pc}/100 × ${sales} = ${c}`, `Total = ${sal} + ${c} = ${sal + c}`] };
      },
      function bill(r) {
        const items = r.sample([['Sugar (kg)', 160], ['Maize flour (2 kg)', 150], ['Milk (500 ml)', 65], ['Bread (loaf)', 70], ['Cooking oil (1 L)', 320], ['Rice (kg)', 190], ['Eggs (tray)', 450], ['Soap (bar)', 95]], 3).map(([n, p]) => [n, p, r.int(1, 4)]);
        const total = items.reduce((s, [, p, q]) => s + p * q, 0);
        return { q: `Work out the total of this shopping bill:<table class="pv sm"><tr><th>Item</th><th>Qty</th><th>Unit price (KES)</th></tr>${items.map(([n, p, q]) => `<tr><td>${n}</td><td>${q}</td><td>${p}</td></tr>`).join('')}</table>`,
          ans: { type: 'num', value: f(total) }, answerText: ksh(total), unit: 'KES',
          steps: items.map(([n, p, q]) => `${n}: ${q} × ${p} = ${q * p}`).concat([`Total = ${items.map(([, p, q]) => p * q).join(' + ')} = ${total}`]) };
      },
      function postal(r) {
        const g = r.int(5, 1900);
        const row = POSTAL.find(([a, b]) => g >= a && g <= b);
        return { q: `Use this sample table of postal charges to find the cost of posting a letter weighing ${g} g.<table class="pv sm"><tr><th>Mass (g)</th><th>Charge (KES)</th></tr>${POSTAL.map(([a, b, c]) => `<tr><td>${a === 0 ? 'Up to' : a + ' –'} ${b}</td><td>${c}</td></tr>`).join('')}</table>`,
          ans: { type: 'num', value: f(row[2]) }, answerText: ksh(row[2]), unit: 'KES',
          steps: [`${g} g lies in the ${row[0] === 0 ? 'up to ' + row[1] : row[0] + ' – ' + row[1]} g row.`, `Charge = ${ksh(row[2])}`] };
      },
      function mobile(r) {
        const amt = r.int(2, 95) * 100 + r.pick([0, 50]);
        const row = TARIFF.find(([a, b]) => amt >= a && amt <= b);
        return { q: `Using this sample mobile money tariff, how much in total is taken from Atieno's account when she sends ${ksh(amt)}?${tariffTable()}`,
          ans: { type: 'num', value: f(amt + row[2]) }, answerText: ksh(amt + row[2]), unit: 'KES',
          steps: [`${commas(amt)} lies in the ${commas(row[0])} – ${commas(row[1])} row, so the charge is ${row[2]}.`, `Total = ${amt} + ${row[2]} = ${amt + row[2]}`] };
      },
    ],
  });

  /* ============ 4.1 ANGLES ============ */
  function transversalSvg(theta, given, unknown) {
    // positions: 0 upper-above-right,1 upper-above-left,2 upper-below-left,3 upper-below-right, 4-7 same at lower line
    const W = 300, Hh = 170, y1 = 55, y2 = 120;
    const dx = 60 / Math.tan((theta * Math.PI) / 180);
    const cx1 = 150 + (dx * (y2 - y1)) / 120, cx2 = 150 - (dx * (y2 - y1)) / 120;
    const ang = (theta * Math.PI) / 180;
    const posAngle = (p) => { const base = [ang / 2, (Math.PI + ang) / 2, Math.PI + ang / 2, (3 * Math.PI + ang) / 2][p % 4]; return base; };
    const lab = (p, txt, col) => { const cx = p < 4 ? cx1 : cx2, cy = p < 4 ? y1 : y2; const a = posAngle(p); return `<text x="${cx + 22 * Math.cos(a)}" y="${cy - 22 * Math.sin(a) + 4}" font-size="13" font-weight="700" text-anchor="middle" fill="${col}">${txt}</text>`; };
    const tx = 85 / Math.tan(ang);
    let s = `<svg class="fig" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="parallel lines cut by a transversal">`;
    s += `<line x1="20" y1="${y1}" x2="280" y2="${y1}" stroke="currentColor" stroke-width="2"/><line x1="20" y1="${y2}" x2="280" y2="${y2}" stroke="currentColor" stroke-width="2"/>`;
    s += `<path d="M262 ${y1} l-8 -4 m8 4 l-8 4" stroke="currentColor" fill="none"/><path d="M262 ${y2} l-8 -4 m8 4 l-8 4" stroke="currentColor" fill="none"/>`;
    const mx = (cx1 + cx2) / 2, my = (y1 + y2) / 2;
    s += `<line x1="${mx - tx * 1.05}" y1="${my + 85 * 1.05}" x2="${mx + tx * 1.05}" y2="${my - 85 * 1.05}" stroke="currentColor" stroke-width="2"/>`;
    s += lab(given[0], given[1], '#0b7a53') + lab(unknown, 'x', '#c2410c');
    return s + '</svg>';
  }
  add({
    id: 'g7-angles', strand: 'Geometry', sub: '4.1', title: 'Angles',
    lesson: `
<ul><li>Angles on a <b>straight line</b> add up to <b>180°</b>.</li><li>Angles at a <b>point</b> add up to <b>360°</b>.</li>
<li><b>Vertically opposite</b> angles are equal.</li><li>Angles in a <b>triangle</b> add up to <b>180°</b>.</li></ul>
<h4>Parallel lines and a transversal</h4>
<ul><li><b>Corresponding</b> angles (same position at each line) are equal.</li><li><b>Alternate</b> angles (Z shape, opposite sides, between the lines) are equal.</li><li><b>Co-interior</b> angles (C shape, same side, between the lines) add up to 180°.</li></ul>
<h4>Polygons</h4>
<p>Sum of interior angles of an n-sided polygon = (n − 2) × 180°. In a <b>regular</b> polygon each exterior angle = 360° ÷ n and each interior angle = 180° − exterior angle.</p>
<div class="ex"><b>Example:</b> regular hexagon (n = 6)<pre>Sum = (6 − 2) × 180 = 720°
Exterior = 360 ÷ 6 = 60°
Interior = 180 − 60 = 120°</pre></div>`,
    gens: [
      function line(r) {
        const k = r.int(2, 3);
        const parts = Array.from({ length: k - 1 }, () => r.int(15, 70));
        const s = parts.reduce((a, b) => a + b, 0);
        if (s >= 170) return line(r);
        const x = 180 - s;
        const point = r.next() < 0.4;
        if (point) {
          const ps = parts.concat([r.int(40, 100)]); const sp = ps.reduce((a, b) => a + b, 0); const y = 360 - sp;
          if (y <= 0) return line(r);
          return { q: `Angles at a point are ${ps.map((p) => p + '°').join(', ')} and x. Find x.`, ans: { type: 'num', value: f(y) }, answerText: y + '°', unit: '°',
            steps: [`Angles at a point add up to 360°.`, `x = 360 − (${ps.join(' + ')}) = 360 − ${sp} = ${y}°`] };
        }
        return { q: `Angles on a straight line are ${parts.map((p) => p + '°').join(', ')} and x. Find x.`, ans: { type: 'num', value: f(x) }, answerText: x + '°', unit: '°',
          steps: [`Angles on a straight line add up to 180°.`, `x = 180 − ${parts.length > 1 ? '(' + parts.join(' + ') + ')' : parts[0]} = ${x}°`] };
      },
      function transversal(r) {
        const theta = r.int(35, 75);
        const g = r.int(0, 7);
        let u; do u = r.int(0, 7); while (u === g);
        const val = (p) => ([0, 2].includes(p % 4) ? theta : 180 - theta);
        const relName = () => {
          if (Math.floor(g / 4) === Math.floor(u / 4)) return (g % 4 + 2) % 4 === u % 4 ? 'vertically opposite angles are equal' : 'angles on a straight line add up to 180°';
          if (g % 4 === u % 4) return 'corresponding angles are equal';
          const interior = (p) => (p < 4 ? p % 4 >= 2 : p % 4 <= 1);
          if (interior(g) && interior(u)) return val(g) === val(u) ? 'alternate angles are equal' : 'co-interior angles add up to 180°';
          return val(g) === val(u) ? 'the angles are equal (use vertically opposite and corresponding angles)' : 'the angles add up to 180° (use a straight line and corresponding angles)';
        };
        const x = val(u);
        return { q: `The two lines marked with arrows are parallel. Find the angle marked x.${transversalSvg(theta, [g, val(g) + '°'], u)}`, ans: { type: 'num', value: f(x) }, answerText: x + '°', unit: '°',
          steps: [`Reason: ${relName()}.`, val(g) === x ? `x = ${x}°` : `x = 180 − ${val(g)} = ${x}°`] };
      },
      function triangle(r) {
        const a = r.int(20, 100), b = r.int(20, 150 - a);
        const c = 180 - a - b;
        if (r.next() < 0.6) return { q: `Two angles of a triangle are ${a}° and ${b}°. Find the third angle.`, ans: { type: 'num', value: f(c) }, answerText: c + '°', unit: '°',
          steps: [`Angles in a triangle add up to 180°.`, `Third angle = 180 − (${a} + ${b}) = 180 − ${a + b} = ${c}°`] };
        const base = r.int(25, 80), apex = 180 - 2 * base;
        return { q: `An isosceles triangle has two equal base angles of ${base}° each. Find the third angle.`, ans: { type: 'num', value: f(apex) }, answerText: apex + '°', unit: '°',
          steps: [`Third angle = 180 − 2 × ${base} = 180 − ${2 * base} = ${apex}°`] };
      },
      function polygon(r) {
        const [n, name] = r.pick([[5, 'pentagon'], [6, 'hexagon'], [8, 'octagon'], [9, 'nonagon'], [10, 'decagon'], [12, 'dodecagon (12 sides)']]);
        const t = r.int(0, 2);
        if (t === 0) return { q: `Find the sum of the interior angles of a ${name}.`, ans: { type: 'num', value: f((n - 2) * 180) }, answerText: (n - 2) * 180 + '°', unit: '°',
          steps: [`Sum = (n − 2) × 180 with n = ${n}`, `Sum = (${n} − 2) × 180 = ${(n - 2) * 180}°`] };
        if (t === 1) return { q: `Find the size of each exterior angle of a regular ${name}.`, ans: { type: 'num', value: f(360, n) }, answerText: M(f(360, n)) + '°', unit: '°',
          steps: [`Exterior angle = 360 ÷ ${n} = ${M(f(360, n))}°`] };
        const ext = f(360, n), int = f(180).sub(ext);
        return { q: `Find the size of each interior angle of a regular ${name}.`, ans: { type: 'num', value: int }, answerText: M(int) + '°', unit: '°',
          steps: [`Exterior angle = 360 ÷ ${n} = ${M(ext)}°`, `Interior angle = 180 − ${M(ext)} = ${M(int)}°`] };
      },
    ],
  });

  /* ============ 4.2 GEOMETRICAL CONSTRUCTIONS ============ */
  const r2 = (x) => Math.round(x * 10) / 10;
  add({
    id: 'g7-constructions', strand: 'Geometry', sub: '4.2', title: 'Geometrical Constructions',
    lesson: `
<p>You need a <b>ruler</b>, a <b>pair of compasses</b>, a <b>sharp pencil</b> and a <b>protractor</b> (for measuring only).</p>
<h4>Bisecting an angle</h4><ol><li>With the compass point on the vertex, draw an arc cutting both arms.</li><li>From each of those two points draw arcs of the <b>same radius</b> that cross.</li><li>Join the vertex to the crossing point. This line cuts the angle in half.</li></ol>
<h4>Constructing 60°</h4><ol><li>Draw a line and mark point A.</li><li>Draw an arc centred at A cutting the line at B.</li><li>With the <b>same radius</b>, centre B, draw an arc cutting the first arc at C. Angle CAB = 60° (triangle ABC is equilateral).</li></ol>
<p>Bisect 60° to get <b>30°</b>; bisect 90° to get <b>45°</b>. 90° comes from bisecting a straight angle (180°), and 120° is two 60° angles side by side.</p>
<h4>Constructing triangles</h4><p>Draw the longest given side first, then use the compasses for the other sides or construct the given angles at each end.</p>
<p class="tip">Leave all your construction arcs showing — they are your working! Take a clear photo or sketch the main steps in the sketch pad.</p>`,
    gens: [
      function facts(r) {
        const bank = [
          ['To construct an angle of 60°, the two arcs must be drawn with…', 'the same radius', ['different radii', 'a protractor', 'a radius of exactly 6 cm']],
          ['Bisecting an angle of 90° gives an angle of…', '45°', ['30°', '60°', '180°']],
          ['Bisecting an angle of 60° gives an angle of…', '30°', ['15°', '45°', '120°']],
          ['An angle of 120° can be constructed by…', 'constructing two 60° angles next to each other', ['bisecting 60°', 'bisecting 90°', 'adding 90° and 45°']],
          ['When constructing a triangle given three sides, which tool marks off the second and third sides?', 'a pair of compasses', ['a protractor', 'a set square only', 'a calculator']],
          ['A line that cuts an angle into two equal parts is called…', 'an angle bisector', ['a perpendicular', 'a diameter', 'a transversal']],
          ['An angle of 90° can be constructed by…', 'bisecting a straight angle (180°)', ['bisecting 60°', 'doubling 30°', 'measuring with a ruler']],
        ];
        const [q, right, wrong] = r.pick(bank);
        return { q, ans: mcq(r, right, wrong), answerText: right, steps: [`Answer: ${right}.`] };
      },
      function sas(r) {
        const b = r.int(5, 9), c = r.int(5, 9), A = r.pick([30, 45, 60, 90, 120]);
        const a = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos((A * Math.PI) / 180));
        const v = r2(a);
        return { q: `Using a ruler and a pair of compasses only, construct triangle ABC in which AB = ${c} cm, AC = ${b} cm and angle BAC = ${A}°. Measure the length of BC.<br><small>Do the construction on paper (or the sketch pad), then type your measurement. Answers within 0.2 cm are accepted.</small>`,
          ans: { type: 'num', value: v, tol: 0.2 }, answerText: `BC ≈ ${v} cm`, unit: 'cm', needsSketch: true,
          steps: [`Draw AB = ${c} cm.`, `At A construct an angle of ${A}°${A === 45 ? ' (bisect 90°)' : A === 30 ? ' (bisect 60°)' : A === 120 ? ' (two 60° angles)' : ''}.`, `On that arm mark C so that AC = ${b} cm using the compasses.`, `Join B to C and measure: BC ≈ ${v} cm`] };
      },
      function sss(r) {
        let a, b, c; do { a = r.int(4, 10); b = r.int(4, 10); c = r.int(4, 10); } while (a + b <= c || a + c <= b || b + c <= a);
        const C = (Math.acos((a * a + b * b - c * c) / (2 * a * b)) * 180) / Math.PI;
        const v = Math.round(C);
        return { q: `Construct triangle PQR with PQ = ${c} cm, QR = ${a} cm and PR = ${b} cm. Measure angle PRQ.<br><small>Answers within 2° are accepted.</small>`,
          ans: { type: 'num', value: v, tol: 2 }, answerText: `angle PRQ ≈ ${v}°`, unit: '°', needsSketch: true,
          steps: [`Draw QR = ${a} cm.`, `With centre Q and radius ${c} cm draw an arc.`, `With centre R and radius ${b} cm draw an arc cutting the first one at P.`, `Join P to Q and P to R. Measure angle PRQ ≈ ${v}°`] };
      },
    ],
  });

  /* ============ 5.1 DATA HANDLING ============ */
  add({
    id: 'g7-data', strand: 'Data Handling and Probability', sub: '5.1', title: 'Data Handling',
    lesson: `
<p><b>Data</b> is information collected, for example the shoe sizes of learners in a class.</p>
<h4>Frequency tables</h4><p>Use <b>tally marks</b> (bundles of five: <code>||||</code> with a line across) to count how many times each value appears. The count is the <b>frequency</b>.</p>
<h4>Pictographs</h4><p>Pictures stand for a number of items. Always read the <b>key</b>: if one symbol = 10 learners, half a symbol = 5.</p>
<h4>Bar graphs</h4><p>Bars of equal width; the height shows the frequency. Choose a scale so the largest value fits.</p>
<h4>Pie charts</h4>
<p class="big">angle of a sector = (part ÷ total) × 360°</p>
<div class="ex"><b>Example:</b> 9 of 36 learners walk to school.<pre>angle = 9/36 × 360 = 90°</pre></div>`,
    gens: [
      function frequency(r) {
        const vals = Array.from({ length: 24 }, () => r.int(3, 8));
        const target = r.pick(vals);
        const n = vals.filter((v) => v === target).length;
        return { q: `These are the shoe sizes of 24 learners:<br><code class="data">${vals.join(', ')}</code><br>How many learners wear size ${target}?`, ans: { type: 'num', value: f(n) }, answerText: String(n),
          steps: [`Tally every ${target} in the list.`, `Frequency of size ${target} = ${n}`] };
      },
      function pictograph(r) {
        const key = r.pick([2, 4, 5, 10]);
        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
        const counts = days.map(() => r.int(1, 8) + (key % 2 === 0 && r.next() < 0.4 ? 0.5 : 0));
        const i = r.int(0, 4);
        const sym = (c) => '<span class="pict">' + '●'.repeat(Math.floor(c)) + (c % 1 ? '◐' : '') + '</span>';
        const v = counts[i] * key;
        return { q: `The pictograph shows bottles collected for recycling. Key: ● = ${key} bottles, ◐ = ${key / 2} bottles.<table class="pv sm">${days.map((d, j) => `<tr><td>${d}</td><td style="text-align:left">${sym(counts[j])}</td></tr>`).join('')}</table>How many bottles were collected on ${days[i]}?`,
          ans: { type: 'num', value: f(v) }, answerText: String(v),
          steps: [`${days[i]} has ${M(F.fromDecimal(counts[i]))} symbols.`, `${M(F.fromDecimal(counts[i]))} × ${key} = ${v}`] };
      },
      function barRead(r) {
        const labels = r.pick([['Maize', 'Beans', 'Rice', 'Ugali', 'Chapati'], ['Football', 'Netball', 'Athletics', 'Volleyball', 'Chess']]);
        const data = labels.map((l) => [l, r.int(1, 9) * 2]);
        const i = r.int(0, 4); let j; do j = r.int(0, 4); while (j === i);
        const d = Math.abs(data[i][1] - data[j][1]);
        if (d === 0) return barRead(r);
        return { q: `The bar graph shows learners’ favourite ${labels[0] === 'Maize' ? 'foods' : 'games'}.${barChart(data, { step: 2, yLabel: 'Learners' })}How many more learners chose ${data[i][1] > data[j][1] ? data[i][0] : data[j][0]} than ${data[i][1] > data[j][1] ? data[j][0] : data[i][0]}?`,
          ans: { type: 'num', value: f(d) }, answerText: String(d),
          steps: [`${data[i][0]} = ${data[i][1]}, ${data[j][0]} = ${data[j][1]}`, `Difference = ${Math.max(data[i][1], data[j][1])} − ${Math.min(data[i][1], data[j][1])} = ${d}`] };
      },
      function pie(r) {
        const total = r.pick([24, 30, 36, 40, 45, 60, 72, 90]);
        const ok = []; for (let p = 1; p < total; p++) if ((p * 360) % total === 0) ok.push(p);
        const part = r.pick(ok);
        const ang = (part * 360) / total;
        const what = r.pick(['walk to school', 'come by bus', 'cycle to school', 'come by matatu']);
        return { q: `In a class of ${total} learners, ${part} ${what}. In a pie chart of how the class travels, what angle would this sector have?`, ans: { type: 'num', value: f(ang) }, answerText: ang + '°', unit: '°',
          steps: [`angle = ${part}/${total} × 360 = ${ang}°`] };
      },
    ],
  });
})(typeof window !== 'undefined' ? window : globalThis);

/* Grade 8 Mathematics — topics follow the KICD Junior School Grade 8 curriculum design (2024). */
(function (G) {
  'use strict';
  const H = G.H;
  const { F, gcd, lcm, commas, fmtNum, roundDp, toDp, isPrime } = H;
  const { f, M, ksh, MINUS, neg, sgn, mcq, ex, barChart, lineGraph, grid } = H.G;
  const add = (t) => H.addTopic(Object.assign({ grade: 8 }, t));
  const randFrac = (r, maxD = 10) => { const d = r.int(2, maxD); const n = r.int(1, d - 1); return f(n, d); };
  const D = (x) => (x instanceof F ? x.decimal() || x.mixed() : fmtNum(x));

  /* ============ 1.1 INTEGERS ============ */
  add({
    id: 'g8-integers', strand: 'Numbers', sub: '1.1', title: 'Integers',
    lesson: `
<p><b>Integers</b> are whole numbers and their negatives: …, −3, −2, −1, 0, 1, 2, 3, …</p>
<h4>Adding and subtracting</h4>
<ul><li>Adding a negative is the same as subtracting: 5 + (−8) = 5 − 8 = −3</li><li>Subtracting a negative is the same as adding: 4 − (−6) = 4 + 6 = 10</li></ul>
<h4>Multiplying and dividing</h4>
<table class="pv"><tr><th>Signs</th><th>Result</th></tr><tr><td>(+) × (+) or (−) × (−)</td><td>positive</td></tr><tr><td>(+) × (−) or (−) × (+)</td><td>negative</td></tr></table>
<p>The same rules work for division: (−24) ÷ (−6) = 4, &nbsp; 18 ÷ (−3) = −6.</p>
<div class="ex"><b>Example:</b> −7 + 12 − (−5)<pre>= 5 − (−5)
= 5 + 5
= 10</pre></div>`,
    gens: [
      function addSub(r) {
        const a = r.nz(-20, 20), b = r.nz(-20, 20), c = r.nz(-20, 20);
        const o1 = r.pick(['+', '−']), o2 = r.pick(['+', '−']);
        const ab = o1 === '+' ? a + b : a - b, v = o2 === '+' ? ab + c : ab - c;
        return { q: `Work out: ${sgn(a)} ${o1} ${neg(b)} ${o2} ${neg(c)}`, ans: { type: 'num', value: f(v) }, answerText: sgn(v),
          steps: [`${sgn(a)} ${o1} ${neg(b)} = ${sgn(ab)}`, `${sgn(ab)} ${o2} ${neg(c)} = ${sgn(v)}`] };
      },
      function mulDiv(r) {
        const a = r.nz(-12, 12), b = r.nz(-9, 9), c = r.pick([-1, 1]) * r.pick([1, 2, 3, 4, 6]);
        const p = a * b;
        if (p % c !== 0) return mulDiv(r);
        const v = p / c;
        return { q: `Work out: ${neg(a)} × ${neg(b)} ÷ ${neg(c)}`, ans: { type: 'num', value: f(v) }, answerText: sgn(v),
          steps: [`${neg(a)} × ${neg(b)} = ${sgn(p)}`, `${neg(p)} ÷ ${neg(c)} = ${sgn(v)}`] };
      },
      function combined(r) {
        const a = r.nz(-10, 10), b = r.nz(-6, 6), c = r.nz(-6, 6), d = r.nz(-20, 20);
        const v = a + b * c - d;
        return { q: `Work out: ${sgn(a)} + ${neg(b)} × ${neg(c)} − ${neg(d)}`, ans: { type: 'num', value: f(v) }, answerText: sgn(v),
          steps: [`Multiply first: ${neg(b)} × ${neg(c)} = ${sgn(b * c)}`, `${sgn(a)} + ${neg(b * c)} − ${neg(d)} = ${sgn(v)}`] };
      },
      function realLife(r) {
        const t = r.int(0, 1);
        if (t === 0) { const start = r.int(-5, 18), fall = r.int(6, 25), rise = r.int(2, 15); const v = start - fall + rise; return { q: `At 6 p.m. the temperature on a mountain was ${sgn(start)} °C. By midnight it had fallen by ${fall} °C, and by 9 a.m. it had risen by ${rise} °C. What was the temperature at 9 a.m.?`, ans: { type: 'num', value: f(v) }, answerText: sgn(v) + ' °C', unit: '°C', steps: [`${sgn(start)} − ${fall} + ${rise} = ${sgn(v)} °C`] }; }
        const bal = r.int(5, 50) * 100, w = r.int(6, 90) * 100, d = r.int(1, 40) * 100; const v = bal - w + d;
        return { q: `A school account had ${ksh(bal)}. A payment of ${ksh(w)} was made and then ${ksh(d)} was deposited. What is the balance? (A negative answer means the account is overdrawn.)`, ans: { type: 'num', value: f(v) }, answerText: (v < 0 ? MINUS : '') + ksh(Math.abs(v)), unit: 'KES',
          steps: [`${bal} − ${w} + ${d} = ${v}`] };
      },
    ],
  });

  /* ============ 1.2 FRACTIONS ============ */
  add({
    id: 'g8-fractions', strand: 'Numbers', sub: '1.2', title: 'Fractions',
    lesson: `
<p>In Grade 8 you combine all four operations on fractions. Follow <b>BODMAS</b>: Brackets, Of, Division and Multiplication, Addition and Subtraction.</p>
<div class="ex"><b>Example:</b> 1/2 + 2/3 × 3/4<pre>Multiply first: 2/3 × 3/4 = 6/12 = 1/2
1/2 + 1/2 = 1</pre></div>
<div class="ex"><b>Example:</b> (3/4 − 1/3) ÷ 5/6<pre>Brackets: 3/4 − 1/3 = 9/12 − 4/12 = 5/12
5/12 ÷ 5/6 = 5/12 × 6/5 = 30/60 = 1/2</pre></div>
<p><b>“Of” means multiply</b>: 2/3 of 3/4 = 2/3 × 3/4 = 1/2.</p>
<p class="tip">Word problems: after spending a fraction, the <b>remainder</b> is 1 minus that fraction.</p>`,
    gens: [
      function addMul(r) {
        const a = randFrac(r), b = randFrac(r), c = randFrac(r);
        const bc = b.mul(c), v = a.add(bc);
        return { q: `Work out and simplify: &nbsp; ${a} + ${b} × ${c}`, ans: { type: 'num', value: v, simplest: true }, answerText: v.mixed(),
          steps: [`Multiply first: ${b} × ${c} = ${bc}`, `${a} + ${bc} = ${v.mixed()}`] };
      },
      function bracketDiv(r) {
        let a, b; do { a = randFrac(r); b = randFrac(r); } while (a.cmp(b) <= 0);
        const c = randFrac(r);
        const d = a.sub(b), v = d.div(c);
        return { q: `Work out and simplify: &nbsp; (${a} − ${b}) ÷ ${c}`, ans: { type: 'num', value: v, simplest: true }, answerText: v.mixed(),
          steps: [`Brackets: ${a} − ${b} = ${d}`, `${d} ÷ ${c} = ${d} × ${c.d}/${c.n} = ${v.mixed()}`] };
      },
      function ofOp(r) {
        const a = randFrac(r, 6), b = randFrac(r, 8), c = randFrac(r, 6);
        const ab = a.mul(b), v = ab.add(c);
        return { q: `Work out and simplify: &nbsp; ${a} of ${b} + ${c}`, ans: { type: 'num', value: v, simplest: true }, answerText: v.mixed(),
          steps: [`“Of” means multiply: ${a} × ${b} = ${ab}`, `${ab} + ${c} = ${v.mixed()}`] };
      },
      function word(r) {
        const total = r.pick([1200, 2400, 3600, 4800, 6000, 7200]);
        const a = r.pick([f(1, 3), f(1, 4), f(1, 2), f(2, 5), f(1, 6)]), b = r.pick([f(1, 2), f(1, 3), f(1, 4), f(2, 3), f(3, 4)]);
        const spent1 = a.mul(total), rem = f(total).sub(spent1), spent2 = b.mul(rem), left = rem.sub(spent2);
        if (!spent1.isInt() || !spent2.isInt()) return word(r);
        return { q: `Halima had ${ksh(total)}. She spent ${a} of it on books and ${b} of the remainder on a uniform. How much money was left?`, ans: { type: 'num', value: left }, answerText: ksh(M(left)), unit: 'KES',
          steps: [`Books: ${a} × ${total} = ${M(spent1)}`, `Remainder = ${total} − ${M(spent1)} = ${M(rem)}`, `Uniform: ${b} × ${M(rem)} = ${M(spent2)}`, `Left = ${M(rem)} − ${M(spent2)} = ${M(left)}`] };
      },
    ],
  });

  /* ============ 1.3 DECIMALS ============ */
  const TERM_DENS = [2, 4, 5, 8, 10, 20, 25, 40];
  add({
    id: 'g8-decimals', strand: 'Numbers', sub: '1.3', title: 'Decimals',
    lesson: `
<h4>Fractions to decimals</h4><p>Divide the numerator by the denominator: 3/8 = 3 ÷ 8 = 0.375.</p>
<h4>Recurring decimals</h4><p>If the denominator (in simplest form) has a prime factor other than 2 or 5, the decimal never ends and repeats: 1/3 = 0.333…, 3/11 = 0.2727… We put a dot over the repeating digit(s).</p>
<div class="ex"><b>Recurring decimal to fraction:</b> 0.2727…<pre>Let r = 0.2727…
100r = 27.2727…
100r − r = 27
99r = 27
r = 27/99 = 3/11</pre></div>
<h4>Rounding</h4><p><b>Decimal places</b> count digits after the point: 3.14159 to 2 d.p. is 3.14.<br><b>Significant figures</b> count from the first non-zero digit: 0.004567 to 2 s.f. is 0.0046; 48,362 to 2 s.f. is 48,000.</p>
<h4>Standard form</h4><p>Write a number as A × 10ⁿ where 1 ≤ A &lt; 10: 345,000 = 3.45 × 10⁵; 0.00042 = 4.2 × 10⁻⁴.</p>
<p class="tip">Type standard form like <code>3.45 x 10^5</code>.</p>`,
    gens: [
      function fracToDec(r) {
        const d = r.pick(TERM_DENS); let n; do n = r.int(1, d - 1); while (gcd(n, d) !== 1);
        const v = f(n, d);
        return { q: `Convert ${n}/${d} to a decimal.`, ans: { type: 'num', value: v }, answerText: v.decimal(),
          steps: [`${n}/${d} = ${n} ÷ ${d} = ${v.decimal()}`] };
      },
      function identifyRecurring(r) {
        const rec = r.pick([[1, 3], [2, 3], [1, 6], [5, 6], [1, 7], [2, 9], [4, 9], [1, 11], [5, 12], [7, 15]]);
        const terms = r.sample([[1, 4], [3, 8], [2, 5], [7, 20], [9, 25], [3, 16], [1, 8], [7, 10]], 3);
        const s = (x) => x[0] + '/' + x[1];
        return { q: `Which fraction gives a <b>recurring</b> decimal?`, ans: mcq(r, s(rec), terms.map(s)), answerText: s(rec),
          steps: [`A fraction in simplest form gives a terminating decimal only if its denominator has no prime factors other than 2 and 5.`, `${rec[1]} has a prime factor other than 2 or 5, so ${s(rec)} recurs.`] };
      },
      function recurToFrac(r) {
        const t = r.int(0, 1);
        if (t === 0) {
          const a = r.int(1, 8); const v = f(a, 9);
          return { q: `Express the recurring decimal 0.${String(a).repeat(4)}… as a fraction in its simplest form.`, ans: { type: 'num', value: v, simplest: true }, answerText: String(v),
            ctx: { kind: 'equation', sol: { r: v }, letters: ['r'] },
            steps: [`Let r = 0.${String(a).repeat(3)}…`, `10r = ${a}.${String(a).repeat(3)}…`, `10r − r = ${a}`, `9r = ${a}`, `r = ${a}/9`, `r = ${v}`] };
        }
        let ab; do ab = r.int(1, 98); while (ab % 11 === 0);
        const v = f(ab, 99); const dd = String(ab).padStart(2, '0');
        return { q: `Express the recurring decimal 0.${dd.repeat(3)}… as a fraction in its simplest form.`, ans: { type: 'num', value: v, simplest: true }, answerText: String(v),
          ctx: { kind: 'equation', sol: { r: v }, letters: ['r'] },
          steps: [`Let r = 0.${dd.repeat(2)}…`, `100r = ${ab}.${dd.repeat(2)}…`, `100r − r = ${ab}`, `99r = ${ab}`, `r = ${ab}/99`, `r = ${v}`] };
      },
      function roundDpSf(r) {
        if (r.next() < 0.5) {
          const x = r.int(100000, 9999999) / 10000; const dp = r.int(1, 3);
          const R = toDp(x, dp);
          return { q: `Round ${fmtNum(x)} to ${dp} decimal place${dp > 1 ? 's' : ''}.`, ans: { type: 'num', value: F.fromDecimal(R) }, answerText: R,
            steps: [`Look at the digit in decimal place ${dp + 1}: ${String(x.toFixed(4)).split('.')[1][dp]}`, `${fmtNum(x)} ≈ ${R}`] };
        }
        const big = r.next() < 0.5;
        const sf = r.int(1, 3);
        const x = big ? r.int(1000, 999999) : r.int(1000, 99999) / Math.pow(10, r.int(5, 7));
        const mag = Math.floor(Math.log10(Math.abs(x)));
        const k = sf - 1 - mag;
        const R = k >= 0 ? roundDp(x, k) : Math.round(x / Math.pow(10, -k)) * Math.pow(10, -k);
        const txt = k > 0 ? R.toFixed(k) : String(R);
        return { q: `Write ${big ? commas(x) : fmtNum(x)} correct to ${sf} significant figure${sf > 1 ? 's' : ''}.`, ans: { type: 'num', value: F.fromDecimal(txt) }, answerText: big ? commas(txt) : txt,
          steps: [`Start counting at the first non-zero digit and keep ${sf} digit${sf > 1 ? 's' : ''}; look at the next digit to decide whether to round up.`, `${fmtNum(x)} ≈ ${txt}`] };
      },
      function standardForm(r) {
        const big = r.next() < 0.55;
        const sig = r.int(11, 999);
        const sd = String(sig).replace(/0+$/, '');
        const A = F.fromDecimal(sd[0] + (sd.length > 1 ? '.' + sd.slice(1) : ''));
        const n = big ? r.int(3, 8) : -r.int(2, 6);
        const v = A.mul(f(10).pow(n));
        const plainTxt = big ? commas(v.decimal()) : v.decimal();
        return { q: `Write ${plainTxt} in standard form.`, ans: { type: 'stdform', value: v }, answerText: `${A.decimal()} × 10^${n}`, inputHint: 'e.g. 3.4 x 10^5',
          steps: [`Move the decimal point so there is one non-zero digit in front of it: ${A.decimal()}`, `The point moved ${Math.abs(n)} place${Math.abs(n) > 1 ? 's' : ''} ${big ? 'left, so the power is positive' : 'right, so the power is negative'}.`, `${plainTxt.replace(/,/g, '')} = ${A.decimal()} × 10^${n}`] };
      },
      function combined(r) {
        const a = F.fromDecimal((r.int(11, 99) / 10).toFixed(1)), b = F.fromDecimal((r.int(1, 9) / 10).toFixed(1));
        const c = F.fromDecimal((r.int(2, 9) / 10).toFixed(1)), q = r.int(2, 30);
        const d = c.mul(q);
        const v = a.mul(b).add(f(q));
        return { q: `Work out: ${a.decimal()} × ${b.decimal()} + ${d.decimal()} ÷ ${c.decimal()}`, ans: { type: 'num', value: v }, answerText: v.decimal(),
          steps: [`${a.decimal()} × ${b.decimal()} = ${a.mul(b).decimal()}`, `${d.decimal()} ÷ ${c.decimal()} = ${q}`, `${a.mul(b).decimal()} + ${q} = ${v.decimal()}`] };
      },
    ],
  });

  /* ============ 1.4 SQUARES AND SQUARE ROOTS ============ */
  add({
    id: 'g8-squares', strand: 'Numbers', sub: '1.4', title: 'Squares and Square Roots',
    lesson: `
<h4>Squares of decimals</h4><p>Square the digits, then double the number of decimal places: 0.13² = 0.0169 (13² = 169; 2 + 2 = 4 places).</p>
<h4>Square roots of decimals</h4><p>Halve the number of decimal places (it must be even): √0.0144 = 0.12 because 0.12 × 0.12 = 0.0144. &nbsp; √6.25 = 2.5.</p>
<h4>Combined operations</h4>
<div class="ex"><b>Example:</b> √144 × 0.5² − 3²<pre>√144 = 12
0.5^2 = 0.25
12 × 0.25 − 9 = 3 − 9 = −6</pre></div>
<p class="tip">You may also use a calculator or square tables to check — but show the steps.</p>`,
    gens: [
      function squareDec(r) {
        const n = r.int(2, 40); if (n % 10 === 0) return squareDec(r);
        const dp = n < 10 ? r.int(1, 2) : 1;
        const x = F.fromDecimal((n / Math.pow(10, dp)).toFixed(dp));
        const v = x.mul(x);
        return { q: `Work out ${x.decimal()}².`, ans: { type: 'num', value: v }, answerText: v.decimal(),
          steps: [`${n}² = ${n * n}`, `Decimal places: ${dp} + ${dp} = ${2 * dp}`, `${x.decimal()}² = ${x.decimal()} × ${x.decimal()} = ${v.decimal()}`] };
      },
      function rootDec(r) {
        const n = r.int(11, 30); if (n % 10 === 0) return rootDec(r);
        const dp = r.int(1, 2);
        const root = F.fromDecimal((n / Math.pow(10, dp)).toFixed(dp));
        const sq = root.mul(root);
        return { q: `Find √${sq.decimal()}.`, ans: { type: 'num', value: root }, answerText: root.decimal(),
          steps: [`√${n * n} = ${n}`, `${sq.decimal()} has ${2 * dp} decimal places, so the root has ${dp}.`, `√${sq.decimal()} = ${root.decimal()}`, `Check: ${root.decimal()} × ${root.decimal()} = ${sq.decimal()}`] };
      },
      function combinedSq(r) {
        const a = r.int(4, 15), b = F.fromDecimal(r.pick(['0.5', '0.2', '1.5', '0.4', '2.5'])), c = r.int(2, 9);
        const v = f(a).mul(b.mul(b)).sub(c * c);
        return { q: `Work out: √${a * a} × ${b.decimal()}² − ${c}²`, ans: { type: 'num', value: v }, answerText: v.decimal(),
          steps: [`√${a * a} = ${a}`, `${b.decimal()}^2 = ${b.mul(b).decimal()}`, `${c}^2 = ${c * c}`, `${a} × ${b.mul(b).decimal()} − ${c * c} = ${v.decimal()}`] };
      },
    ],
  });

  /* ============ 1.5 RATES, RATIO, PROPORTIONS AND PERCENTAGES ============ */
  add({
    id: 'g8-ratio', strand: 'Numbers', sub: '1.5', title: 'Rates, Ratio, Proportion and Percentages',
    lesson: `
<h4>Rates</h4><p>A rate compares two different quantities: shillings per kilogram, litres per kilometre, words per minute.</p>
<h4>Ratio</h4><p>A ratio compares quantities of the same kind. Write it in simplest form: 12 : 18 = 2 : 3. A fraction like 3/5 can be written as the ratio 3 : 5.</p>
<div class="ex"><b>Sharing:</b> share KES 3,600 in the ratio 2 : 3 : 4<pre>Total parts = 2 + 3 + 4 = 9
Largest share = 4/9 × 3600 = 1600</pre></div>
<p><b>Increase in a ratio</b> a : b means multiply by a/b: increase 240 in the ratio 5 : 4 → 240 × 5/4 = 300.</p>
<h4>Proportion</h4><p><b>Direct:</b> more items → more cost. <b>Inverse:</b> more workers → fewer days (the product stays the same).</p>
<h4>Percentage change</h4><p class="big">% change = change ÷ original × 100</p>`,
    gens: [
      function rate(r) {
        const t = r.int(0, 2);
        if (t === 0) { const per = r.int(40, 400), q = r.int(2, 12); return { q: `${q} kg of beans cost ${ksh(per * q)}. What is the rate in shillings per kilogram?`, ans: { type: 'num', value: f(per) }, answerText: ksh(per) + ' per kg', unit: 'KES/kg', steps: [`Rate = ${per * q} ÷ ${q} = ${per}`] }; }
        if (t === 1) { const km = r.int(8, 20), L = r.int(5, 40); return { q: `A car uses 1 litre of fuel for every ${km} km. How many kilometres can it travel on ${L} litres?`, ans: { type: 'num', value: f(km * L) }, answerText: km * L + ' km', unit: 'km', steps: [`Distance = ${km} × ${L} = ${km * L} km`] }; }
        const wage = r.int(10, 60) * 10, h = r.int(3, 9);
        return { q: `A worker is paid ${ksh(wage)} per hour. How much does she earn for ${h} hours?`, ans: { type: 'num', value: f(wage * h) }, answerText: ksh(wage * h), unit: 'KES', steps: [`Pay = ${wage} × ${h} = ${wage * h}`] };
      },
      function simplestRatio(r) {
        let a, b; do { a = r.int(1, 9); b = r.int(1, 9); } while (gcd(a, b) !== 1 || a === b);
        const k = r.int(2, 12);
        if (r.next() < 0.5) return { q: `Write the ratio ${a * k} : ${b * k} in its simplest form.`, ans: { type: 'ratio', parts: [a, b] }, answerText: `${a} : ${b}`, inputHint: 'e.g. 2 : 3',
          steps: [`GCD of ${a * k} and ${b * k} is ${k}.`, `${a * k} ÷ ${k} = ${a}`, `${b * k} ÷ ${k} = ${b}`, `Ratio = ${a} : ${b}`] };
        return { q: `Wanjiru’s savings are ${a}/${b} of Otieno’s savings. Write the ratio of Wanjiru’s savings to Otieno’s savings.`, ans: { type: 'ratio', parts: [a, b] }, answerText: `${a} : ${b}`, inputHint: 'e.g. 2 : 3',
          steps: [`W/O = ${a}/${b}`, `So W : O = ${a} : ${b}`] };
      },
      function compareRatio(r) {
        let a, b, c, d; do { a = r.int(1, 9); b = r.int(2, 9); c = r.int(1, 9); d = r.int(2, 9); } while (a * d === b * c || gcd(a, b) !== 1 || gcd(c, d) !== 1);
        const L = lcm(b, d);
        const big = a * d > b * c ? `${a} : ${b}` : `${c} : ${d}`;
        return { q: `Which ratio is greater: ${a} : ${b} or ${c} : ${d}?`, ans: mcq(r, big, [big === `${a} : ${b}` ? `${c} : ${d}` : `${a} : ${b}`, 'They are equal']), answerText: big,
          steps: [`Write as fractions with the same denominator ${L}.`, `${a}/${b} = ${(a * L) / b}/${L}`, `${c}/${d} = ${(c * L) / d}/${L}`, `The greater ratio is ${big}.`] };
      },
      function share(r) {
        const parts = r.next() < 0.5 ? [r.int(1, 5), r.int(1, 5)] : [r.int(1, 4), r.int(1, 4), r.int(1, 5)];
        const T = parts.reduce((a, b) => a + b, 0);
        const amount = T * r.int(2, 40) * 50;
        const i = r.int(0, parts.length - 1);
        const names = ['Amina', 'Brian', 'Cheptoo'];
        const v = (parts[i] * amount) / T;
        return { q: `${ksh(amount)} is shared among ${names.slice(0, parts.length).join(parts.length === 2 ? ' and ' : ', ')} in the ratio ${parts.join(' : ')}. How much does ${names[i]} get?`, ans: { type: 'num', value: f(v) }, answerText: ksh(v), unit: 'KES',
          steps: [`Total parts = ${parts.join(' + ')} = ${T}`, `${names[i]}: ${parts[i]}/${T} × ${amount} = ${v}`] };
      },
      function changeRatio(r) {
        let a, b; do { a = r.int(2, 9); b = r.int(2, 9); } while (a === b || gcd(a, b) !== 1);
        const x = b * r.int(5, 60);
        const v = (x * a) / b;
        const inc = a > b;
        return { q: `${inc ? 'Increase' : 'Decrease'} ${x} in the ratio ${a} : ${b}.`, ans: { type: 'num', value: f(v) }, answerText: String(v),
          steps: [`New value = ${x} × ${a}/${b} = ${v}`] };
      },
      function proportion(r) {
        if (r.next() < 0.5) {
          const per = r.int(5, 60) * 10, n1 = r.int(2, 9); let n2; do n2 = r.int(2, 15); while (n2 === n1);
          return { q: `${n1} exercise books cost ${ksh(per * n1)}. How much would ${n2} similar books cost?`, ans: { type: 'num', value: f(per * n2) }, answerText: ksh(per * n2), unit: 'KES',
            steps: [`Cost of 1 book = ${per * n1} ÷ ${n1} = ${per}`, `Cost of ${n2} books = ${per} × ${n2} = ${per * n2}`] };
        }
        const total = r.pick([24, 36, 48, 60, 72, 90, 120]);
        const divs = []; for (let k = 2; k <= 20; k++) if (total % k === 0) divs.push(k);
        const w1 = r.pick(divs); let w2; do w2 = r.pick(divs); while (w2 === w1);
        return { q: `${w1} workers can dig a trench in ${total / w1} days. Working at the same rate, how many days would ${w2} workers take?`, ans: { type: 'num', value: f(total / w2) }, answerText: total / w2 + ' days', unit: 'days',
          steps: [`This is inverse proportion: workers × days stays the same.`, `${w1} × ${total / w1} = ${total} worker-days`, `Days = ${total} ÷ ${w2} = ${total / w2}`] };
      },
      function percentChange(r) {
        const old = r.pick([200, 400, 500, 800, 1000, 1200, 1500, 2000, 2500, 4000]);
        const pc = r.pick([5, 10, 12, 15, 20, 25, 30, 40]) * (r.next() < 0.4 ? -1 : 1);
        const nw = old + (old * pc) / 100;
        if (r.next() < 0.5) return { q: `The price of a book changed from ${ksh(old)} to ${ksh(nw)}. Find the percentage ${pc > 0 ? 'increase' : 'decrease'}.`, ans: { type: 'num', value: f(Math.abs(pc)) }, answerText: Math.abs(pc) + '%', unit: '%',
          steps: [`Change = ${pc > 0 ? nw + ' − ' + old : old + ' − ' + nw} = ${Math.abs(nw - old)}`, `% ${pc > 0 ? 'increase' : 'decrease'} = ${Math.abs(nw - old)}/${old} × 100 = ${Math.abs(pc)}%`] };
        return { q: `A bicycle cost ${ksh(old)}. Its price ${pc > 0 ? 'rose' : 'fell'} by ${Math.abs(pc)}%. What is the new price?`, ans: { type: 'num', value: f(nw) }, answerText: ksh(nw), unit: 'KES',
          steps: [`Change = ${Math.abs(pc)}/100 × ${old} = ${Math.abs(nw - old)}`, `New price = ${old} ${pc > 0 ? '+' : '−'} ${Math.abs(nw - old)} = ${nw}`] };
      },
    ],
  });

  /* ============ 2.1 ALGEBRAIC EXPRESSIONS ============ */
  add({
    id: 'g8-algexp', strand: 'Algebra', sub: '2.1', title: 'Algebraic Expressions',
    lesson: `
<h4>Factorising</h4><p>Find the <b>highest common factor</b> of all the terms (numbers and letters) and take it outside a bracket.</p>
<div class="ex"><pre>6x + 9 = 3(2x + 3)
4xy − 6x = 2x(2y − 3)
5a^2 + 10ab = 5a(a + 2b)</pre>Check by expanding the bracket again.</div>
<h4>Algebraic fractions</h4>
<div class="ex"><pre>x/2 + x/3 = 3x/6 + 2x/6 = 5x/6</pre><pre>6x^2y ÷ 3xy = 2x</pre></div>
<h4>Substitution</h4><p>Replace each letter with its value, then use BODMAS.</p>
<div class="ex"><b>Example:</b> 3a² − 2b when a = 2, b = −3<pre>= 3 × 2^2 − 2 × (−3)
= 12 + 6
= 18</pre></div>`,
    gens: [
      function factorise(r) {
        const [u, v] = r.pick([['x', 'y'], ['a', 'b'], ['m', 'n'], ['p', 'q']]);
        const t = r.int(0, 2);
        let k, A, B, outer, inner, q;
        if (t === 0) { do { k = r.int(2, 9); A = r.int(1, 9); B = r.nz(-9, 9); } while (gcd(A, Math.abs(B)) !== 1); q = ex([[k * A, u], [k * B, '']]); outer = String(k); inner = ex([[A, u], [B, '']]); }
        else if (t === 1) { do { k = r.int(1, 6); A = r.int(1, 9); B = r.nz(-9, 9); } while (gcd(A, Math.abs(B)) !== 1); q = ex([[k * A, u + v], [k * B, u]]); outer = (k === 1 ? '' : k) + u; inner = ex([[A, v], [B, '']]); }
        else { do { k = r.int(1, 6); A = r.int(1, 5); B = r.nz(-9, 9); } while (gcd(A, Math.abs(B)) !== 1); q = ex([[k * A, u + '²'], [k * B, u + v]]); outer = (k === 1 ? '' : k) + u; inner = ex([[A, u], [B, v]]); }
        const ans = `${outer}(${inner})`;
        return { q: `Factorise completely: &nbsp; ${q}`, ans: { type: 'expr', value: ans.replace(/−/g, '-').replace(/²/g, '^2'), form: 'factor' }, answerText: ans,
          ctx: { kind: 'identity', letters: [u, v] },
          steps: [`The highest common factor is ${outer}.`, `${q} = ${ans}`] };
      },
      function algFrac(r) {
        const x = r.pick(['x', 'a', 'y']);
        const t = r.int(0, 1);
        if (t === 0) {
          let a, b, c, d; do { a = r.int(1, 5); b = r.int(2, 7); c = r.int(1, 5); d = r.int(2, 7); } while (b === d || gcd(a, b) !== 1 || gcd(c, d) !== 1);
          const op = r.pick(['+', '−']);
          const v = op === '+' ? f(a, b).add(f(c, d)) : f(a, b).sub(f(c, d));
          if (v.n === 0) return algFrac(r);
          const L = lcm(b, d);
          const term = (n, den) => (n === 1 ? `${x}/${den}` : `${n}${x}/${den}`);
          const q = `${term(a, b)} ${op} ${term(c, d)}`;
          const ansTxt = ex([[v, x]]);
          return { q: `Simplify: &nbsp; ${q}`, ans: { type: 'expr', value: ansTxt.replace(/−/g, '-'), form: 'simplify' }, answerText: ansTxt,
            ctx: { kind: 'identity', letters: [x] },
            steps: [`LCM of ${b} and ${d} is ${L}.`, `${q} = ${(a * L) / b}${x}/${L} ${op} ${(c * L) / d}${x}/${L}`, `= ${ansTxt}`] };
        }
        const [u, v] = r.pick([['x', 'y'], ['a', 'b'], ['m', 'n']]);
        const k = r.int(2, 6), c = r.int(1, 5), p = r.int(1, 2);
        const num = `${k * c}${u}${p === 2 ? '²' : ''}${v}`, den = `${k}${u}${v}`;
        const ansTxt = `${c === 1 ? '' : c}${p === 2 ? u : ''}` || '1';
        return { q: `Simplify: &nbsp; ${num} ÷ ${den}`, ans: { type: 'expr', value: (ansTxt).replace(/−/g, '-'), form: 'simplify' }, answerText: ansTxt,
          ctx: { kind: 'identity', letters: [u, v] },
          steps: [`Divide the numbers: ${k * c} ÷ ${k} = ${c}`, `Cancel the common letters ${u}${v}.`, `${num} ÷ ${den} = ${ansTxt}`] };
      },
      function substitute(r) {
        const a = r.nz(-5, 5), b = r.nz(-6, 6);
        const p = r.int(1, 5), q = r.nz(-5, 5), c = r.int(0, 9);
        const v = p * a * a + q * b + c;
        const expr = ex([[p, 'a²'], [q, 'b'], [c, '']]);
        return { q: `Evaluate &nbsp; ${expr} &nbsp; when a = ${sgn(a)} and b = ${sgn(b)}.`, ans: { type: 'num', value: f(v) }, answerText: sgn(v),
          ctx: { kind: 'identity', letters: ['a', 'b'], vars: { a, b } },
          steps: [`${expr} = ${p === 1 ? '' : p + ' × '}${neg(a)}^2 ${q < 0 ? '−' : '+'} ${Math.abs(q) === 1 ? '' : Math.abs(q) + ' × '}${neg(b)}${c ? ' + ' + c : ''}`, `= ${p * a * a} ${q * b < 0 ? '−' : '+'} ${Math.abs(q * b)}${c ? ' + ' + c : ''}`, `= ${sgn(v)}`] };
      },
    ],
  });

  /* ============ 2.2 LINEAR EQUATIONS (TWO UNKNOWNS) ============ */
  const eqTxt = (a, b, c, u = 'x', v = 'y') => `${ex([[a, u], [b, v]])} = ${sgn(c)}`;
  add({
    id: 'g8-simul', strand: 'Algebra', sub: '2.2', title: 'Linear Equations in Two Unknowns',
    lesson: `
<p>Two equations with two unknowns (simultaneous equations) are both true at the same time. Find the pair of values that fits both.</p>
<h4>Substitution</h4>
<div class="ex"><pre>y = 2x + 1
3x + y = 16
3x + 2x + 1 = 16
5x = 15
x = 3
y = 2 × 3 + 1 = 7</pre></div>
<h4>Elimination</h4><p>Add or subtract the equations to remove one letter (multiply first if needed).</p>
<div class="ex"><pre>x + y = 10
x − y = 4
Add: 2x = 14
x = 7
y = 10 − 7 = 3</pre></div>
<p class="tip">Always check your pair in <b>both</b> equations.</p>`,
    gens: [
      function substitution(r) {
        const x = r.int(-4, 8), m = r.nz(-4, 4), c = r.int(-6, 8), y = m * x + c;
        const a = r.int(1, 5), b = r.nz(-4, 4); const k = a * x + b * y;
        if (a + b * m === 0) return substitution(r);
        const e1 = `y = ${ex([[m, 'x'], [c, '']])}`, e2 = eqTxt(a, b, k);
        return { q: `Solve the simultaneous equations:<br>${e1}<br>${e2}`, ans: { type: 'pair', labels: ['x', 'y'], values: [f(x), f(y)] }, answerText: `x = ${sgn(x)}, y = ${sgn(y)}`,
          ctx: { kind: 'simul', sol: { x: f(x), y: f(y) }, letters: ['x', 'y'] },
          steps: [`Substitute y = ${ex([[m, 'x'], [c, '']])} into ${e2}:`, `${ex([[a, 'x']])} ${b < 0 ? '−' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}(${ex([[m, 'x'], [c, '']])}) = ${sgn(k)}`, `${ex([[a + b * m, 'x'], [b * c, '']])} = ${sgn(k)}`, `${ex([[a + b * m, 'x']])} = ${sgn(k - b * c)}`, `x = ${sgn(x)}`, `y = ${m} × ${neg(x)} + ${neg(c)} = ${sgn(y)}`] };
      },
      function elimination(r) {
        const x = r.int(-5, 9), y = r.int(-5, 9);
        const a = r.int(1, 5), b = r.int(1, 5), d = r.int(1, 5);
        // the second equation has the opposite y-coefficient, so adding eliminates y
        const e1 = [a, b, a * x + b * y], e2 = [d, -b, d * x - b * y];
        if (a + d === 0) return elimination(r);
        return { q: `Solve the simultaneous equations:<br>${eqTxt(...e1)}<br>${eqTxt(...e2)}`, ans: { type: 'pair', labels: ['x', 'y'], values: [f(x), f(y)] }, answerText: `x = ${sgn(x)}, y = ${sgn(y)}`,
          ctx: { kind: 'simul', sol: { x: f(x), y: f(y) }, letters: ['x', 'y'] },
          steps: [`Add the two equations to eliminate y:`, `${ex([[a + d, 'x']])} = ${sgn(e1[2] + e2[2])}`, `x = ${sgn(x)}`, `Substitute into the first equation: ${ex([[a, '']])} × ${neg(x)} + ${b}y = ${sgn(e1[2])}`, `${b}y = ${sgn(e1[2] - a * x)}`, `y = ${sgn(y)}`] };
      },
      function word(r) {
        const p = r.int(2, 9) * 10, bk = r.int(5, 30) * 10;
        const n1 = r.int(1, 5), m1 = r.int(1, 4), n2 = r.int(1, 5), m2 = r.int(1, 4);
        if (n1 * m2 === n2 * m1) return word(r);
        const c1 = n1 * p + m1 * bk, c2 = n2 * p + m2 * bk;
        return { q: `${n1} pen${n1 > 1 ? 's' : ''} and ${m1} book${m1 > 1 ? 's' : ''} cost ${ksh(c1)}. ${n2} pen${n2 > 1 ? 's' : ''} and ${m2} book${m2 > 1 ? 's' : ''} cost ${ksh(c2)}. Let a pen cost p shillings and a book cost b shillings. Find p and b.`,
          ans: { type: 'pair', labels: ['p', 'b'], values: [f(p), f(bk)] }, answerText: `p = ${p}, b = ${bk}`,
          ctx: { kind: 'simul', sol: { p: f(p), b: f(bk) }, letters: ['p', 'b'] },
          steps: [`${ex([[n1, 'p'], [m1, 'b']])} = ${c1}`, `${ex([[n2, 'p'], [m2, 'b']])} = ${c2}`, `Multiply the first by ${m2} and the second by ${m1}:`, `${ex([[n1 * m2, 'p'], [m1 * m2, 'b']])} = ${c1 * m2}`, `${ex([[n2 * m1, 'p'], [m1 * m2, 'b']])} = ${c2 * m1}`, `Subtract: ${ex([[n1 * m2 - n2 * m1, 'p']])} = ${c1 * m2 - c2 * m1}`, `p = ${p}`, `b = ${bk}`] };
      },
      function formEq(r) {
        const a = r.int(20, 60), d = r.int(2, 12);
        const right = `x + y = ${a} and x − y = ${d}`;
        return { q: `The sum of two numbers x and y is ${a} and their difference (x − y) is ${d}. Which pair of equations describes this?`,
          ans: mcq(r, right, [`x + y = ${d} and x − y = ${a}`, `xy = ${a} and x − y = ${d}`, `x + y = ${a} and y − x = ${d}`]), answerText: right,
          steps: [`“Sum is ${a}” → x + y = ${a}`, `“Difference x − y is ${d}” → x − y = ${d}`] };
      },
    ],
  });

  /* ============ 3.1 CIRCLES ============ */
  add({
    id: 'g8-circles', strand: 'Measurements', sub: '3.1', title: 'Circles',
    lesson: `
<p class="big">Circumference C = πd = 2πr</p>
<p>An <b>arc</b> is part of the circumference. For an angle θ at the centre:</p>
<p class="big">arc length = θ/360 × 2πr</p>
<p>A <b>sector</b> is bounded by two radii and an arc. Perimeter of a sector = 2r + arc length.</p>
<div class="ex"><b>Example:</b> r = 14 cm, θ = 90°, π = 22/7<pre>arc = 90/360 × 2 × 22/7 × 14 = 22 cm
perimeter = 2 × 14 + 22 = 50 cm</pre></div>
<p>To find the radius from the circumference: r = C ÷ (2π).</p>`,
    gens: [
      function circ(r) {
        const rad = 7 * r.int(1, 10); const C = f(44 * rad, 7);
        return { q: `Find the circumference of a circle of radius ${rad} cm. (π = 22/7)`, ans: { type: 'num', value: C }, answerText: M(C) + ' cm', unit: 'cm',
          steps: [`C = 2 × 22/7 × ${rad} = ${M(C)} cm`] };
      },
      function arc(r) {
        const rad = 7 * r.int(1, 6), th = r.pick([30, 45, 60, 90, 120, 135, 150, 180, 210, 240, 270]);
        const a = f(th, 360).mul(f(44 * rad, 7));
        return { q: `Find the length of an arc that subtends an angle of ${th}° at the centre of a circle of radius ${rad} cm. (π = 22/7, give your answer to 2 decimal places where necessary)`, ans: { type: 'num', value: a, dp: 2 }, answerText: (a.isInt() ? a.n : toDp(a, 2)) + ' cm', unit: 'cm',
          steps: [`arc = ${th}/360 × 2 × 22/7 × ${rad}`, a.isInt() ? `= ${a.n} cm` : `≈ ${toDp(a, 2)} cm`] };
      },
      function sectorPerim(r) {
        const rad = 7 * r.int(1, 4), th = r.pick([45, 90, 180, 270, 60, 120]);
        const a = f(th, 360).mul(f(44 * rad, 7)); const P = a.add(2 * rad);
        return { q: `Find the perimeter of a sector of radius ${rad} cm and angle ${th}°. (π = 22/7, give your answer to 2 decimal places where necessary)`, ans: { type: 'num', value: P, dp: 2 }, answerText: (P.isInt() ? P.n : toDp(P, 2)) + ' cm', unit: 'cm',
          steps: [`arc = ${th}/360 × 2 × 22/7 × ${rad} ${a.isInt() ? '= ' + a.n : '≈ ' + toDp(a, 2)} cm`, `perimeter = 2 × ${rad} + ${a.isInt() ? a.n : M(a)} ${P.isInt() ? '= ' + P.n : '≈ ' + toDp(P, 2)} cm`] };
      },
      function radiusFromC(r) {
        const rad = 7 * r.int(1, 10); const C = (44 * rad) / 7;
        return { q: `The circumference of a circular table is ${C} cm. Find its radius. (π = 22/7)`, ans: { type: 'num', value: f(rad) }, answerText: rad + ' cm', unit: 'cm',
          steps: [`r = C ÷ (2π)`, `r = ${C} ÷ (2 × 22/7) = ${C} × 7/44 = ${rad} cm`] };
      },
    ],
  });

  /* ============ 3.2 AREA ============ */
  add({
    id: 'g8-area', strand: 'Measurements', sub: '3.2', title: 'Area',
    lesson: `
<table class="pv"><tr><th>Shape</th><th>Area</th></tr>
<tr><td>Circle</td><td>πr²</td></tr><tr><td>Sector (angle θ)</td><td>θ/360 × πr²</td></tr>
<tr><td>Cube (surface)</td><td>6 × side²</td></tr><tr><td>Cuboid (surface)</td><td>2(lw + lh + wh)</td></tr>
<tr><td>Closed cylinder (surface)</td><td>2πr² + 2πrh</td></tr>
<tr><td>Triangular prism (surface)</td><td>2 triangles + 3 rectangles</td></tr></table>
<div class="ex"><b>Example:</b> closed cylinder r = 7 cm, h = 10 cm, π = 22/7<pre>2 × 22/7 × 7^2 = 308
2 × 22/7 × 7 × 10 = 440
Total = 308 + 440 = 748 cm²</pre></div>
<p><b>Irregular shapes:</b> draw them on a grid of squares, count the full squares, and count each part-square that is half or more as one (ignore smaller parts). The total is an estimate of the area.</p>`,
    gens: [
      function circleArea(r) {
        const rad = 7 * r.int(1, 6); const A = f(22 * rad * rad, 7);
        return { q: `Find the area of a circle of radius ${rad} cm. (π = 22/7)`, ans: { type: 'num', value: A }, answerText: commas(M(A)) + ' cm²', unit: 'cm²',
          steps: [`A = 22/7 × ${rad} × ${rad} = ${M(A)} cm²`] };
      },
      function sector(r) {
        const rad = 7 * r.int(1, 4), th = r.pick([30, 45, 60, 90, 120, 135, 180, 270]);
        const A = f(th, 360).mul(f(22 * rad * rad, 7));
        return { q: `Find the area of a sector of radius ${rad} cm and angle ${th}°. (π = 22/7, give your answer to 2 decimal places where necessary)`, ans: { type: 'num', value: A, dp: 2 }, answerText: (A.isInt() ? A.n : toDp(A, 2)) + ' cm²', unit: 'cm²',
          steps: [`A = ${th}/360 × 22/7 × ${rad}^2 ${A.isInt() ? '= ' + A.n : '≈ ' + toDp(A, 2)} cm²`] };
      },
      function cuboidSA(r) {
        if (r.next() < 0.35) { const s = r.int(2, 20); return { q: `Find the total surface area of a cube of side ${s} cm.`, ans: { type: 'num', value: f(6 * s * s) }, answerText: 6 * s * s + ' cm²', unit: 'cm²', steps: [`SA = 6 × ${s}^2 = 6 × ${s * s} = ${6 * s * s} cm²`] }; }
        const l = r.int(3, 20), w = r.int(2, 15), h = r.int(2, 12); const S = 2 * (l * w + l * h + w * h);
        return { q: `Find the total surface area of a closed box ${l} cm long, ${w} cm wide and ${h} cm high.`, ans: { type: 'num', value: f(S) }, answerText: S + ' cm²', unit: 'cm²',
          steps: [`SA = 2(${l} × ${w} + ${l} × ${h} + ${w} × ${h})`, `= 2(${l * w} + ${l * h} + ${w * h}) = 2 × ${l * w + l * h + w * h} = ${S} cm²`] };
      },
      function cylinderSA(r) {
        const rad = 7 * r.int(1, 3), h = r.int(3, 30);
        const ends = f(44 * rad * rad, 7), side = f(44 * rad * h, 7), S = ends.add(side);
        return { q: `Find the total surface area of a closed cylinder of radius ${rad} cm and height ${h} cm. (π = 22/7)`, ans: { type: 'num', value: S }, answerText: commas(M(S)) + ' cm²', unit: 'cm²',
          steps: [`Two circles: 2 × 22/7 × ${rad}^2 = ${M(ends)}`, `Curved surface: 2 × 22/7 × ${rad} × ${h} = ${M(side)}`, `Total = ${M(ends)} + ${M(side)} = ${M(S)} cm²`] };
      },
      function prismSA(r) {
        const [a, b, c] = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]]), L = r.int(5, 25);
        const tri = (a * b) / 2, rects = (a + b + c) * L, S = 2 * tri + rects;
        return { q: `A triangular prism is ${L} cm long. Its cross-section is a right-angled triangle with sides ${a} cm, ${b} cm and ${c} cm. Find its total surface area.`, ans: { type: 'num', value: f(S) }, answerText: S + ' cm²', unit: 'cm²',
          steps: [`Two triangles: 2 × 1/2 × ${a} × ${b} = ${2 * tri}`, `Three rectangles: (${a} + ${b} + ${c}) × ${L} = ${rects}`, `Total = ${2 * tri} + ${rects} = ${S} cm²`] };
      },
    ],
  });

  /* ============ 3.3 MONEY ============ */
  add({
    id: 'g8-money', strand: 'Measurements', sub: '3.3', title: 'Money',
    lesson: `
<p><b>Principal (P)</b> is the money borrowed or saved. <b>Interest</b> is the extra money paid or earned.</p>
<h4>Simple interest</h4><p class="big">I = P × R × T ÷ 100</p><p>(R = rate per year in %, T = time in years.) Amount = P + I.</p>
<h4>Compound interest</h4><p>Interest is added at the end of each year and the next year’s interest is calculated on the new amount.</p>
<div class="ex"><b>Example:</b> KES 10,000 at 10% p.a. compounded yearly for 2 years<pre>Year 1: 10000 × 10/100 = 1000, amount = 11000
Year 2: 11000 × 10/100 = 1100, amount = 12100
Compound interest = 12100 − 10000 = 2100</pre></div>
<h4>Appreciation and depreciation</h4><p>Value rises (appreciates) or falls (depreciates) by a percentage each year, worked out year by year like compound interest.</p>
<h4>Hire purchase</h4><p>Pay a <b>deposit</b> then equal <b>instalments</b>. Hire purchase price = deposit + (number of instalments × instalment). The extra cost compared to the cash price is the charge for paying later.</p>`,
    gens: [
      function simple(r) {
        const P = r.int(2, 100) * 1000, R = r.int(2, 15), T = r.int(1, 5);
        const I = f(P * R * T, 100);
        if (r.next() < 0.6) return { q: `Find the simple interest on ${ksh(P)} at ${R}% per year for ${T} year${T > 1 ? 's' : ''}.`, ans: { type: 'num', value: I }, answerText: ksh(D(I)), unit: 'KES',
          steps: [`I = PRT/100 = ${P} × ${R} × ${T} ÷ 100 = ${D(I)}`] };
        return { q: `Mr. Mwangi saved ${ksh(P)} at ${R}% simple interest per year. How much will he have altogether after ${T} year${T > 1 ? 's' : ''}?`, ans: { type: 'num', value: I.add(P) }, answerText: ksh(D(I.add(P))), unit: 'KES',
          steps: [`I = ${P} × ${R} × ${T} ÷ 100 = ${D(I)}`, `Amount = ${P} + ${D(I)} = ${D(I.add(P))}`] };
      },
      function findRate(r) {
        const P = r.int(2, 50) * 1000, R = r.int(2, 15), T = r.int(2, 5); const I = (P * R * T) / 100;
        return { q: `A loan of ${ksh(P)} earned simple interest of ${ksh(I)} in ${T} years. What was the rate of interest per year?`, ans: { type: 'num', value: f(R) }, answerText: R + '%', unit: '%',
          steps: [`R = 100 × I ÷ (P × T)`, `R = 100 × ${I} ÷ (${P} × ${T}) = ${R}%`] };
      },
      function compound(r) {
        const P = r.int(1, 50) * 1000, R = r.pick([5, 10, 4, 8, 12, 15, 20]), n = r.int(2, 3);
        let A = f(P); const steps = [];
        for (let y = 1; y <= n; y++) { const i = A.mul(f(R, 100)); const nA = A.add(i); steps.push(`Year ${y}: ${D(A)} × ${R}/100 = ${D(i)}, amount = ${D(A)} + ${D(i)} = ${D(nA)}`); A = nA; }
        const ci = A.sub(P);
        const askAmount = r.next() < 0.5;
        steps.push(askAmount ? `Amount after ${n} years = ${D(A)}` : `Compound interest = ${D(A)} − ${P} = ${D(ci)}`);
        const v = askAmount ? A : ci;
        return { q: `${ksh(P)} is invested at ${R}% per year compound interest. Find the ${askAmount ? 'amount' : 'compound interest'} after ${n} years (to 2 decimal places where necessary).`, ans: { type: 'num', value: v, dp: 2 }, answerText: ksh(v.isInt() ? v.n : toDp(v, 2)), unit: 'KES', steps };
      },
      function depreciation(r) {
        const V = r.int(20, 200) * 5000, R = r.pick([5, 10, 15, 20, 25]), n = r.int(1, 3);
        const up = r.next() < 0.35;
        let A = f(V); const steps = [];
        for (let y = 1; y <= n; y++) { const c = A.mul(f(R, 100)); const nA = up ? A.add(c) : A.sub(c); steps.push(`Year ${y}: ${D(A)} ${up ? '+' : '−'} ${R}/100 × ${D(A)} = ${D(nA)}`); A = nA; }
        const item = up ? 'A plot of land' : r.pick(['A motorbike', 'A car', 'A posho mill', 'A computer']);
        return { q: `${item} was bought for ${ksh(V)}. Its value ${up ? 'appreciates' : 'depreciates'} at ${R}% per year. Find its value after ${n} year${n > 1 ? 's' : ''} (to 2 decimal places where necessary).`, ans: { type: 'num', value: A, dp: 2 }, answerText: ksh(A.isInt() ? A.n : toDp(A, 2)), unit: 'KES', steps };
      },
      function hirePurchase(r) {
        const cash = r.int(10, 120) * 1000, dep = Math.round((cash * r.pick([10, 20, 25, 30])) / 100), k = r.pick([6, 10, 12, 18, 24]);
        const extra = r.int(1, 30) * 500; const inst = (cash - dep + extra) / k;
        if (!Number.isInteger(inst)) return hirePurchase(r);
        const hp = dep + k * inst;
        const askExtra = r.next() < 0.5;
        return { q: `A television has a cash price of ${ksh(cash)}. On hire purchase, the buyer pays a deposit of ${ksh(dep)} and ${k} monthly instalments of ${ksh(inst)}. ${askExtra ? 'How much more does the buyer pay than the cash price?' : 'What is the hire purchase price?'}`, ans: { type: 'num', value: f(askExtra ? hp - cash : hp) }, answerText: ksh(askExtra ? hp - cash : hp), unit: 'KES',
          steps: [`Instalments = ${k} × ${inst} = ${k * inst}`, `Hire purchase price = ${dep} + ${k * inst} = ${hp}`].concat(askExtra ? [`Extra = ${hp} − ${cash} = ${hp - cash}`] : []) };
      },
    ],
  });

  /* ============ 4.1 GEOMETRICAL CONSTRUCTIONS ============ */
  const r1 = (x) => Math.round(x * 10) / 10;
  add({
    id: 'g8-constructions', strand: 'Geometry', sub: '4.1', title: 'Geometrical Constructions',
    lesson: `
<h4>Parallel and perpendicular lines</h4><p>A <b>perpendicular bisector</b> of AB: with centre A then B and the same radius (more than half AB), draw arcs above and below; join the crossing points.</p>
<h4>Dividing a line proportionally</h4><ol><li>Draw AB and a slanting line from A.</li><li>Mark off equal steps along the slanting line with the compasses (e.g. 5 steps for a 2 : 3 split).</li><li>Join the last mark to B and draw parallel lines through the other marks. Where they cut AB, it is divided in that ratio.</li></ol>
<h4>Regular polygons</h4><p>Interior angle = (n − 2) × 180 ÷ n. A regular hexagon can be drawn by stepping its side length (= the radius) six times round a circle.</p>
<h4>Circles and triangles</h4><ul><li><b>Circumscribed circle</b> (through all three vertices): centre where the perpendicular bisectors of the sides meet.</li><li><b>Inscribed circle</b> (touching all three sides): centre where the angle bisectors meet.</li></ul>
<p class="tip">Leave your arcs showing. Sketch or photograph your construction for your teacher.</p>`,
    gens: [
      function polygonAngle(r) {
        const [n, name] = r.pick([[5, 'pentagon'], [6, 'hexagon'], [8, 'octagon'], [10, 'decagon']]);
        const v = f((n - 2) * 180, n);
        return { q: `To construct a regular ${name}, what size must each interior angle be?`, ans: { type: 'num', value: v }, answerText: M(v) + '°', unit: '°',
          steps: [`Interior angle = (${n} − 2) × 180 ÷ ${n}`, `= ${(n - 2) * 180} ÷ ${n} = ${M(v)}°`] };
      },
      function divideLine(r) {
        let a, b; do { a = r.int(1, 5); b = r.int(1, 5); } while (a === b || gcd(a, b) !== 1);
        const L = (a + b) * r.pick([1, 2]);
        const AP = f(a * L, a + b);
        return { q: `Draw a line AB = ${L} cm. Using a ruler and a pair of compasses only, divide it internally at P in the ratio ${a} : ${b}. Measure AP.<br><small>Answers within 0.2 cm are accepted.</small>`, ans: { type: 'num', value: AP, tol: 0.2 }, answerText: `AP = ${M(AP)} cm`, unit: 'cm', needsSketch: true,
          steps: [`Draw a slanting line from A and mark off ${a + b} equal steps.`, `Join the last mark to B and draw a parallel line through mark ${a}.`, `AP = ${a}/${a + b} × ${L} = ${M(AP)} cm`] };
      },
      function circumcircle(r) {
        const s = r.int(4, 9);
        const inner = r.next() < 0.5;
        const R = inner ? s / (2 * Math.sqrt(3)) : s / Math.sqrt(3);
        const v = r1(R);
        return { q: `Construct an equilateral triangle of side ${s} cm. Then construct its ${inner ? '<b>inscribed</b> circle (touching all three sides)' : '<b>circumscribed</b> circle (through all three vertices)'}. Measure the radius.<br><small>Answers within 0.2 cm are accepted.</small>`, ans: { type: 'num', value: v, tol: 0.2 }, answerText: `radius ≈ ${v} cm`, unit: 'cm', needsSketch: true,
          steps: [inner ? `Bisect two of the angles; they meet at the centre of the inscribed circle.` : `Construct the perpendicular bisectors of two sides; they meet at the centre.`, inner ? `Drop a perpendicular from the centre to a side to find the radius.` : `The radius is the distance from the centre to any vertex.`, `Radius ≈ ${v} cm`] };
      },
      function facts(r) {
        const bank = [
          ['The centre of the circle that passes through all three vertices of a triangle is found where the…', 'perpendicular bisectors of the sides meet', ['angle bisectors meet', 'medians meet the base', 'altitudes are parallel']],
          ['The centre of the circle that touches all three sides of a triangle is found where the…', 'angle bisectors meet', ['perpendicular bisectors meet', 'sides are extended', 'diagonals cross']],
          ['To divide a line into 5 equal parts you first mark off…', '5 equal steps on a slanting line from one end', ['5 cm on the line itself', '5 arcs from the midpoint', 'an angle of 5°']],
          ['A regular hexagon can be inscribed in a circle by stepping off a chord equal to…', 'the radius of the circle', ['the diameter of the circle', 'half the radius', 'the circumference ÷ 4']],
          ['Lines through the marks on a slanting line, drawn to divide a line proportionally, must be…', 'parallel to each other', ['perpendicular to each other', 'of equal length', 'drawn at 60°']],
        ];
        const [q, right, wrong] = r.pick(bank);
        return { q, ans: mcq(r, right, wrong), answerText: right, steps: [`Answer: ${right}.`] };
      },
    ],
  });

  /* ============ 4.2 COORDINATES AND GRAPHS ============ */
  add({
    id: 'g8-graphs', strand: 'Geometry', sub: '4.2', title: 'Coordinates and Graphs',
    lesson: `
<p>A point is written as (x, y): first go <b>across</b> (x), then <b>up or down</b> (y). The axes cross at the origin (0, 0).</p>
${grid([['A', 3, 2], ['B', -2, 4], ['C', -4, -3]], 5)}
<p>A = (3, 2), B = (−2, 4), C = (−4, −3).</p>
<h4>Straight-line graphs</h4><p>Make a table of values, plot the points and join them with a ruler.</p>
<table class="pv"><tr><th>x</th><td>−1</td><td>0</td><td>1</td><td>2</td></tr><tr><th>y = 2x + 1</th><td>−1</td><td>1</td><td>3</td><td>5</td></tr></table>
<h4>Solving simultaneous equations graphically</h4><p>Draw both lines on the same axes. The point where they cross gives the solution (x, y).</p>`,
    gens: [
      function readPoint(r) {
        const x = r.nz(-5, 5), y = r.nz(-5, 5);
        const lab = r.pick(['P', 'Q', 'R', 'S', 'T']);
        let ox, oy; do { ox = r.nz(-5, 5); oy = r.nz(-5, 5); } while (ox === x && oy === y);
        return { q: `Write down the coordinates of point <b>${lab}</b>.${grid([[lab, x, y], [lab === 'P' ? 'Q' : 'P', ox, oy]], 6)}`, ans: { type: 'pair', labels: ['x', 'y'], values: [f(x), f(y)] }, answerText: `(${sgn(x)}, ${sgn(y)})`,
          steps: [`Go across to ${sgn(x)} on the x-axis.`, `Go ${y > 0 ? 'up' : 'down'} to ${sgn(y)} on the y-axis.`, `${lab} = (${sgn(x)}, ${sgn(y)})`] };
      },
      function tableValue(r) {
        const m = r.nz(-4, 4), c = r.int(-6, 6), x = r.int(-4, 5);
        const y = m * x + c;
        return { q: `Complete the table of values for y = ${ex([[m, 'x'], [c, '']])}. What is y when x = ${sgn(x)}?`, ans: { type: 'num', value: f(y) }, answerText: sgn(y),
          steps: [`y = ${m} × ${neg(x)} ${c < 0 ? '−' : '+'} ${Math.abs(c)}`, `y = ${sgn(m * x)} ${c < 0 ? '−' : '+'} ${Math.abs(c)} = ${sgn(y)}`] };
      },
      function onLine(r) {
        const m = r.nz(-3, 3), c = r.int(-5, 5);
        const x = r.int(-3, 4); const good = `(${sgn(x)}, ${sgn(m * x + c)})`;
        const bads = [];
        while (bads.length < 3) { const bx = r.int(-3, 4), by = m * bx + c + r.nz(-3, 3); const s = `(${sgn(bx)}, ${sgn(by)})`; if (!bads.includes(s) && s !== good) bads.push(s); }
        return { q: `Which point lies on the line y = ${ex([[m, 'x'], [c, '']])}?`, ans: mcq(r, good, bads), answerText: good,
          steps: [`Substitute x = ${sgn(x)}: y = ${m} × ${neg(x)} + ${neg(c)} = ${sgn(m * x + c)}`, `So ${good} lies on the line.`] };
      },
      function intersection(r) {
        const x = r.int(-3, 4); let m1, m2; do { m1 = r.nz(-3, 3); m2 = r.nz(-3, 3); } while (m1 === m2);
        const y = r.int(-4, 6); const c1 = y - m1 * x, c2 = y - m2 * x;
        const l1 = `y = ${ex([[m1, 'x'], [c1, '']])}`, l2 = `y = ${ex([[m2, 'x'], [c2, '']])}`;
        return { q: `The lines ${l1} and ${l2} are drawn on the same axes. At which point do they cross? (Draw the graphs or solve.)`, ans: { type: 'pair', labels: ['x', 'y'], values: [f(x), f(y)] }, answerText: `(${sgn(x)}, ${sgn(y)})`,
          ctx: { kind: 'simul', sol: { x: f(x), y: f(y) }, letters: ['x', 'y'] },
          steps: [`At the crossing point both y values are equal:`, `${ex([[m1, 'x'], [c1, '']])} = ${ex([[m2, 'x'], [c2, '']])}`, `${ex([[m1 - m2, 'x']])} = ${sgn(c2 - c1)}`, `x = ${sgn(x)}`, `y = ${ex([[m1, '']])} × ${neg(x)} + ${neg(c1)} = ${sgn(y)}`] };
      },
    ],
  });

  /* ============ 4.3 SCALE DRAWING ============ */
  add({
    id: 'g8-scale', strand: 'Geometry', sub: '4.3', title: 'Scale Drawing',
    lesson: `
<p>A <b>scale</b> tells how lengths on a drawing or map relate to real lengths.</p>
<ul><li><b>Statement form:</b> “1 cm represents 5 km”</li><li><b>Ratio form:</b> 1 : 500,000 (same units on both sides: 5 km = 500,000 cm)</li></ul>
<div class="ex"><b>Example:</b> on a map of scale 1 : 50,000, two towns are 4.2 cm apart.<pre>Actual = 4.2 × 50000 = 210000 cm
210000 cm = 2.1 km</pre></div>
<p>To get the length on the drawing, divide the actual length by the scale (after making the units the same).</p>
<p class="tip">1 km = 100,000 cm and 1 m = 100 cm.</p>`,
    gens: [
      function statementToRatio(r) {
        const t = r.next() < 0.5;
        const k = t ? r.pick([1, 2, 4, 5, 10, 20, 25, 50]) : r.pick([2, 5, 10, 20, 25, 50]);
        const den = t ? k * 100000 : k * 100;
        return { q: `Write the scale “1 cm represents ${k} ${t ? 'km' : 'm'}” in ratio form.`, ans: { type: 'ratio', parts: [1, den] }, answerText: `1 : ${commas(den)}`, inputHint: 'e.g. 1 : 50000',
          steps: [`${k} ${t ? 'km' : 'm'} = ${k} × ${t ? '100000' : '100'} = ${den} cm`, `Ratio form: 1 : ${commas(den)}`] };
      },
      function ratioToStatement(r) {
        const k = r.pick([1, 2, 5, 10, 25, 50]); const den = k * 100000;
        const right = `1 cm represents ${k} km`;
        return { q: `Which statement gives the scale 1 : ${commas(den)}?`, ans: mcq(r, right, [`1 cm represents ${k * 10} km`, `1 cm represents ${k} m`, `1 cm represents ${commas(den)} km`]), answerText: right,
          steps: [`1 cm represents ${commas(den)} cm.`, `${den} cm = ${den} ÷ 100000 = ${k} km`] };
      },
      function actual(r) {
        const den = r.pick([25000, 50000, 100000, 200000, 250000]);
        const mapL = F.fromDecimal((r.int(12, 95) / 10).toFixed(1));
        const cm = mapL.mul(den), km = cm.div(100000);
        return { q: `On a map of scale 1 : ${commas(den)}, two schools are ${mapL.decimal()} cm apart. What is the actual distance in kilometres?`, ans: { type: 'num', value: km }, answerText: km.decimal() + ' km', unit: 'km',
          steps: [`Actual = ${mapL.decimal()} × ${den} = ${cm.decimal()} cm`, `${cm.decimal()} cm = ${cm.decimal()} ÷ 100000 = ${km.decimal()} km`] };
      },
      function drawing(r) {
        const k = r.pick([2, 5, 10, 20, 25]); const real = k * r.int(3, 40) / r.pick([1, 2]);
        const len = f(real).div(k);
        return { q: `A scale drawing uses the scale 1 cm represents ${k} m. How long should a wall of ${fmtNum(real)} m be on the drawing (in cm)?`, ans: { type: 'num', value: len }, answerText: (len.decimal() || M(len)) + ' cm', unit: 'cm',
          steps: [`Length on drawing = ${fmtNum(real)} ÷ ${k} = ${len.decimal() || M(len)} cm`] };
      },
    ],
  });

  /* ============ 4.4 COMMON SOLIDS ============ */
  const SOLIDS = [['cube', 6, 12, 8], ['cuboid', 6, 12, 8], ['triangular prism', 5, 9, 6], ['square-based pyramid', 5, 8, 5], ['triangular-based pyramid (tetrahedron)', 4, 6, 4], ['pentagonal prism', 7, 15, 10], ['hexagonal prism', 8, 18, 12]];
  add({
    id: 'g8-solids', strand: 'Geometry', sub: '4.4', title: 'Common Solids',
    lesson: `
<p>A solid has <b>faces</b> (flat surfaces), <b>edges</b> (where two faces meet) and <b>vertices</b> (corners).</p>
<table class="pv"><tr><th>Solid</th><th>Faces</th><th>Edges</th><th>Vertices</th></tr>${SOLIDS.map(([n, F_, E, V]) => `<tr><td>${n}</td><td>${F_}</td><td>${E}</td><td>${V}</td></tr>`).join('')}</table>
<p>For these solids <b>F + V − E = 2</b> (Euler’s formula).</p>
<p>A <b>net</b> is the flat shape that folds up to make a solid. A cube’s net has 6 squares; a cuboid’s net has 3 pairs of equal rectangles. The area of the net equals the surface area of the solid.</p>`,
    gens: [
      function count(r) {
        const [n, Fc, E, V] = r.pick(SOLIDS); const w = r.int(0, 2);
        const what = ['faces', 'edges', 'vertices'][w], v = [Fc, E, V][w];
        return { q: `How many <b>${what}</b> does a ${n} have?`, ans: { type: 'num', value: f(v) }, answerText: String(v),
          steps: [`A ${n} has ${Fc} faces, ${E} edges and ${V} vertices.`, `Check with Euler: ${Fc} + ${V} − ${E} = 2`] };
      },
      function euler(r) {
        const [n, Fc, E, V] = r.pick(SOLIDS);
        return { q: `A solid has ${Fc} faces and ${V} vertices. Use F + V − E = 2 to find the number of edges.`, ans: { type: 'num', value: f(E) }, answerText: String(E),
          steps: [`E = F + V − 2`, `E = ${Fc} + ${V} − 2 = ${E}`] };
      },
      function nets(r) {
        const bank = [['6 equal squares', 'cube'], ['2 equal triangles and 3 rectangles', 'triangular prism'], ['1 square and 4 equal triangles', 'square-based pyramid'], ['4 equal triangles', 'tetrahedron'], ['2 circles and 1 rectangle', 'cylinder'], ['3 pairs of equal rectangles', 'cuboid']];
        const [desc, solid] = r.pick(bank);
        return { q: `A net is made of ${desc}. Which solid does it fold into?`, ans: mcq(r, solid, bank.map((b) => b[1]).filter((s) => s !== solid)), answerText: solid,
          steps: [`Match the faces: ${desc} → ${solid}.`] };
      },
      function netArea(r) {
        const l = r.int(3, 15), w = r.int(2, 10), h = r.int(2, 10);
        const S = 2 * (l * w + l * h + w * h);
        return { q: `The net of a cuboid is cut from card. The cuboid is ${l} cm by ${w} cm by ${h} cm. What is the area of card in the net (no flaps)?`, ans: { type: 'num', value: f(S) }, answerText: S + ' cm²', unit: 'cm²',
          steps: [`Net area = surface area = 2(lw + lh + wh)`, `= 2(${l * w} + ${l * h} + ${w * h}) = ${S} cm²`] };
      },
    ],
  });

  /* ============ 5.1 DATA PRESENTATION AND INTERPRETATION ============ */
  add({
    id: 'g8-data', strand: 'Data Handling and Probability', sub: '5.1', title: 'Data Presentation and Interpretation',
    lesson: `
<h4>Graphs</h4><p><b>Bar graphs</b> compare groups. <b>Line graphs</b> show how something changes over time — read the value at each point.</p>
<h4>Averages</h4>
<ul><li><b>Mean</b> = sum of all values ÷ number of values</li><li><b>Median</b> = middle value when arranged in order (for an even count, the mean of the two middle values)</li><li><b>Mode</b> = the value that appears most often</li></ul>
<div class="ex"><b>Example:</b> 4, 7, 3, 7, 9<pre>Mean = (4 + 7 + 3 + 7 + 9) ÷ 5 = 30 ÷ 5 = 6
In order: 3, 4, 7, 7, 9 → median = 7
Mode = 7</pre></div>`,
    gens: [
      function mean(r) {
        const n = r.int(5, 8); const vals = Array.from({ length: n }, () => r.int(2, 30));
        const s = vals.reduce((a, b) => a + b, 0); const m = f(s, n);
        return { q: `Find the mean of: ${vals.join(', ')}${m.isInt() ? '' : ' (give your answer to 2 decimal places where necessary)'}`, ans: { type: 'num', value: m, dp: m.isInt() ? null : 2 }, answerText: m.isInt() ? String(m.n) : toDp(m, 2),
          steps: [`Sum = ${vals.join(' + ')} = ${s}`, m.isInt() ? `Mean = ${s} ÷ ${n} = ${m.n}` : `Mean = ${s} ÷ ${n} ≈ ${toDp(m, 2)}`] };
      },
      function median(r) {
        const n = r.int(5, 8); const vals = Array.from({ length: n }, () => r.int(1, 40));
        const s = vals.slice().sort((a, b) => a - b);
        const med = n % 2 ? f(s[(n - 1) / 2]) : f(s[n / 2 - 1] + s[n / 2], 2);
        return { q: `Find the median of: ${vals.join(', ')}`, ans: { type: 'num', value: med }, answerText: D(med),
          steps: [`In order: ${s.join(', ')}`, n % 2 ? `The middle value is ${s[(n - 1) / 2]}.` : `Middle two values: ${s[n / 2 - 1]} and ${s[n / 2]}`].concat(n % 2 ? [] : [`Median = (${s[n / 2 - 1]} + ${s[n / 2]}) ÷ 2 = ${D(med)}`]) };
      },
      function mode(r) {
        const m = r.int(2, 20); const others = r.sample([...Array(25).keys()].map((x) => x + 1).filter((x) => x !== m), 5);
        const vals = r.shuffle([m, m, m, others[0], others[0], others[1], others[2], others[3], others[4]]);
        return { q: `Find the mode of: ${vals.join(', ')}`, ans: { type: 'num', value: f(m) }, answerText: String(m),
          steps: [`${m} appears 3 times — more than any other value.`, `Mode = ${m}`] };
      },
      function lineRead(r) {
        const hours = ['6am', '8am', '10am', '12pm', '2pm', '4pm'];
        const temps = hours.map(() => r.int(6, 15) * 2);
        const i = r.int(0, 5); let j; do j = r.int(0, 5); while (j === i || temps[j] === temps[i]);
        const ask = r.next() < 0.5;
        if (ask) return { q: `The line graph shows the temperature (°C) in a town during one day.${lineGraph(hours.map((h, k) => [h, temps[k]]), { step: 2, min: 10, yLabel: '°C' })}What was the temperature at ${hours[i]}?`, ans: { type: 'num', value: f(temps[i]) }, answerText: temps[i] + ' °C', unit: '°C',
          steps: [`Go up from ${hours[i]} to the line, then across to the scale.`, `Temperature = ${temps[i]} °C`] };
        const d = Math.abs(temps[i] - temps[j]);
        return { q: `The line graph shows the temperature (°C) in a town during one day.${lineGraph(hours.map((h, k) => [h, temps[k]]), { step: 2, min: 10, yLabel: '°C' })}By how many degrees did the temperature differ between ${hours[i]} and ${hours[j]}?`, ans: { type: 'num', value: f(d) }, answerText: d + ' °C', unit: '°C',
          steps: [`${hours[i]}: ${temps[i]} °C, ${hours[j]}: ${temps[j]} °C`, `Difference = ${Math.max(temps[i], temps[j])} − ${Math.min(temps[i], temps[j])} = ${d} °C`] };
      },
      function barTotal(r) {
        const labels = ['Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9'];
        const data = labels.map((l) => [l, r.int(2, 9) * 10]);
        const tot = data.reduce((a, d) => a + d[1], 0);
        return { q: `The bar graph shows the number of learners in each grade who joined the reading club.${barChart(data, { step: 10, yLabel: 'Learners' })}How many learners joined altogether?`, ans: { type: 'num', value: f(tot) }, answerText: String(tot),
          steps: [`Total = ${data.map((d) => d[1]).join(' + ')} = ${tot}`] };
      },
    ],
  });

  /* ============ 5.2 PROBABILITY ============ */
  add({
    id: 'g8-probability', strand: 'Data Handling and Probability', sub: '5.2', title: 'Probability',
    lesson: `
<p><b>Probability</b> measures how likely an event is, from 0 (impossible) to 1 (certain).</p>
<p>impossible — unlikely — even chance (1/2) — likely — certain</p>
<h4>Experimental probability</h4><p class="big">P(event) = number of times it happened ÷ number of trials</p>
<p>A coin tossed 50 times landed heads 23 times → P(heads) = 23/50 = 0.46 = 46%.</p>
<h4>Theoretical probability (equally likely outcomes)</h4><p class="big">P(event) = favourable outcomes ÷ total outcomes</p>
<p>A fair die: P(even number) = 3/6 = 1/2. A bag with 3 red and 5 blue beads: P(red) = 3/8.</p>`,
    gens: [
      function experimental(r) {
        const n = r.pick([20, 25, 40, 50, 60, 80, 100]), k = r.int(1, n - 1);
        const v = f(k, n);
        const ev = r.pick([['A coin was tossed', 'landed heads', 'heads'], ['A drawing pin was dropped', 'landed point up', 'point up'], ['A bottle top was thrown', 'landed face up', 'face up']]);
        return { q: `${ev[0]} ${n} times and ${ev[1]} ${k} times. What is the experimental probability of ${ev[2]}? Give your answer as a fraction in its simplest form.`, ans: { type: 'num', value: v, simplest: true }, answerText: String(v),
          steps: [`P = ${k}/${n}`, `= ${v}`] };
      },
      function express(r) {
        const v = r.pick([f(1, 2), f(1, 4), f(3, 4), f(1, 5), f(2, 5), f(3, 8), f(7, 10), f(9, 20), f(3, 25), f(1, 8)]);
        const pct = v.mul(100);
        if (r.next() < 0.5) return { q: `The probability that it rains tomorrow is ${v}. Write this as a percentage.`, ans: { type: 'num', value: pct }, answerText: pct.decimal() + '%', unit: '%',
          steps: [`${v} × 100 = ${pct.decimal()}%`] };
        return { q: `The probability that a seed germinates is ${v}. Write this as a decimal.`, ans: { type: 'num', value: v }, answerText: v.decimal(),
          steps: [`${v} = ${v.n} ÷ ${v.d} = ${v.decimal()}`] };
      },
      function theoretical(r) {
        const t = r.int(0, 2);
        if (t === 0) {
          const ev = r.pick([['an even number', [2, 4, 6]], ['a number greater than 4', [5, 6]], ['a prime number', [2, 3, 5]], ['a multiple of 3', [3, 6]], ['a 6', [6]], ['a number less than 3', [1, 2]]]);
          const v = f(ev[1].length, 6);
          return { q: `A fair six-sided die is thrown once. What is the probability of getting ${ev[0]}?`, ans: { type: 'num', value: v, simplest: true }, answerText: String(v),
            steps: [`Favourable outcomes: ${ev[1].join(', ')} → ${ev[1].length}`, `P = ${ev[1].length}/6 = ${v}`] };
        }
        if (t === 1) {
          const red = r.int(1, 9), blue = r.int(1, 9), green = r.int(0, 6); const tot = red + blue + green;
          const c = r.pick(['red', 'blue']); const k = c === 'red' ? red : blue; const v = f(k, tot);
          return { q: `A bag has ${red} red, ${blue} blue${green ? ' and ' + green + ' green' : ''} beads. One bead is picked at random. What is the probability that it is ${c}?`, ans: { type: 'num', value: v, simplest: true }, answerText: String(v),
            steps: [`Total beads = ${[red, blue].concat(green ? [green] : []).join(' + ')} = ${tot}`, `P(${c}) = ${k}/${tot}${f(k, tot).d !== tot ? ' = ' + v : ''}`] };
        }
        const k = r.int(1, 7); const v = f(k, 8);
        return { q: `A spinner has 8 equal sections numbered 1 to 8. What is the probability that it stops on a number less than or equal to ${k}?`, ans: { type: 'num', value: v, simplest: true }, answerText: String(v),
          steps: [`Favourable: 1 to ${k} → ${k} outcomes`, `P = ${k}/8${v.d !== 8 ? ' = ' + v : ''}`] };
      },
      function words(r) {
        const bank = [['The sun will rise tomorrow.', 'certain'], ['You will throw a 7 on an ordinary six-sided die.', 'impossible'], ['A fair coin lands heads.', 'even chance'], ['You pick a red bead from a bag of 9 red and 1 blue.', 'likely'], ['You pick the blue bead from a bag of 9 red and 1 blue.', 'unlikely']];
        const [ev, word] = r.pick(bank);
        return { q: `Choose the best word for this event: “${ev}”`, ans: mcq(r, word, ['certain', 'impossible', 'even chance', 'likely', 'unlikely'].filter((w) => w !== word)), answerText: word,
          steps: [`Think about how many outcomes favour the event out of all possible outcomes.`, `This event is ${word}.`] };
      },
    ],
  });
})(typeof window !== 'undefined' ? window : globalThis);

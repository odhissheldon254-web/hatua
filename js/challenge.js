/* Challenge questions: harder, multi-step problems for each topic.
   Each one is added at the END of its topic's generator list (so saved assessments keep
   pointing at the same questions) and marked .hard so the app can label it and offer a
   "Challenge" practice mode. Load after the topic files. */
(function (G) {
  'use strict';
  const H = G.H;
  const { gcd, lcm, commas, fmtNum } = H;
  const { f, M, ksh, MINUS, neg, sgn, mcq, ex } = H.G;
  const fmt = fmtNum;
  const D = (x) => (x instanceof H.F ? x.decimal() || x.mixed() : fmtNum(x));
  const add = (topicId, fn) => {
    const t = H.TOPICS.find((x) => x.id === topicId);
    if (!t) return;
    fn.hard = true;
    t.gens.push(fn);
  };
  H.isHard = (q) => { const t = H.TOPICS.find((x) => x.id === q.topicId); return !!(t && t.gens[q.genIndex] && t.gens[q.genIndex].hard); };
  H.hardIndexes = (t) => t.gens.map((g, i) => (g.hard ? i : -1)).filter((i) => i >= 0);

  /* ================= GRADE 7 ================= */

  add('g7-whole', function chTransport(r) {
    const b = r.int(2, 6), c = r.pick([51, 62, 64, 67]), m = r.int(2, 9), k = r.pick([14, 18, 25, 33]);
    const carried = b * c + m * k, left = r.int(15, 180), T = carried + left;
    return { q: `A school is taking ${commas(T)} learners on a trip. It hires ${b} buses that carry ${c} learners each and ${m} vans that carry ${k} learners each. How many learners still need transport?`,
      ans: { type: 'num', value: f(left) }, answerText: String(left),
      steps: [`Buses = ${b} × ${c} = ${b * c}`, `Vans = ${m} × ${k} = ${m * k}`, `Carried = ${b * c} + ${m * k} = ${carried}`, `Left = ${T} − ${carried} = ${left}`] };
  });

  add('g7-factors', function chPosts(r) {
    let g, a, b; do { g = r.pick([2, 3, 4, 5, 6, 8, 10, 12]); a = g * r.int(3, 15); b = g * r.int(2, 12); } while (a === b || gcd(a, b) !== g);
    const P = 2 * (a + b), n = P / g;
    return { q: `A rectangular field measures ${a} m by ${b} m. Fence posts are put along the edges at equal distances, with a post at every corner, using the <b>largest possible</b> distance between posts. How many posts are needed?`,
      ans: { type: 'num', value: f(n) }, answerText: String(n),
      steps: [`The distance must divide both ${a} and ${b}, so use their GCD.`, `GCD of ${a} and ${b} is ${g}.`, `Perimeter = 2 × (${a} + ${b}) = ${P} m`, `Posts = ${P} ÷ ${g} = ${n}`] };
  });

  add('g7-fractions', function chRemainder(r) {
    const p = r.int(2, 5), q = r.int(2, 6);
    const left = f(p - 1, p).mul(f(q - 1, q));
    const T = left.d * r.int(2, 40) * 10;
    const X = left.mul(T);
    const after1 = f(p - 1, p), fare = f(1, q).mul(after1);
    return { q: `Wanjiku spent 1/${p} of her money on books and then 1/${q} of what remained on fare. She was left with ${ksh(X.n)}. How much money did she have at first?`,
      ans: { type: 'num', value: f(T) }, answerText: ksh(T), unit: 'KES',
      steps: [`After books: 1 − 1/${p} = ${after1}`, `Fare: 1/${q} × ${after1} = ${fare}`, `Left: ${after1} − ${fare} = ${left}`, `Money at first = ${X.n} × ${left.d}/${left.n} = ${T}`] };
  });

  add('g7-decimals', function chChange(r) {
    const p = r.int(330, 389) / 2, l = r.int(52, 260) / 10;
    const cost = f(p).mul(f(l));
    const note = Math.ceil(Number(cost) / 1000) * 1000 + r.pick([0, 0, 1000]);
    const ch = f(note).sub(cost);
    return { q: `Petrol costs ${ksh(p.toFixed(2))} per litre. A motorist buys ${fmtNum(l)} litres and pays with ${ksh(note)}. How much change does she get?`,
      ans: { type: 'num', value: ch }, answerText: ksh(Number(ch).toFixed(2)), unit: 'KES',
      steps: [`Cost = ${fmtNum(p)} × ${fmtNum(l)} = ${D(cost)}`, `Change = ${note} − ${D(cost)} = ${D(ch)}`] };
  });

  add('g7-squares', function chFence(r) {
    const s = r.int(6, 40), A = s * s, k = r.int(2, 5), c = r.pick([15, 20, 25, 30, 45, 50]);
    const P = 4 * s, W = k * P, cost = W * c;
    return { q: `A square plot has an area of ${commas(A)} m². It is fenced all round with ${k} strands of wire. Wire costs ${ksh(c)} per metre. Find the cost of the wire.`,
      ans: { type: 'num', value: f(cost) }, answerText: ksh(cost), unit: 'KES',
      steps: [`Side = √${A} = ${s} m`, `Perimeter = 4 × ${s} = ${P} m`, `Wire = ${k} × ${P} = ${W} m`, `Cost = ${W} × ${c} = ${cost}`] };
  });

  add('g7-algexp', function chTwoBrackets(r) {
    const x = r.pick(['x', 'y', 'm']);
    const a = r.int(2, 7), b = r.nz(-9, 9), c = r.int(2, 6), d = r.int(2, 5), e = r.nz(-9, 9), g = r.nz(-12, 12);
    if (a - c * d === 0 || a * b - c * e + g === 0) return chTwoBrackets(r);
    const q = `${a}(${ex([[1, x], [b, '']])}) ${MINUS} ${c}(${ex([[d, x], [e, '']])}) ${g < 0 ? MINUS : '+'} ${Math.abs(g)}`;
    const expanded = ex([[a, x], [a * b, ''], [-c * d, x], [-c * e, ''], [g, '']]);
    const ans = ex([[a - c * d, x], [a * b - c * e + g, '']]);
    return { q: `Simplify: &nbsp; ${q}`, ans: { type: 'expr', value: ans.replace(/−/g, '-'), form: 'simplify' }, answerText: ans,
      ctx: { kind: 'identity', letters: [x] },
      steps: [q, `= ${expanded}`, `= ${ans}`] };
  });

  add('g7-lineq', function chFractions(r) {
    const b = r.int(2, 5), d = r.int(2, 6);
    if (b === d) return chFractions(r);
    const x = r.int(-5, 20), a = r.nz(-6, 6), c = r.int(1, 8);
    if ((x + a) % b || (x - c) % d) return chFractions(r);
    const e = (x + a) / b + (x - c) / d, L = lcm(b, d), u = L / b, v = L / d;
    const lhs = `${u === 1 ? '' : u}(x ${a < 0 ? MINUS : '+'} ${Math.abs(a)}) + ${v === 1 ? '' : v}(x ${MINUS} ${c})`;
    const k = u + v, rhs = L * e - u * a + v * c;
    return { q: `Solve: &nbsp; (x ${a < 0 ? MINUS : '+'} ${Math.abs(a)})/${b} + (x ${MINUS} ${c})/${d} = ${sgn(e)}`,
      ans: { type: 'num', value: f(x) }, answerText: 'x = ' + sgn(x), ctx: { kind: 'equation', sol: { x: f(x) }, letters: ['x'] },
      steps: [`Multiply every term by ${L}, the LCM of ${b} and ${d}:`, `${lhs} = ${sgn(L * e)}`, `${ex([[k, 'x'], [u * a - v * c, '']])} = ${sgn(L * e)}`, `${k}x = ${sgn(rhs)}`, `x = ${sgn(x)}`] };
  });

  add('g7-linineq', function chCount(r) {
    const b = r.int(2, 5), lo = r.int(-6, 2), hi = lo + r.int(3, 8), c = r.nz(-9, 9);
    const loInc = r.next() < 0.5, hiInc = r.next() < 0.5;
    const L = b * lo + c, U = b * hi + c;
    const n = hi - lo + 1 - (loInc ? 0 : 1) - (hiInc ? 0 : 1);
    const s1 = loInc ? '≤' : '<', s2 = hiInc ? '≤' : '<';
    const ints = []; for (let i = lo; i <= hi; i++) if ((i > lo || loInc) && (i < hi || hiInc)) ints.push(sgn(i));
    return { q: `How many integers satisfy &nbsp; ${sgn(L)} ${s1} ${b}x ${c < 0 ? MINUS : '+'} ${Math.abs(c)} ${s2} ${sgn(U)} ?`,
      ans: { type: 'num', value: f(n) }, answerText: String(n),
      steps: [`Subtract ${sgn(c)} from all three parts: ${sgn(L - c)} ${s1} ${b}x ${s2} ${sgn(U - c)}`, `Divide by ${b}: ${sgn(lo)} ${s1} x ${s2} ${sgn(hi)}`, `Integers: ${ints.join(', ')}`, `Count: ${n}`] };
  });

  const LADDERS = [[25, 7, 24, 15, 20], [25, 15, 20, 7, 24], [50, 14, 48, 30, 40], [50, 30, 40, 14, 48], [65, 16, 63, 25, 60], [65, 25, 60, 33, 56], [65, 33, 56, 39, 52], [65, 16, 63, 39, 52], [10, 6, 8, 8, 6], [5, 3, 4, 4, 3]];
  add('g7-pythag', function chLadder(r) {
    const [L0, a0, h0, b0, h1] = r.pick(LADDERS); const k = L0 <= 10 ? r.pick([1, 2, 3]) : 1;
    const L = L0 * k, a = a0 * k, h = h0 * k, b = b0 * k, h2 = h1 * k, dn = h - h2;
    if (L0 > 10) {
      return { q: `A ${L * 10} cm pole leans against a wall with its foot ${a * 10} cm from the wall. The top slides ${dn * 10} cm down the wall. How far does the foot move away from the wall?`,
        ans: { type: 'num', value: f((b - a) * 10) }, answerText: (b - a) * 10 + ' cm', unit: 'cm',
        steps: [`Height = √(${L * 10}² − ${a * 10}²) = √${(L * L - a * a) * 100} = ${h * 10} cm`, `New height = ${h * 10} − ${dn * 10} = ${h2 * 10} cm`, `New distance = √(${L * 10}² − ${h2 * 10}²) = √${(L * L - h2 * h2) * 100} = ${b * 10} cm`, `Foot moves ${b * 10} − ${a * 10} = ${(b - a) * 10} cm`] };
    }
    return { q: `A ${L} m ladder leans against a wall with its foot ${a} m from the wall. The top slides ${dn} m down the wall. How far does the foot move away from the wall?`,
      ans: { type: 'num', value: f(b - a) }, answerText: (b - a) + ' m', unit: 'm',
      steps: [`Height = √(${L}² − ${a}²) = √${L * L - a * a} = ${h} m`, `New height = ${h} − ${dn} = ${h2} m`, `New distance = √(${L}² − ${h2}²) = √${L * L - h2 * h2} = ${b} m`, `Foot moves ${b} − ${a} = ${b - a} m`] };
  });

  add('g7-length', function chWheel(r) {
    const d = 7 * r.int(5, 12), n = r.int(2, 20) * 50;
    const C = 22 * d / 7, cm = C * n, m = cm / 100;
    return { q: `A bicycle wheel has a diameter of ${d} cm. How many complete turns does it make in travelling ${commas(fmtNum(m))} m? (π = 22/7)`,
      ans: { type: 'num', value: f(n) }, answerText: String(n),
      steps: [`Circumference = 22/7 × ${d} = ${C} cm`, `Distance = ${fmtNum(m)} × 100 = ${cm} cm`, `Turns = ${cm} ÷ ${C} = ${n}`] };
  });

  add('g7-area', function chPath(r) {
    const L = r.int(8, 30), W = r.int(5, L - 1), w = r.pick([1, 2, 3]), c = r.pick([250, 300, 350, 400, 450, 600, 800]);
    const A = (L + 2 * w) * (W + 2 * w), B = L * W, P = A - B, cost = P * c;
    return { q: `A rectangular garden ${L} m by ${W} m has a path ${w} m wide all round the <b>outside</b>. The path is paved at ${ksh(c)} per square metre. Find the cost of paving the path.`,
      ans: { type: 'num', value: f(cost) }, answerText: ksh(cost), unit: 'KES',
      steps: [`Outer rectangle = ${L + 2 * w} × ${W + 2 * w} = ${A} m²`, `Garden = ${L} × ${W} = ${B} m²`, `Path = ${A} − ${B} = ${P} m²`, `Cost = ${P} × ${c} = ${cost}`] };
  });

  add('g7-volume', function chJerricans(r) {
    const rad = r.pick([35, 70, 105, 140]), h = r.int(4, 20) * 10, j = r.pick([20, 10, 5]);
    const V = 22 * rad * rad * h / 7, Lt = V / 1000, need = Math.ceil(Lt / j);
    return { q: `A cylindrical tank has a radius of ${rad} cm and a height of ${h} cm. How many ${j}-litre jerricans of water are needed to fill it completely? (π = 22/7)`,
      ans: { type: 'num', value: f(need) }, answerText: String(need),
      steps: [`Volume = 22/7 × ${rad} × ${rad} × ${h} = ${commas(V)} cm³`, `Capacity = ${V} ÷ 1000 = ${fmtNum(Lt)} litres`, `${fmtNum(Lt)} ÷ ${j} = ${fmtNum(Lt / j)}`, Number.isInteger(Lt / j) ? `Jerricans needed: ${need}` : `A part-jerrican still has to be fetched, so round up: ${need}`] };
  });

  add('g7-speed', function chCatchUp(r) {
    const t0 = r.pick([0.5, 1, 1.5, 2]), v1 = r.pick([40, 50, 60, 70]), gap = r.pick([10, 20, 30, 40]);
    const v2 = v1 + gap, head = v1 * t0, t = head / gap, dist = v2 * t;
    if (!Number.isInteger(dist * 2)) return chCatchUp(r);
    const mins = t0 * 60;
    return { q: `A lorry leaves Nairobi at ${v1} km/h. ${mins} minutes later a car leaves the same place on the same road at ${v2} km/h. How far from Nairobi does the car catch up with the lorry?`,
      ans: { type: 'num', value: f(dist) }, answerText: fmtNum(dist) + ' km', unit: 'km',
      steps: [`Head start = ${v1} × ${fmtNum(t0)} = ${fmtNum(head)} km`, `The car gains ${v2} − ${v1} = ${gap} km every hour.`, `Time to catch up = ${fmtNum(head)} ÷ ${gap} = ${fmtNum(t)} h`, `Distance = ${v2} × ${fmtNum(t)} = ${fmtNum(dist)} km`] };
  });

  add('g7-temp', function chDay(r) {
    const a = r.int(-8, 6), up = r.int(2, 5), dn = r.int(1, 4);
    const noon = a + 6 * up, fall = 8 * dn, eve = noon - fall;
    return { q: `On a mountain the temperature at 6:00 a.m. was ${sgn(a)} °C. It rose by ${up} °C every hour until noon, then fell by ${dn} °C every hour until 8:00 p.m. What was the temperature at 8:00 p.m.?`,
      ans: { type: 'num', value: f(eve) }, answerText: sgn(eve) + ' °C', unit: '°C',
      steps: [`Rise = 6 × ${up} = ${6 * up} °C`, `Noon = ${sgn(a)} + ${6 * up} = ${sgn(noon)} °C`, `Fall = 8 × ${dn} = ${fall} °C`, `8 p.m. = ${sgn(noon)} − ${fall} = ${sgn(eve)} °C`] };
  });

  add('g7-money', function chSalary(r) {
    const B = r.int(8, 30) * 1000, T = r.int(5, 20) * 10000, E = r.int(2, 40) * 5000, rate = r.pick([2, 3, 4, 5, 6, 8, 10]);
    const S = T + E, C = E * rate / 100, X = B + C;
    return { q: `A saleswoman earns a basic salary of ${ksh(B)} a month plus ${rate}% commission on all sales <b>above</b> ${ksh(T)}. In March her sales were ${ksh(S)}. How much did she earn in March?`,
      ans: { type: 'num', value: f(X) }, answerText: ksh(X), unit: 'KES',
      steps: [`Sales above ${T} = ${S} − ${T} = ${E}`, `Commission = ${rate}/100 × ${E} = ${fmtNum(C)}`, `Earnings = ${B} + ${fmtNum(C)} = ${fmtNum(X)}`] };
  });

  add('g7-angles', function chPolygon(r) {
    const k = r.pick([2, 3, 4, 5, 8, 9]), E = 180 / (k + 1), n = 360 / E;
    return { q: `Each interior angle of a regular polygon is ${k} times the size of each exterior angle. How many sides does the polygon have?`,
      ans: { type: 'num', value: f(n) }, answerText: String(n),
      steps: [`Interior + exterior = 180°, and interior = ${k} × exterior, so ${k + 1} exteriors make 180°.`, `Exterior = 180 ÷ ${k + 1} = ${fmtNum(E)}°`, `Sides = 360 ÷ ${fmtNum(E)} = ${n}`] };
  });

  add('g7-data', function chPie(r) {
    const N = r.pick([36, 40, 45, 60, 72, 90, 120]), unit = 360 / N;
    const parts = [r.int(2, N / 4), r.int(2, N / 4), r.int(2, N / 4)];
    const rest = N - parts.reduce((s, x) => s + x, 0);
    const ang = parts.map((x) => x * unit), restA = rest * unit;
    return { q: `A pie chart shows how ${N} learners travel to school. Walking is ${fmtNum(ang[0])}°, bus is ${fmtNum(ang[1])}° and bicycle is ${fmtNum(ang[2])}°. The rest come by boda boda. How many learners come by boda boda?`,
      ans: { type: 'num', value: f(rest) }, answerText: String(rest),
      steps: [`Boda boda angle = 360 − ${fmtNum(ang[0])} − ${fmtNum(ang[1])} − ${fmtNum(ang[2])} = ${fmtNum(restA)}°`, `Learners = ${fmtNum(restA)}/360 × ${N} = ${rest}`] };
  });

  /* ================= GRADE 8 ================= */

  add('g8-integers', function chChain(r) {
    const a = r.nz(-8, 8), b = r.nz(-9, 9), dv = r.pick([-1, 1]) * r.int(2, 6), first = r.nz(-9, 9);
    const c = first * dv - a * b, top = a * b + c;
    if (c === 0) return chChain(r);
    const e = r.nz(-5, 5), f1 = r.int(-9, 9), g1 = r.nz(-9, 9);
    const second = e * (f1 - g1), v = first - second;
    return { q: `Work out: &nbsp; (${sgn(a)} × ${neg(b)} + ${neg(c)}) ÷ ${neg(dv)} − ${neg(e)} × (${sgn(f1)} − ${neg(g1)})`,
      ans: { type: 'num', value: f(v) }, answerText: sgn(v),
      steps: [`${sgn(a)} × ${neg(b)} = ${sgn(a * b)}`, `${sgn(a * b)} + ${neg(c)} = ${sgn(top)}`, `${sgn(top)} ÷ ${neg(dv)} = ${sgn(first)}`, `${sgn(f1)} − ${neg(g1)} = ${sgn(f1 - g1)}`, `${neg(e)} × ${neg(f1 - g1)} = ${sgn(second)}`, `${sgn(first)} − ${neg(second)} = ${sgn(v)}`] };
  });

  const nice = (r) => { let a, b; do { b = r.int(2, 9); a = r.int(1, b - 1); } while (gcd(a, b) !== 1); return f(a, b); };
  add('g8-fractions', function chComplex(r) {
    const A = nice(r).add(r.int(0, 2)), B = nice(r), C = nice(r).add(r.int(1, 3)), Dd = nice(r);
    const s = A.add(B), t = C.sub(Dd);
    if (t.n <= 0) return chComplex(r);
    const v = s.div(t);
    if (v.d > 24 || Math.abs(v.n) > 120) return chComplex(r);
    const rec = f(t.d, t.n);
    return { q: `Work out and give your answer in its simplest form: &nbsp; (${A.mixed()} + ${B}) ÷ (${C.mixed()} − ${Dd})`,
      ans: { type: 'num', value: v, simplest: true }, answerText: v.mixed(),
      steps: [`${A} + ${B} = ${s}`, `${C} − ${Dd} = ${t}`, `${s} ÷ ${t} = ${s} × ${rec}`, `= ${v}`, ...(v.isInt() || Math.abs(v.n) < v.d ? [] : [`= ${v.mixed()}`])] };
  });

  add('g8-decimals', function chMixedRecurring(r) {
    const a = r.int(1, 9), b = r.int(0, 9);
    if (a === b) return chMixedRecurring(r);
    const v = f(10 * a + b - a, 90);
    return { q: `Express 0.${a}${String(b).repeat(4)}… (only the ${b} recurs) as a fraction in its simplest form.`,
      ans: { type: 'num', value: v, simplest: true }, answerText: String(v),
      ctx: { kind: 'equation', sol: { r: v }, letters: ['r'] },
      steps: [`Let r = 0.${a}${String(b).repeat(3)}…`, `10r = ${a}.${String(b).repeat(3)}…`, `100r = ${a}${b}.${String(b).repeat(3)}…`, `100r − 10r = ${10 * a + b} − ${a}`, `90r = ${10 * a + b - a}`, `r = ${10 * a + b - a}/90`, `r = ${v}`] };
  });

  add('g8-squares', function chTiles(r) {
    const s = r.pick([0.2, 0.25, 0.4, 0.5]), A = f(s).mul(f(s));
    const nL = r.int(8, 30), nW = r.int(6, nL), Lm = f(s).mul(nL), Wm = f(s).mul(nW), n = nL * nW;
    return { q: `A square floor tile has an area of ${D(A)} m². How many tiles are needed to cover a floor ${D(Lm)} m long and ${D(Wm)} m wide?`,
      ans: { type: 'num', value: f(n) }, answerText: String(n),
      steps: [`Side = √${D(A)} = ${fmtNum(s)} m`, `Along the length = ${D(Lm)} ÷ ${fmtNum(s)} = ${nL}`, `Along the width = ${D(Wm)} ÷ ${fmtNum(s)} = ${nW}`, `Tiles = ${nL} × ${nW} = ${n}`] };
  });

  add('g8-ratio', function chNewRatio(r) {
    let a, b; do { a = r.int(1, 7); b = r.int(1, 7); } while (gcd(a, b) !== 1);
    const m = r.int(3, 15), k = r.int(2, 20);
    const B = a * m + k, Gs = b * m, g = gcd(B, Gs), c = B / g, d = Gs / g;
    if (c * b - d * a <= 0 || c > 12 || d > 12) return chNewRatio(r);
    return { q: `The ratio of boys to girls in a club is ${a} : ${b}. After ${k} more boys join, the ratio becomes ${c} : ${d}. How many girls are in the club?`,
      ans: { type: 'num', value: f(Gs) }, answerText: String(Gs),
      ctx: { kind: 'equation', sol: { m: f(m) }, letters: ['m'] },
      steps: [`Let boys = ${a}m and girls = ${b}m.`, `${d}(${ex([[a, 'm'], [k, '']])}) = ${c} × ${b}m`, `${ex([[d * a, 'm'], [d * k, '']])} = ${c * b}m`, `${d * k} = ${c * b - d * a}m`, `m = ${m}`, `Girls: ${b} × ${m} = ${Gs}`] };
  });

  add('g8-algexp', function chFactor2(r) {
    const [u, v] = r.pick([['a', 'b'], ['x', 'y'], ['m', 'n'], ['p', 'q']]);
    let g, p, q2, s; do { g = r.int(2, 8); p = r.int(1, 6); q2 = r.nz(-6, 6); s = r.nz(-9, 9); } while (gcd(gcd(p, Math.abs(q2)), Math.abs(s)) !== 1);
    const qtxt = ex([[g * p, u + '²' + v], [g * q2, u + v + '²'], [g * s, u + v]]);
    const outer = g + u + v, inner = ex([[p, u], [q2, v], [s, '']]);
    const ans = `${outer}(${inner})`;
    return { q: `Factorise completely: &nbsp; ${qtxt}`, ans: { type: 'expr', value: ans.replace(/−/g, '-').replace(/²/g, '^2'), form: 'factor' }, answerText: ans,
      ctx: { kind: 'identity', letters: [u, v] },
      steps: [`Every term has a factor of ${g}, ${u} and ${v}.`, `${qtxt.replace(/²/g, '^2')} = ${ans}`] };
  });

  add('g8-simul', function chLegs(r) {
    const c = r.int(5, 60), k = r.int(3, 40), Hd = c + k, L = 2 * c + 4 * k;
    return { q: `A farmer keeps chickens and cows only. Altogether the animals have ${Hd} heads and ${L} legs. Let c be the number of chickens and k the number of cows. Find c and k.`,
      ans: { type: 'pair', labels: ['c', 'k'], values: [f(c), f(k)] }, answerText: `c = ${c}, k = ${k}`,
      ctx: { kind: 'simul', sol: { c: f(c), k: f(k) }, letters: ['c', 'k'] },
      steps: [`c + k = ${Hd}`, `2c + 4k = ${L}`, `Multiply the first by 2:`, `2c + 2k = ${2 * Hd}`, `Subtract: 2k = ${L - 2 * Hd}`, `k = ${k}`, `c = ${c}`] };
  });

  add('g8-circles', function chTrack(r) {
    const d = 7 * r.int(4, 12), L = r.int(5, 20) * 10, laps = r.int(2, 8);
    const ends = 22 * d / 7, P = 2 * L + ends, total = P * laps;
    return { q: `A running track has two straight sides of ${L} m joined by two semicircular ends of diameter ${d} m. An athlete runs ${laps} laps. How far does she run? (π = 22/7)`,
      ans: { type: 'num', value: f(total) }, answerText: commas(total) + ' m', unit: 'm',
      steps: [`Two semicircles make one circle: 22/7 × ${d} = ${ends} m`, `One lap = 2 × ${L} + ${ends} = ${P} m`, `Distance = ${P} × ${laps} = ${total} m`] };
  });

  add('g8-area', function chPaint(r) {
    const rad = r.pick([0.7, 1.4, 2.1, 0.35, 3.5]), h = r.int(2, 8), c = r.pick([50, 80, 120, 150, 200]);
    const curved = f(44, 7).mul(f(rad)).mul(h), top = f(22, 7).mul(f(rad)).mul(f(rad)), A = curved.add(top), cost = A.mul(c);
    return { q: `The outside of a closed cylindrical water tank of radius ${fmtNum(rad)} m and height ${h} m is to be painted, except the bottom. Paint costs ${ksh(c)} per square metre. Find the cost. (π = 22/7)`,
      ans: { type: 'num', value: cost, dp: 2 }, answerText: ksh(D(cost)), unit: 'KES',
      steps: [`Curved surface = 2 × 22/7 × ${fmtNum(rad)} × ${h} = ${D(curved)} m²`, `Top = 22/7 × ${fmtNum(rad)} × ${fmtNum(rad)} = ${D(top)} m²`, `Area = ${D(curved)} + ${D(top)} = ${D(A)} m²`, `Cost = ${D(A)} × ${c} = ${D(cost)}`] };
  });

  add('g8-money', function chHP(r) {
    const C = r.int(10, 80) * 1000, dp = r.pick([10, 20, 25]), pc = r.pick([10, 12, 15, 20, 25, 30]), n = r.pick([6, 10, 12, 15, 20, 24]);
    const Dp = C * dp / 100, P = C * (100 + pc) / 100, inst = (P - Dp) / n;
    if (!Number.isInteger(inst)) return chHP(r);
    const T = inst * n, E = P - C;
    return { q: `A television costs ${ksh(C)} cash. On hire purchase you pay a deposit of ${dp}% of the cash price and then ${n} monthly instalments of ${ksh(inst)}. By what percentage is the hire purchase price more than the cash price?`,
      ans: { type: 'num', value: f(pc) }, answerText: pc + '%', unit: '%',
      steps: [`Deposit = ${dp}/100 × ${C} = ${Dp}`, `Instalments = ${n} × ${inst} = ${T}`, `Hire purchase price = ${Dp} + ${T} = ${P}`, `Extra = ${P} − ${C} = ${E}`, `Percentage = ${E}/${C} × 100 = ${pc}%`] };
  });

  add('g8-graphs', function chIntercept(r) {
    const m = r.nz(-4, 4), c = r.int(-8, 8), x1 = r.int(-5, 3), x2 = x1 + r.int(1, 4);
    const y1 = m * x1 + c, y2 = m * x2 + c;
    return { q: `A straight line passes through the points (${sgn(x1)}, ${sgn(y1)}) and (${sgn(x2)}, ${sgn(y2)}). Where does it cross the y-axis? (Give the y-value.)`,
      ans: { type: 'num', value: f(c) }, answerText: 'y = ' + sgn(c),
      steps: [`Gradient = (${sgn(y2)} − ${neg(y1)}) ÷ (${sgn(x2)} − ${neg(x1)}) = ${sgn(y2 - y1)} ÷ ${x2 - x1} = ${sgn(m)}`, `y-intercept = ${sgn(y1)} − ${neg(m)} × ${neg(x1)} = ${sgn(c)}`] };
  });

  add('g8-scale', function chMapArea(r) {
    const S = r.pick([10000, 20000, 25000, 50000, 100000]), A = r.int(2, 40);
    const km = S / 100000, sq = f(S, 100000).mul(f(S, 100000)), act = sq.mul(A);
    return { q: `On a map of scale 1 : ${commas(S)}, a forest covers ${A} cm². What is the actual area of the forest in km²?`,
      ans: { type: 'num', value: act }, answerText: D(act) + ' km²', unit: 'km²',
      steps: [`1 cm on the map stands for ${commas(S)} cm, which is ${fmtNum(km)} km.`, `1 cm² stands for ${fmtNum(km)} × ${fmtNum(km)} = ${D(sq)} km²`, `Actual area = ${A} × ${D(sq)} = ${D(act)} km²`] };
  });

  add('g8-solids', function chOpenBox(r) {
    const L = r.int(10, 60), W = r.int(8, L), Hh = r.int(5, 30);
    const base = L * W, sides = 2 * L * Hh + 2 * W * Hh, A = base + sides;
    return { q: `An open box (no lid) is ${L} cm long, ${W} cm wide and ${Hh} cm high. What area of cardboard is needed to make it?`,
      ans: { type: 'num', value: f(A) }, answerText: commas(A) + ' cm²', unit: 'cm²',
      steps: [`Base = ${L} × ${W} = ${base} cm²`, `Long sides = 2 × ${L} × ${Hh} = ${2 * L * Hh} cm²`, `Short sides = 2 × ${W} × ${Hh} = ${2 * W * Hh} cm²`, `Total = ${base} + ${2 * L * Hh} + ${2 * W * Hh} = ${A} cm²`] };
  });

  add('g8-data', function chSixth(r) {
    const n = r.int(4, 9), m = r.int(20, 80), m2 = m + r.nz(-6, 8);
    const T1 = n * m, T2 = (n + 1) * m2, x = T2 - T1;
    if (x <= 0 || x > 100) return chSixth(r);
    return { q: `The mean mark of ${n} learners is ${m}. When one more learner's mark is added, the mean becomes ${m2}. What mark did the new learner get?`,
      ans: { type: 'num', value: f(x) }, answerText: String(x),
      steps: [`Total of ${n} = ${n} × ${m} = ${T1}`, `Total of ${n + 1} = ${n + 1} × ${m2} = ${T2}`, `New mark = ${T2} − ${T1} = ${x}`] };
  });

  add('g8-probability', function chTwoDice(r) {
    const kind = r.int(0, 2);
    const all = []; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) all.push([i, j]);
    let s, test, label;
    if (kind === 0) { s = r.int(3, 11); test = (p) => p[0] + p[1] === s; label = `a total of ${s}`; }
    else if (kind === 1) { s = r.int(7, 11); test = (p) => p[0] + p[1] >= s; label = `a total of at least ${s}`; }
    else { s = r.pick([6, 12, 4, 8]); test = (p) => (p[0] * p[1]) % s === 0; label = `a product that is a multiple of ${s}`; }
    const fav = all.filter(test), v = f(fav.length, 36);
    return { q: `Two fair six-sided dice are thrown together. What is the probability of getting ${label}?`,
      ans: { type: 'num', value: v, simplest: true }, answerText: String(v),
      steps: [`Possible outcomes: 6 × 6 = 36`, `Favourable outcomes: ${fav.map((p) => '(' + p.join(',') + ')').join(' ')} → ${fav.length}`, `P = ${fav.length}/36 = ${v}`] };
  });

  /* ================= SCIENCE ================= */

  add('g7s-apparatus', function chDisplacement(r) {
    const v1 = r.int(20, 60), dv = r.pick([4, 5, 8, 10, 12, 15, 20, 25]), dens = r.pick([2, 2.5, 2.7, 3, 4, 7.5, 8, 11.3]);
    const m = f(dens).mul(dv), v2 = v1 + dv;
    return { q: `A measuring cylinder holds ${v1} cm³ of water. A stone of mass ${D(m)} g is lowered into it and the water level rises to ${v2} cm³. Find the density of the stone in g/cm³.`,
      ans: { type: 'num', value: f(dens) }, answerText: fmtNum(dens) + ' g/cm³', unit: 'g/cm³',
      steps: [`Volume of stone = ${v2} − ${v1} = ${dv} cm³`, `Density = mass ÷ volume = ${D(m)} ÷ ${dv} = ${fmtNum(dens)} g/cm³`] };
  });

  add('g8s-pressure', function chBrick(r) {
    // masses match a brick density of about 2,000 kg/m³
    const [a, b, c, m] = r.pick([[0.2, 0.1, 0.05, 2], [0.25, 0.1, 0.05, 2.5], [0.4, 0.2, 0.1, 16], [0.5, 0.2, 0.1, 20], [0.25, 0.2, 0.1, 10], [0.3, 0.15, 0.1, 9]]);
    const W = m * 10;
    const big = f(a).mul(f(b)), small = f(b).mul(f(c));
    const most = r.next() < 0.5;
    const A = most ? small : big, P = f(W).div(A);
    return { q: `A block of mass ${m} kg measures ${fmt(a)} m by ${fmt(b)} m by ${fmt(c)} m. Find the <b>${most ? 'greatest' : 'least'}</b> pressure it can exert when resting on a flat surface. (Take weight = mass × 10.)`,
      ans: { type: 'num', value: P }, answerText: D(P) + ' N/m²', unit: 'N/m²',
      steps: [`Weight = ${m} × 10 = ${W} N`, most ? `Greatest pressure is on the smallest face: ${fmt(b)} × ${fmt(c)} = ${D(small)} m²` : `Least pressure is on the largest face: ${fmt(a)} × ${fmt(b)} = ${D(big)} m²`, `Pressure = ${W} ÷ ${D(A)} = ${D(P)} N/m²`] };
  });

  add('g8s-pressure', function chLiquid(r) {
    const liq = r.pick([['water', 1000], ['sea water', 1030], ['paraffin', 800], ['mercury', 13600], ['cooking oil', 900]]);
    const h = r.pick([0.5, 1, 2, 3, 5, 10, 20]), P = h * liq[1] * 10;
    return { q: `Find the pressure due to ${liq[0]} (density ${commas(liq[1])} kg/m³) at a depth of ${fmt(h)} m. (Liquid pressure = depth × density × 10.)`,
      ans: { type: 'num', value: f(P) }, answerText: commas(fmt(P)) + ' N/m²', unit: 'N/m²',
      steps: ['Pressure = depth × density × 10', `= ${fmt(h)} × ${liq[1]} × 10`, `= ${fmt(P)} N/m²`] };
  });

  add('g8s-cell', function chActualSize(r) {
    const e = r.pick([5, 10, 15]), o = r.pick([10, 40, 100]), Mg = e * o;
    const actual = r.pick([0.002, 0.005, 0.01, 0.02, 0.025, 0.04, 0.05, 0.1]);
    const img = f(actual).mul(Mg);
    if (Number(img) > 80 || Number(img) < 2) return chActualSize(r);
    return { q: `A cell is viewed using an eyepiece of ×${e} and an objective of ×${o}. Its image is ${D(img)} mm long. What is the actual length of the cell in mm?`,
      ans: { type: 'num', value: f(actual) }, answerText: fmt(actual) + ' mm', unit: 'mm',
      steps: [`Magnification = ${e} × ${o} = ${Mg}`, `Actual size = image size ÷ magnification`, `= ${D(img)} ÷ ${Mg}`, `= ${fmt(actual)} mm`] };
  });

  add('g8s-transport', function chPotatoMass(r) {
    const m0 = r.pick([4, 5, 8, 10, 12.5, 20, 25]), pc = r.pick([4, 8, 10, 12, 16, 20]) * (r.next() < 0.5 ? 1 : -1);
    const m1 = f(m0).mul(f(100 + pc, 100));
    const conc = pc > 0;
    return { q: `A potato cylinder had a mass of ${fmt(m0)} g. It was left in a solution for an hour and its mass became ${D(m1)} g. Find the percentage ${pc > 0 ? "increase" : "decrease"} in mass.`,
      ans: { type: 'num', value: f(Math.abs(pc)) }, answerText: Math.abs(pc) + '%', unit: '%',
      steps: [`Change = ${conc ? D(m1) + ' − ' + fmt(m0) : fmt(m0) + ' − ' + D(m1)} = ${D(m1.sub(m0).abs())} g`, `Percentage = ${D(m1.sub(m0).abs())}/${fmt(m0)} × 100 = ${Math.abs(pc)}%`, conc ? 'Mass went up, so water entered by osmosis: the solution was less concentrated than the cell sap.' : 'Mass went down, so water left by osmosis: the solution was more concentrated than the cell sap.'] };
  });
})(typeof window !== 'undefined' ? window : globalThis);

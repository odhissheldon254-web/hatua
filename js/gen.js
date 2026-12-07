/* Shared helpers for writing topics and question generators. */
(function (G) {
  'use strict';
  const H = G.H;
  const { F, commas, fmtNum } = H;

  const f = (n, d = 1) => new F(n, d);
  const M = (x) => (x instanceof F ? x.mixed() : fmtNum(x));
  const ksh = (x) => 'KES ' + commas(typeof x === 'number' ? fmtNum(x) : x);
  const MINUS = '−';
  const neg = (x) => (x < 0 ? '(' + MINUS + Math.abs(x) + ')' : String(x)); // bracket negatives
  const sgn = (x) => (x < 0 ? MINUS + Math.abs(x) : String(x));

  /** multiple choice. correct: html string, wrong: array of html strings */
  function mcq(r, correct, wrong) {
    const seen = new Set([correct]);
    const ds = [];
    for (const w of wrong) if (!seen.has(w)) { seen.add(w); ds.push(w); }
    const opts = r.shuffle([correct].concat(ds.slice(0, 3)));
    return { type: 'mcq', options: opts, correct: opts.indexOf(correct) };
  }

  /** linear expression text from [[coef, 'var'], ...]; coef can be number or F */
  function ex(terms, opts = {}) {
    let s = '';
    for (const [c0, v] of terms) {
      const c = c0 instanceof F ? c0 : f(c0);
      if (c.n === 0) continue;
      const a = c.abs();
      const negv = c.n < 0;
      let body;
      if (v === '') body = M(a);
      else if (a.eq(1)) body = v;
      else if (a.isInt()) body = a.n + v;
      else body = a.n === 1 ? v + '/' + a.d : a.n + v + '/' + a.d;
      if (!s) s = (negv ? MINUS : '') + body;
      else s += (negv ? ' ' + MINUS + ' ' : ' + ') + body;
    }
    return s || '0';
  }

  /** number line svg for an inequality interval {lo, loInc, hi, hiInc} over [min,max] */
  function numberLine(iv, min, max) {
    const W = 300, pad = 18, y = 26;
    const X = (v) => pad + ((v - min) / (max - min)) * (W - 2 * pad);
    let s = `<svg class="nl" viewBox="0 0 ${W} 48" role="img" aria-label="number line"><line x1="6" y1="${y}" x2="${W - 6}" y2="${y}" stroke="currentColor" stroke-width="1.5"/>`;
    s += `<path d="M${W - 6} ${y} l-7 -4 v8z" fill="currentColor"/><path d="M6 ${y} l7 -4 v8z" fill="currentColor"/>`;
    for (let v = min; v <= max; v++) s += `<line x1="${X(v)}" y1="${y - 4}" x2="${X(v)}" y2="${y + 4}" stroke="currentColor"/><text x="${X(v)}" y="${y + 17}" font-size="10" text-anchor="middle" fill="currentColor">${v < 0 ? MINUS + Math.abs(v) : v}</text>`;
    const lo = iv.lo ? Number(iv.lo) : null, hi = iv.hi ? Number(iv.hi) : null;
    const x1 = lo != null ? X(lo) : 8, x2 = hi != null ? X(hi) : W - 8;
    s += `<line x1="${x1}" y1="${y - 10}" x2="${x2}" y2="${y - 10}" stroke="#0b7a53" stroke-width="3"/>`;
    if (lo == null) s += `<path d="M8 ${y - 10} l8 -4 v8z" fill="#0b7a53"/>`;
    if (hi == null) s += `<path d="M${W - 8} ${y - 10} l-8 -4 v8z" fill="#0b7a53"/>`;
    const dot = (x, inc) => `<circle cx="${x}" cy="${y - 10}" r="4.5" fill="${inc ? '#0b7a53' : '#fff'}" stroke="#0b7a53" stroke-width="2"/>`;
    if (lo != null) s += dot(x1, iv.loInc);
    if (hi != null) s += dot(x2, iv.hiInc);
    return s + '</svg>';
  }

  /** simple bar chart svg. data: [[label, value]] */
  function barChart(data, opts = {}) {
    const W = 340, Hh = 200, l = 40, b = 30, t = 14;
    const max = opts.max || Math.max(...data.map((d) => d[1]));
    const step = opts.step || 5;
    const top = Math.ceil(max / step) * step;
    const bw = (W - l - 10) / data.length;
    const Y = (v) => Hh - b - (v / top) * (Hh - b - t);
    let s = `<svg class="chart" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${opts.title || 'bar graph'}">`;
    for (let v = 0; v <= top; v += step) s += `<line x1="${l}" x2="${W - 6}" y1="${Y(v)}" y2="${Y(v)}" stroke="#d9d4c7" stroke-width="1"/><text x="${l - 6}" y="${Y(v) + 3.5}" font-size="10" text-anchor="end" fill="currentColor">${v}</text>`;
    data.forEach(([lab, v], i) => {
      const x = l + i * bw + bw * 0.18;
      s += `<rect x="${x}" y="${Y(v)}" width="${bw * 0.64}" height="${Y(0) - Y(v)}" fill="#0b7a53" rx="2"/><text x="${x + bw * 0.32}" y="${Hh - b + 14}" font-size="10" text-anchor="middle" fill="currentColor">${lab}</text>`;
    });
    s += `<line x1="${l}" y1="${Y(0)}" x2="${W - 6}" y2="${Y(0)}" stroke="currentColor"/><line x1="${l}" y1="${t - 4}" x2="${l}" y2="${Y(0)}" stroke="currentColor"/>`;
    if (opts.yLabel) s += `<text x="10" y="${(Hh - b) / 2}" font-size="10" fill="currentColor" transform="rotate(-90 10 ${(Hh - b) / 2})" text-anchor="middle">${opts.yLabel}</text>`;
    return s + '</svg>';
  }

  /** line graph svg. data: [[label, value]] */
  function lineGraph(data, opts = {}) {
    const W = 340, Hh = 200, l = 40, b = 30, t = 14;
    const minV = opts.min != null ? opts.min : 0;
    const step = opts.step || 5;
    const top = Math.ceil(Math.max(...data.map((d) => d[1])) / step) * step;
    const bw = (W - l - 20) / (data.length - 1);
    const Y = (v) => Hh - b - ((v - minV) / (top - minV)) * (Hh - b - t);
    let s = `<svg class="chart" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="line graph">`;
    for (let v = minV; v <= top; v += step) s += `<line x1="${l}" x2="${W - 6}" y1="${Y(v)}" y2="${Y(v)}" stroke="#d9d4c7"/><text x="${l - 6}" y="${Y(v) + 3.5}" font-size="10" text-anchor="end" fill="currentColor">${v}</text>`;
    const pts = data.map(([, v], i) => [l + 10 + i * bw, Y(v)]);
    s += `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="#0b7a53" stroke-width="2.5"/>`;
    data.forEach(([lab], i) => { s += `<circle cx="${pts[i][0]}" cy="${pts[i][1]}" r="3.5" fill="#0b7a53"/><text x="${pts[i][0]}" y="${Hh - b + 14}" font-size="10" text-anchor="middle" fill="currentColor">${lab}</text>`; });
    s += `<line x1="${l}" y1="${Y(minV)}" x2="${W - 6}" y2="${Y(minV)}" stroke="currentColor"/><line x1="${l}" y1="${t - 4}" x2="${l}" y2="${Y(minV)}" stroke="currentColor"/>`;
    if (opts.yLabel) s += `<text x="10" y="${(Hh - b) / 2}" font-size="10" fill="currentColor" transform="rotate(-90 10 ${(Hh - b) / 2})" text-anchor="middle">${opts.yLabel}</text>`;
    return s + '</svg>';
  }

  /** coordinate grid with labelled points. pts: [[label, x, y]] */
  function grid(pts, R = 6) {
    const S = 260, c = S / 2, u = (S - 30) / (2 * R);
    const X = (x) => c + x * u, Y = (y) => c - y * u;
    let s = `<svg class="grid" viewBox="0 0 ${S} ${S}" role="img" aria-label="coordinate grid">`;
    for (let i = -R; i <= R; i++) {
      s += `<line x1="${X(i)}" y1="${Y(-R)}" x2="${X(i)}" y2="${Y(R)}" stroke="#e3ded2"/><line x1="${X(-R)}" y1="${Y(i)}" x2="${X(R)}" y2="${Y(i)}" stroke="#e3ded2"/>`;
      if (i !== 0) s += `<text x="${X(i)}" y="${c + 11}" font-size="8" text-anchor="middle" fill="currentColor">${i < 0 ? MINUS + -i : i}</text><text x="${c - 4}" y="${Y(i) + 3}" font-size="8" text-anchor="end" fill="currentColor">${i < 0 ? MINUS + -i : i}</text>`;
    }
    s += `<line x1="${X(-R)}" y1="${c}" x2="${X(R)}" y2="${c}" stroke="currentColor" stroke-width="1.3"/><line x1="${c}" y1="${Y(-R)}" x2="${c}" y2="${Y(R)}" stroke="currentColor" stroke-width="1.3"/>`;
    s += `<text x="${X(R) + 2}" y="${c - 4}" font-size="10" fill="currentColor">x</text><text x="${c + 4}" y="${Y(R) - 2}" font-size="10" fill="currentColor">y</text><text x="${c - 4}" y="${c + 11}" font-size="8" text-anchor="end" fill="currentColor">0</text>`;
    for (const [lab, x, y] of pts) s += `<circle cx="${X(x)}" cy="${Y(y)}" r="4" fill="#c2410c"/><text x="${X(x) + 6}" y="${Y(y) - 6}" font-size="12" font-weight="700" fill="#c2410c">${lab}</text>`;
    return s + '</svg>';
  }

  /** one question from a bank of [question, correct, [wrong…], explanation] rows */
  function fact(r, bank) {
    const [q, a, wrong, why] = r.pick(bank);
    return { q, ans: mcq(r, a, r.shuffle(wrong)), answerText: a, steps: [].concat(why), ctx: { kind: 'words' } };
  }

  H.G = { f, M, ksh, MINUS, neg, sgn, mcq, ex, numberLine, barChart, lineGraph, grid, fact, fmt: fmtNum };
  H.TOPICS = H.TOPICS || [];
  H.addTopic = (t) => H.TOPICS.push(Object.assign({ subject: 'maths' }, t));
  /** subjects in the order shown; a subject appears once it has topics */
  H.SUBJECTS = [
    { id: 'maths', name: 'Mathematics', short: 'Maths' },
    { id: 'sci', name: 'Integrated Science', short: 'Science' },
    { id: 'eng', name: 'English', short: 'English' },
    { id: 'kis', name: 'Kiswahili', short: 'Kiswahili' },
    { id: 'sst', name: 'Social Studies', short: 'Social St.' },
    { id: 'pts', name: 'Pre-Technical Studies', short: 'Pre-Tech' },
    { id: 'agr', name: 'Agriculture and Nutrition', short: 'Agriculture' },
    { id: 're', name: 'Christian Religious Education', short: 'CRE' },
    { id: 'cas', name: 'Creative Arts and Sports', short: 'Creative Arts' },
  ];
  /** a topic made from a question bank: rows of [question, right answer, [3 wrong answers], explanation].
      The rows are split into groups of 4 so an assessment draws from every part of the topic. */
  H.addBankTopic = (t, rows, extra) => {
    const gens = [];
    for (let i = 0; i < rows.length; i += 4) { const part = rows.slice(i, i + 4); gens.push((r) => fact(r, part)); }
    H.addTopic(Object.assign({}, t, { gens: gens.concat(extra || []) }));
  };
  /** More fact rows for a topic made with addBankTopic. New generators go at the END, so saved
      attempts (which remember a generator's index) still rebuild the same questions. */
  H.addBankRows = (id, rows) => {
    const t = H.TOPICS.find((x) => x.id === id);
    if (!t) throw new Error('addBankRows: no topic ' + id);
    for (let i = 0; i < rows.length; i += 4) { const part = rows.slice(i, i + 4); t.gens.push((r) => fact(r, part)); }
  };
  /** Hard (challenge) fact rows: reasoning and application questions. Marked .hard, so the topic gets a
      Challenge tab and about a third of each assessment comes from them. Added at the END like addBankRows. */
  H.addHardRows = (id, rows) => {
    const t = H.TOPICS.find((x) => x.id === id);
    if (!t) throw new Error('addHardRows: no topic ' + id);
    for (let i = 0; i < rows.length; i += 3) { const part = rows.slice(i, i + 3); const g = (r) => fact(r, part); g.hard = true; t.gens.push(g); }
  };
  /** Pick n questions for a topic assessment: every generator is used in turn (so the whole topic is covered),
      and no question text appears twice. About a third of the questions come from the topic's hard
      (challenge) generators when it has any (v10: assessments are 15 questions, with tough ones in them).
      If a generator has no new question left, another generator of the same kind is tried, then any.
      A repeat is kept only when the whole topic has fewer than n different questions.
      Returns [{ genIndex, seed }]. */
  H.pickAssessment = (t, newSeed, n) => {
    const all = [...t.gens.keys()], R = H.rng(newSeed());
    const hard = all.filter((i) => t.gens[i].hard), easy = all.filter((i) => !t.gens[i].hard);
    const nHard = hard.length && easy.length ? Math.round(n / 3) : (hard.length ? n : 0);
    const fill = (pool, k) => { const o = []; while (o.length < k) o.push(...R.shuffle(pool)); return o.slice(0, k); };
    const order = R.shuffle(fill(hard, nHard).concat(fill(easy, n - nHard)));
    const used = new Set(), out = [];
    const textOf = (gi, seed) => { const q = t.gens[gi](H.rng(seed)); return q && q.q; };
    for (const first of order) {
      const same = (t.gens[first].hard ? hard : easy).filter((g) => g !== first);
      const other = (t.gens[first].hard ? easy : hard);
      let got = null, fallback = null;
      for (const gi of [first].concat(R.shuffle(same), R.shuffle(other))) {
        for (let k = 0; k < 60 && !got; k++) {
          const seed = newSeed(), q = textOf(gi, seed);
          if (!fallback) fallback = { genIndex: gi, seed };
          if (q != null && !used.has(q)) { used.add(q); got = { genIndex: gi, seed }; }
        }
        if (got) break;
      }
      out.push(got || fallback);
    }
    return out;
  };
  H.subjectOf = (id) => H.SUBJECTS.find((x) => x.id === id) || H.SUBJECTS[0];
})(typeof window !== 'undefined' ? window : globalThis);

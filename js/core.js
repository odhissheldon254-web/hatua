/* Hatua core maths engine: exact fractions, expression parsing, algebra,
   answer checking and the line-by-line working checker.
   Plain script (no modules) so it runs from file:// and in Node tests. */
(function (G) {
  'use strict';
  const H = (G.H = G.H || {});

  /* ---------------- integers ---------------- */
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { const t = a % b; a = b; b = t; } return a; }
  function lcm(a, b) { return (a / gcd(a, b)) * b; }
  function isPrime(n) { if (n < 2 || !Number.isInteger(n)) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; }
  function primeFactors(n) { const out = []; let m = n; for (let p = 2; p * p <= m; p++) while (m % p === 0) { out.push(p); m /= p; } if (m > 1) out.push(m); return out; }
  H.gcd = gcd; H.lcm = lcm; H.isPrime = isPrime; H.primeFactors = primeFactors;

  /* ---------------- exact fractions ---------------- */
  class Overflow extends Error {}
  class F {
    constructor(n, d = 1) {
      if (d === 0) throw new Error('Division by zero');
      if (!Number.isInteger(n) || !Number.isInteger(d)) {
        const f = F.fromDecimal(n / d);
        n = f.n; d = f.d;
      }
      if (!Number.isSafeInteger(n) || !Number.isSafeInteger(d)) throw new Overflow('too big');
      if (d < 0) { n = -n; d = -d; }
      const g = gcd(n, d) || 1;
      this.n = n / g || 0; // avoid -0
      this.d = d / g;
    }
    static of(x) { return x instanceof F ? x : Number.isInteger(x) ? new F(x, 1) : F.fromDecimal(x); }
    static fromDecimal(x) {
      // exact conversion of a decimal written in base 10 (e.g. 0.1 -> 1/10)
      let s = String(x);
      if (/e/i.test(s)) s = Number(x).toFixed(12).replace(/0+$/, '');
      const m = /^(-?)(\d*)\.?(\d*)$/.exec(s);
      if (!m) throw new Error('bad number ' + s);
      const frac = m[3] || '';
      const d = Math.pow(10, frac.length);
      const n = parseInt((m[2] || '0') + frac, 10) * (m[1] ? -1 : 1);
      return new F(n, d);
    }
    add(o) { o = F.of(o); return new F(this.n * o.d + o.n * this.d, this.d * o.d); }
    sub(o) { o = F.of(o); return new F(this.n * o.d - o.n * this.d, this.d * o.d); }
    mul(o) { o = F.of(o); return new F(this.n * o.n, this.d * o.d); }
    div(o) { o = F.of(o); if (o.n === 0) throw new Error('Division by zero'); return new F(this.n * o.d, this.d * o.n); }
    neg() { return new F(-this.n, this.d); }
    abs() { return new F(Math.abs(this.n), this.d); }
    pow(k) {
      if (!Number.isInteger(k)) throw new Error('non-integer power');
      let r = new F(1), b = k < 0 ? new F(this.d, this.n) : this;
      for (let i = 0; i < Math.abs(k); i++) r = r.mul(b);
      return r;
    }
    eq(o) { o = F.of(o); return this.n === o.n && this.d === o.d; }
    cmp(o) { o = F.of(o); return Math.sign(this.n * o.d - o.n * this.d); }
    isInt() { return this.d === 1; }
    valueOf() { return this.n / this.d; }
    toString() { return this.d === 1 ? String(this.n) : this.n + '/' + this.d; }
    /** mixed number text e.g. "2 1/3", "-1 1/2" */
    mixed() {
      if (this.d === 1 || Math.abs(this.n) < this.d) return this.toString();
      const s = this.n < 0 ? '-' : '';
      const a = Math.abs(this.n);
      return s + Math.floor(a / this.d) + ' ' + (a % this.d) + '/' + this.d;
    }
    /** terminating decimal text if possible, else null */
    decimal() {
      let d = this.d; while (d % 2 === 0) d /= 2; while (d % 5 === 0) d /= 5;
      if (d !== 1) return null;
      return fmtNum(this.n / this.d);
    }
  }
  H.F = F; H.Overflow = Overflow;

  /** format a JS number cleanly (no float noise) */
  function fmtNum(x, maxDp = 10) {
    if (!isFinite(x)) return String(x);
    let s = Number(x.toFixed(maxDp)).toString();
    if (/e/.test(s)) s = x.toFixed(maxDp).replace(/\.?0+$/, '');
    return s;
  }
  /** format with thousands separators */
  function commas(x) {
    const s = typeof x === 'string' ? x : fmtNum(x);
    const [i, d] = s.split('.');
    const neg = i[0] === '-';
    const body = (neg ? i.slice(1) : i).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (neg ? '-' : '') + body + (d ? '.' + d : '');
  }
  /** round half away from zero, decimal-safe */
  function roundDp(x, dp) {
    const v = Number(x);
    const s = Math.sign(v) || 1;
    return s * Number(Math.round(Number(Math.abs(v) + 'e' + dp)) + 'e-' + dp);
  }
  /** fixed dp string */
  function toDp(x, dp) { return roundDp(x, dp).toFixed(dp); }
  H.fmtNum = fmtNum; H.commas = commas; H.roundDp = roundDp; H.toDp = toDp;

  /** text for a value: F -> mixed; number -> clean */
  function show(v) { return v instanceof F ? v.mixed() : fmtNum(v); }
  H.show = show;

  /* ---------------- seeded random ---------------- */
  function rng(seed) {
    let a = (seed >>> 0) || 1;
    const next = () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const r = {
      next,
      int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)),
      pick: (arr) => arr[Math.floor(next() * arr.length)],
      nz: (lo, hi) => { let v; do v = lo + Math.floor(next() * (hi - lo + 1)); while (v === 0); return v; },
      shuffle: (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
      sample: (arr, k) => r.shuffle(arr).slice(0, k),
    };
    return r;
  }
  H.rng = rng;

  /* ---------------- normalising written maths ---------------- */
  const UNIT_RE = /(\d|\))\s*(km\/h|kmph|m\/s|km²|km\^2|cm³|cm\^3|cm²|cm\^2|mm²|mm\^2|m³|m\^3|m²|m\^2|ml|mls|litres?|liters?|ltrs?|km|cm|mm|dm|dam|hm|kg|mg|ha|hrs?|hours?|mins?|minutes?|secs?|seconds?|days?|weeks?|years?|yrs?|months?|°C|°F|°|deg|degrees|ksh|kes|shs|sh|bob|units?|pts?|people|pupils|learners|students|cows|goats|marks|items|pieces|pens|books|m|g|l|h|s|K|t)(?![a-zA-Z])/g;

  function baseNormalize(s) {
    return String(s)
      .replace(/[−–—]/g, '-')
      .replace(/[×·∙✕]/g, '*')
      .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (m) => '^' + [...m].map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join(''))
      .replace(/√/g, 'sqrt').replace(/π/g, 'pi')
      .replace(/<=|=</g, '≤').replace(/>=|=>/g, '≥')
      .replace(/(\d),(?=\d{3}(?!\d))/g, '$1')
      .replace(/(\d),(?=\d{3}(?!\d))/g, '$1')
      .replace(/ /g, ' ');
  }

  /** prepare one side of a line for parsing. mode: 'arith' | 'algebra' */
  function prepSide(s, mode) {
    let t = baseNormalize(s).trim();
    t = t.replace(/^(so|then|hence|therefore|thus|answer|ans|∴|⇒|->|→)\s*:?\s*/i, '');
    t = t.replace(/[∴⇒→]/g, '');
    if (mode === 'arith') {
      t = t.replace(/\b(ksh|kes|shs|sh)\.?\s*(?=[\d(-])/gi, '');
      t = t.replace(/\/=\s*$/, '');
      t = t.replace(/(\d|\))\s*[xX]\s*(?=[\d(.])/g, '$1*');
      t = t.replace(/(\d|\))\s*[xX]\s*(?=[\d(.])/g, '$1*');
      t = t.replace(UNIT_RE, '$1');
      t = t.replace(UNIT_RE, '$1');
      t = t.replace(/\bof\b/g, '*');
    }
    return t.trim();
  }
  H.prepSide = prepSide;

  /* ---------------- tokenizer + parser ---------------- */
  class NotMath extends Error {}
  H.NotMath = NotMath;

  function tokenize(s, mode, letters) {
    const toks = [];
    let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (c === ' ' || c === '\t') { i++; continue; }
      const num = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i));
      if (num) {
        // mixed number: 2 1/3 (int, single space, int/int)
        const mix = /^(\d+) +(\d+)\/(\d+)(?![\d.])/.exec(s.slice(i));
        if (mix && !/\./.test(num[1]) && Number(mix[2]) < Number(mix[3]) && Number(mix[3]) > 0) {
          const w = Number(mix[1]), a = Number(mix[2]), b = Number(mix[3]);
          toks.push({ t: 'num', v: new F(w * b + a, b) });
          i += mix[0].length; continue;
        }
        const fr = /^(\d+)\/(\d+)(?![\d.])/.exec(s.slice(i));
        if (fr && Number(fr[2]) > 0) {
          toks.push({ t: 'num', v: new F(Number(fr[1]), Number(fr[2])), frac: true });
          i += fr[0].length; continue;
        }
        let txt = num[1];
        if (txt.endsWith('.')) txt = txt.slice(0, -1);
        toks.push({ t: 'num', v: F.fromDecimal(Number(txt) === 0 ? 0 : txt), raw: txt });
        i += num[1].length; continue;
      }
      const id = /^[a-zA-Z]+/.exec(s.slice(i));
      if (id) {
        const w = id[0];
        if (w === 'sqrt' || w === 'pi') toks.push({ t: 'id', v: w });
        else if (mode === 'algebra' && w.length <= 3 && (!letters || [...w].every((ch) => letters.includes(ch)))) for (const ch of w) toks.push({ t: 'var', v: ch });
        else throw new NotMath(w);
        i += w.length; continue;
      }
      if ('+-*/^()%'.includes(c)) { toks.push({ t: 'op', v: c }); i++; continue; }
      if (c === '÷' || c === ':' && mode === 'ratio') { toks.push({ t: 'op', v: '/' }); i++; continue; }
      if (c === '[' || c === '{') { toks.push({ t: 'op', v: '(' }); i++; continue; }
      if (c === ']' || c === '}') { toks.push({ t: 'op', v: ')' }); i++; continue; }
      throw new NotMath(c);
    }
    return toks;
  }

  function parse(src, mode, letters) {
    const toks = tokenize(src, mode, letters);
    if (!toks.length) throw new NotMath('empty');
    let p = 0;
    const peek = () => toks[p];
    const isOp = (v) => toks[p] && toks[p].t === 'op' && toks[p].v === v;
    function expr() {
      let a = term();
      while (isOp('+') || isOp('-')) { const op = toks[p++].v; a = { t: 'bin', op, a, b: term() }; }
      return a;
    }
    function startsPrimary(tk) { return tk && (tk.t === 'num' || tk.t === 'var' || tk.t === 'id' || (tk.t === 'op' && tk.v === '(')); }
    function term() {
      let a = group();
      while (isOp('*') || isOp('/')) { const op = toks[p++].v; a = { t: 'bin', op, a, b: group() }; }
      return a;
    }
    // implicit multiplication binds tighter than × and ÷ (20ab ÷ 4ab = 5)
    function group() {
      let a = unary();
      while (startsPrimary(peek())) {
        if (peek().t === 'num' && (a.t === 'num' || a.t === 'pct' || a.t === 'neg')) throw new NotMath('two numbers');
        a = { t: 'bin', op: '*', a, b: power() };
      }
      return a;
    }
    function unary() {
      if (isOp('-')) { p++; return { t: 'neg', a: unary() }; }
      if (isOp('+')) { p++; return unary(); }
      return power();
    }
    function power() {
      const b = postfix();
      if (isOp('^')) { p++; return { t: 'bin', op: '^', a: b, b: unary() }; }
      return b;
    }
    function postfix() {
      let a = primary();
      while (isOp('%')) { p++; a = { t: 'pct', a }; }
      return a;
    }
    function primary() {
      const tk = toks[p++];
      if (!tk) throw new NotMath('end');
      if (tk.t === 'num') return { t: 'num', v: tk.v, raw: tk.raw };
      if (tk.t === 'var') return { t: 'var', v: tk.v };
      if (tk.t === 'id') {
        if (tk.v === 'pi') return { t: 'pi' };
        return { t: 'sqrt', a: power() };
      }
      if (tk.t === 'op' && tk.v === '(') {
        const e = expr();
        if (!isOp(')')) throw new NotMath('missing )');
        p++;
        return { t: 'paren', a: e };
      }
      throw new NotMath('unexpected ' + tk.v);
    }
    const e = expr();
    if (p !== toks.length) throw new NotMath('trailing');
    return e;
  }
  H.parse = parse;

  function hasNode(ast, kind) {
    if (!ast || typeof ast !== 'object') return false;
    if (ast.t === kind) return true;
    return hasNode(ast.a, kind) || hasNode(ast.b, kind);
  }

  /* numeric evaluation: returns F when exact, JS number otherwise.
     pctMode: 'div' => 5% = 0.05, 'ignore' => 5% = 5 */
  function evalNum(ast, vars, pctMode = 'div') {
    const rec = (n) => evalNum(n, vars, pctMode);
    const num = (v) => (v instanceof F ? v.n / v.d : v);
    const lift = (a, b, fop, nop) => {
      if (a instanceof F && b instanceof F) { try { return fop(a, b); } catch (e) { if (e instanceof Overflow) return nop(num(a), num(b)); throw e; } }
      return nop(num(a), num(b));
    };
    switch (ast.t) {
      case 'num': return ast.v;
      case 'paren': return rec(ast.a);
      case 'pi': return Math.PI;
      case 'var': {
        if (vars && ast.v in vars) return F.of(vars[ast.v]);
        throw new NotMath('var ' + ast.v);
      }
      case 'neg': { const a = rec(ast.a); return a instanceof F ? a.neg() : -a; }
      case 'pct': { const a = rec(ast.a); if (pctMode === 'ignore') return a; return a instanceof F ? a.div(100) : a / 100; }
      case 'sqrt': {
        const a = rec(ast.a);
        if (num(a) < 0) throw new NotMath('sqrt negative');
        if (a instanceof F) {
          const rn = Math.round(Math.sqrt(a.n)), rd = Math.round(Math.sqrt(a.d));
          if (rn * rn === a.n && rd * rd === a.d) return new F(rn, rd);
        }
        return Math.sqrt(num(a));
      }
      case 'bin': {
        const a = rec(ast.a), b = rec(ast.b);
        switch (ast.op) {
          case '+': return lift(a, b, (x, y) => x.add(y), (x, y) => x + y);
          case '-': return lift(a, b, (x, y) => x.sub(y), (x, y) => x - y);
          case '*': return lift(a, b, (x, y) => x.mul(y), (x, y) => x * y);
          case '/':
            if (num(b) === 0) throw new NotMath('div0');
            return lift(a, b, (x, y) => x.div(y), (x, y) => x / y);
          case '^':
            if (b instanceof F && b.isInt() && Math.abs(b.n) <= 30) {
              if (a instanceof F) { try { return a.pow(b.n); } catch (e) { if (!(e instanceof Overflow)) throw e; } }
              return Math.pow(num(a), b.n);
            }
            return Math.pow(num(a), num(b));
        }
      }
    }
    throw new NotMath('node ' + ast.t);
  }
  H.evalNum = evalNum;

  /* ---------------- polynomials (multivariate, rational coefficients) ---------------- */
  function monoKey(m) { return Object.keys(m).filter((k) => m[k] !== 0).sort().map((k) => k + (m[k] === 1 ? '' : '^' + m[k])).join(''); }
  function keyMono(k) { const m = {}; const re = /([a-z])(?:\^(-?\d+))?/gi; let x; while ((x = re.exec(k))) m[x[1]] = (m[x[1]] || 0) + (x[2] ? Number(x[2]) : 1); return m; }
  class Poly {
    constructor(map) { this.t = new Map(); if (map) for (const [k, v] of map) if (v.n !== 0) this.t.set(k, v); }
    static c(f) { const p = new Poly(); f = F.of(f); if (f.n !== 0) p.t.set('', f); return p; }
    static v(name) { const p = new Poly(); p.t.set(name, new F(1)); return p; }
    add(o) { const m = new Map(this.t); for (const [k, v] of o.t) m.set(k, (m.get(k) || new F(0)).add(v)); return new Poly(m); }
    neg() { const m = new Map(); for (const [k, v] of this.t) m.set(k, v.neg()); return new Poly(m); }
    sub(o) { return this.add(o.neg()); }
    mul(o) {
      const m = new Map();
      for (const [k1, v1] of this.t) for (const [k2, v2] of o.t) {
        const a = keyMono(k1), b = keyMono(k2);
        for (const x in b) a[x] = (a[x] || 0) + b[x];
        const k = monoKey(a);
        m.set(k, (m.get(k) || new F(0)).add(v1.mul(v2)));
      }
      return new Poly(m);
    }
    div(o) {
      if (o.t.size !== 1) throw new NotMath('divide by non-monomial');
      const [[k2, v2]] = [...o.t];
      const inv = keyMono(k2);
      const m = new Map();
      for (const [k1, v1] of this.t) {
        const a = keyMono(k1);
        for (const x in inv) a[x] = (a[x] || 0) - inv[x];
        const k = monoKey(a);
        m.set(k, (m.get(k) || new F(0)).add(v1.div(v2)));
      }
      return new Poly(m);
    }
    pow(k) { if (!Number.isInteger(k) || k < 0 || k > 12) throw new NotMath('power'); let r = Poly.c(1); for (let i = 0; i < k; i++) r = r.mul(this); return r; }
    eq(o) { if (this.t.size !== o.t.size) return false; for (const [k, v] of this.t) { const w = o.t.get(k); if (!w || !w.eq(v)) return false; } return true; }
    isConst() { return this.t.size === 0 || (this.t.size === 1 && this.t.has('')); }
    constVal() { return this.t.get('') || new F(0); }
    vars() { const s = new Set(); for (const k of this.t.keys()) for (const x in keyMono(k)) s.add(x); return [...s].sort(); }
    at(vals) {
      let tot = new F(0);
      for (const [k, v] of this.t) {
        let term = v; const m = keyMono(k);
        for (const x in m) { if (!(x in vals)) throw new NotMath('missing ' + x); term = term.mul(F.of(vals[x]).pow(m[x])); }
        tot = tot.add(term);
      }
      return tot;
    }
    /** coefficients for a linear expression in one variable: {a, b} with a*v + b */
    linear(v) {
      let a = new F(0), b = new F(0);
      for (const [k, c] of this.t) { if (k === '') b = c; else if (k === v) a = c; else return null; }
      return { a, b };
    }
  }
  H.Poly = Poly;

  function evalPoly(ast) {
    switch (ast.t) {
      case 'num': return Poly.c(ast.v);
      case 'paren': return evalPoly(ast.a);
      case 'var': return Poly.v(ast.v);
      case 'neg': return evalPoly(ast.a).neg();
      case 'pi': case 'sqrt': case 'pct': throw new NotMath('not polynomial');
      case 'bin': {
        const a = evalPoly(ast.a), b = evalPoly(ast.b);
        if (ast.op === '+') return a.add(b);
        if (ast.op === '-') return a.sub(b);
        if (ast.op === '*') return a.mul(b);
        if (ast.op === '/') { if (b.t.size === 0) throw new NotMath('div0'); return a.div(b); }
        if (ast.op === '^') { if (!b.isConst() || !b.constVal().isInt()) throw new NotMath('power'); return a.pow(b.constVal().n); }
      }
    }
    throw new NotMath('node');
  }
  H.evalPoly = evalPoly;
  H.polyOf = (s) => evalPoly(parse(prepSide(s, 'algebra'), 'algebra'));

  /* ---------------- reading answers ---------------- */
  function stripAnswer(s) {
    let t = String(s).trim();
    t = t.replace(/^[a-zA-Z]\s*[=≈]\s*/, ''); // "x = 4"
    t = t.replace(/^[a-zA-Z ]{3,}[=≈]\s*/, ''); // "Area = 25"
    t = t.replace(/^(?:[A-Za-z]{2,}\.?\s+)+(?=[-\u2212\d.(])/, ''); // "Profit of KES 375"
    t = t.replace(/\s*(?:per\s+|\/\s*)(?:kg|km|litre|liter|l|hour|hr|h|day|month|year|item|person|m|cm)\.?$/i, ''); // "289 per kg"
    return t;
  }
  /** parse a numeric answer -> F | number | null */
  function readNumber(s) {
    const t = prepSide(stripAnswer(s), 'arith');
    if (!t) return null;
    try { const v = evalNum(parse(t, 'arith'), null, 'div'); return v; } catch (e) { return null; }
  }
  H.readNumber = readNumber;

  const toN = (v) => (v instanceof F ? v.n / v.d : v);
  H.toN = toN;
  function sameValue(a, b, rel = 1e-9) {
    if (a instanceof F && b instanceof F) return a.eq(b);
    const x = toN(a), y = toN(b);
    return Math.abs(x - y) <= rel * Math.max(1, Math.abs(x), Math.abs(y));
  }
  H.sameValue = sameValue;

  /** is the typed fraction in simplest form? returns null when fine, or a message */
  function fractionFormIssue(raw) {
    const t = baseNormalize(stripAnswer(raw)).replace(/\s+/g, ' ').trim();
    const re = /(\d+)[a-z]*\s*\/\s*(\d+)/g; let m;
    while ((m = re.exec(t))) {
      const a = Number(m[1]), b = Number(m[2]);
      if (b === 1) return 'Write a whole number instead of ' + a + '/1.';
      if (gcd(a, b) > 1) return 'Correct value, but ' + a + '/' + b + ' is not in its simplest form.';
    }
    return null;
  }

  function parseTime(s) {
    const t = String(s).toLowerCase().replace(/\s+/g, '').replace(/\./g, ':').replace(/hrs?|h$/, '');
    let m = /^(\d{1,2}):?(\d{2})(am|pm|a:m:|p:m:)?$/.exec(t.replace(/:(?=(am|pm|a:m:|p:m:))/, ''));
    if (!m) return null;
    let h = Number(m[1]); const min = Number(m[2]);
    if (min > 59) return null;
    const ap = m[3] ? m[3][0] : null;
    if (ap) { if (h < 1 || h > 12) return null; if (ap === 'a' && h === 12) h = 0; if (ap === 'p' && h !== 12) h += 12; }
    else if (h > 23) return null;
    return h * 60 + min;
  }
  H.parseTime = parseTime;

  function parseIneq(s, v) {
    // returns {lo, loInc, hi, hiInc} with F or null
    const t = baseNormalize(s).replace(/\s+/g, '');
    const parts = t.split(/(<|>|≤|≥)/).filter((x) => x !== '');
    const read = (x) => { try { const r = evalNum(parse(prepSide(x, 'arith'), 'arith')); return r instanceof F ? r : F.fromDecimal(roundDp(r, 9)); } catch (e) { return null; } };
    const flip = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' };
    const out = { lo: null, loInc: false, hi: null, hiInc: false };
    const apply = (op, val) => {
      // x op val
      if (op === '<' || op === '≤') { if (out.hi) return false; out.hi = val; out.hiInc = op === '≤'; }
      else { if (out.lo) return false; out.lo = val; out.loInc = op === '≥'; }
      return true;
    };
    if (parts.length === 3) {
      const [a, op, b] = parts;
      if (a === v) { const val = read(b); return val && apply(op, val) ? out : null; }
      if (b === v) { const val = read(a); return val && apply(flip[op], val) ? out : null; }
      return null;
    }
    if (parts.length === 5 && parts[2] === v) {
      const a = read(parts[0]), b = read(parts[4]);
      if (!a || !b) return null;
      if (!apply(flip[parts[1]], a)) return null;
      if (!apply(parts[3], b)) return null;
      return out;
    }
    return null;
  }
  H.parseIneq = parseIneq;
  function ineqText(iv, v) {
    const s = (f) => show(f);
    if (iv.lo && iv.hi) return s(iv.lo) + (iv.loInc ? ' ≤ ' : ' < ') + v + (iv.hiInc ? ' ≤ ' : ' < ') + s(iv.hi);
    if (iv.lo) return v + (iv.loInc ? ' ≥ ' : ' > ') + s(iv.lo);
    return v + (iv.hiInc ? ' ≤ ' : ' < ') + s(iv.hi);
  }
  H.ineqText = ineqText;
  function sameIneq(a, b) {
    const f = (x, y) => (x === null && y === null) || (x && y && x.eq(y));
    return f(a.lo, b.lo) && f(a.hi, b.hi) && (!a.lo || a.loInc === b.loInc) && (!a.hi || a.hiInc === b.hiInc);
  }

  function topLevelTerms(s) {
    const t = baseNormalize(s).replace(/\s+/g, '');
    let depth = 0, n = 1;
    for (let i = 0; i < t.length; i++) {
      const c = t[i];
      if (c === '(') depth++; else if (c === ')') depth--;
      else if ((c === '+' || c === '-') && depth === 0 && i > 0 && !'*/^('.includes(t[i - 1])) n++;
    }
    return n;
  }

  /**
   * Check a typed answer against a question's answer spec.
   * returns {ok: boolean, msg: string}
   */
  function checkAnswer(spec, input) {
    const raw = input == null ? '' : input;
    const empty = Array.isArray(raw) ? raw.some((x) => String(x).trim() === '') : String(raw).trim() === '';
    if (empty && spec.type !== 'task') return { ok: false, msg: 'No answer given.' };
    switch (spec.type) {
      case 'num': {
        const v = readNumber(raw);
        if (v === null) return { ok: false, msg: 'Could not read that as a number.' };
        const want = spec.value;
        if (spec.tol != null) {
          return { ok: Math.abs(toN(v) - toN(want)) <= spec.tol + 1e-9, msg: Math.abs(toN(v) - toN(want)) <= spec.tol + 1e-9 ? '' : 'Measurements within ' + spec.tol + ' of the true value are accepted.' };
        }
        if (spec.dp != null) {
          const R = roundDp(toN(want), spec.dp);
          if (sameValue(v, want) || Math.abs(toN(v) - R) < 1e-9) return { ok: true, msg: '' };
          if (roundDp(toN(v), spec.dp) === R && Math.abs(toN(v) - toN(want)) < Math.pow(10, -spec.dp))
            return { ok: true, msg: 'Correct. Next time round to ' + spec.dp + ' decimal place' + (spec.dp === 1 ? '' : 's') + '.' };
          return { ok: false, msg: '' };
        }
        if (!sameValue(v, want, spec.rel || 1e-9)) return { ok: false, msg: '' };
        if (spec.simplest) { const issue = fractionFormIssue(raw); if (issue) return { ok: false, msg: issue }; }
        return { ok: true, msg: '' };
      }
      case 'mcq': return { ok: Number(raw) === spec.correct, msg: '' };
      case 'time': {
        const m = parseTime(raw);
        if (m === null) return { ok: false, msg: 'Write the time like 14:30 or 2:30 pm.' };
        if (spec.ampm && !/[ap]\.?\s*m/i.test(raw)) return { ok: false, msg: 'Give the 12-hour time with a.m. or p.m.' };
        if (spec.ampm === false && /[ap]\.?\s*m/i.test(raw)) return { ok: false, msg: 'Give the time in the 24-hour system (no a.m./p.m.).' };
        return { ok: m === spec.minutes, msg: '' };
      }
      case 'primefac': {
        let t = baseNormalize(raw).replace(/\s+/g, '').replace(/[xX]/g, '*');
        const parts = t.split('*').filter(Boolean);
        const fs = [];
        for (const p of parts) {
          const m = /^(\d+)(?:\^(\d+))?$/.exec(p);
          if (!m) return { ok: false, msg: 'Write it like 2^3 × 3 or 2 × 2 × 2 × 3.' };
          for (let i = 0; i < Number(m[2] || 1); i++) fs.push(Number(m[1]));
        }
        if (fs.some((f) => !isPrime(f))) return { ok: false, msg: 'Every factor must be a prime number.' };
        const prod = fs.reduce((a, b) => a * b, 1);
        return { ok: prod === spec.n, msg: prod === spec.n ? '' : 'Those primes multiply to ' + prod + ', not ' + spec.n + '.' };
      }
      case 'ratio': {
        const parts = baseNormalize(raw).replace(/\s+/g, '').split(':');
        if (parts.length !== spec.parts.length) return { ok: false, msg: 'Write the ratio like 2 : 3.' };
        const nums = parts.map((p) => Number(p));
        if (nums.some((x) => !isFinite(x))) return { ok: false, msg: 'Write the ratio like 2 : 3.' };
        const same = nums.every((x, i) => x === spec.parts[i]);
        if (same) return { ok: true, msg: '' };
        // equivalent but not simplest?
        const k = nums[0] / spec.parts[0];
        if (k > 0 && nums.every((x, i) => Math.abs(x - k * spec.parts[i]) < 1e-9)) return { ok: false, msg: 'Equivalent, but not in its simplest form.' };
        return { ok: false, msg: '' };
      }
      case 'ineq': {
        const iv = parseIneq(raw, spec.v);
        if (!iv) return { ok: false, msg: 'Write it like ' + spec.v + ' > 3 or -1 < ' + spec.v + ' ≤ 4.' };
        return { ok: sameIneq(iv, spec.value), msg: '' };
      }
      case 'pair': {
        const vals = raw.map((x) => readNumber(x));
        if (vals.some((x) => x === null)) return { ok: false, msg: 'Fill in both values as numbers.' };
        const ok = vals.every((x, i) => sameValue(x, spec.values[i]));
        return { ok, msg: '' };
      }
      case 'expr': {
        let p;
        try { p = H.polyOf(raw); } catch (e) { return { ok: false, msg: 'Could not read that expression. Use letters, numbers, + − × ÷ and brackets.' }; }
        const want = H.polyOf(spec.value);
        if (!p.eq(want)) return { ok: false, msg: '' };
        const t = baseNormalize(raw).replace(/\s+/g, '');
        if (spec.form === 'simplify') {
          if (/\([^()]*[+\-][^()]*\)/.test(t.slice(1))) return { ok: false, msg: 'Equivalent, but remove the brackets to simplify fully.' };
          if (topLevelTerms(t) > want.t.size) return { ok: false, msg: 'Equivalent, but collect the like terms fully.' };
          const issue = fractionFormIssue(raw); if (issue) return { ok: false, msg: issue };
        }
        if (spec.form === 'factor') {
          const m = /^(-?[0-9]*[a-z]*(?:\^\d+)?[a-z]*)\*?\((.+)\)$/.exec(t);
          if (!m || m[1] === '' || m[1] === '-') return { ok: false, msg: 'Equivalent, but not factorised. Take the common factor outside a bracket.' };
          let inner;
          try { inner = H.polyOf(m[2]); } catch (e) { return { ok: false, msg: 'Could not read the bracket.' }; }
          const coefs = [...inner.t.values()];
          if (coefs.some((c) => !c.isInt())) return { ok: false, msg: 'Keep whole-number coefficients inside the bracket.' };
          const g = coefs.reduce((a, c) => gcd(a, c.n), 0);
          if (g > 1) return { ok: false, msg: 'Not fully factorised: ' + g + ' still divides every term in the bracket.' };
          const keys = [...inner.t.keys()].map(keyMono);
          const common = Object.keys(keys[0]).filter((x) => keys.every((k) => (k[x] || 0) > 0));
          if (common.length) return { ok: false, msg: 'Not fully factorised: ' + common.join(', ') + ' is still common to every term.' };
        }
        return { ok: true, msg: '' };
      }
      case 'stdform': {
        const t = baseNormalize(raw).replace(/\s+/g, '').replace(/[xX]/g, '*');
        const m = /^(-?\d+(?:\.\d+)?)\*10\^\(?(-?\d+)\)?$/.exec(t);
        if (!m) return { ok: false, msg: 'Write it in the form A × 10^n, for example 3.4 × 10^5.' };
        const A = Number(m[1]);
        if (Math.abs(A) < 1 || Math.abs(A) >= 10) return { ok: false, msg: 'In standard form the first number must be at least 1 and less than 10.' };
        const v = F.fromDecimal(m[1]).mul(new F(10).pow(Number(m[2])));
        return { ok: v.eq(spec.value), msg: '' };
      }
      case 'task': return { ok: null, msg: 'Your teacher will mark this task.' };
    }
    return { ok: false, msg: 'Unknown question type.' };
  }
  H.checkAnswer = checkAnswer;

  /* ---------------- working checker ---------------- */
  function writtenDp(part) {
    const t = prepSide(part, 'arith').replace(/%$/, '').trim();
    const m = /(-?\d+)\.(\d+)$/.exec(t);
    if (m) return m[2].length;
    const z = /[1-9](0+)$/.exec(t); // 900000 written as an approximation: rounded to the hundred-thousands
    return z ? -z[1].length : 0;
  }

  /**
   * Check student working line by line.
   * ctx: { kind: 'arith'|'identity'|'equation'|'simul'|'inequality', sol: {x: F}, ineq: {v, value}, vars: {a: 2} }
   * returns [{line, status: 'ok'|'warn'|'bad'|'skip', msg}]
   */
  function checkWorking(text, ctx = {}) {
    const kind = ctx.kind || 'arith';
    if (kind === 'words') return String(text || '').split(/\n/).map((line) => ({ line, status: 'skip', msg: '' }));
    const algebra = kind !== 'arith';
    const lines = String(text || '').split(/\n/);
    const out = [];
    let carry = null; // last value of previous line, for lines starting with "="
    for (const line of lines) {
      const res = { line, status: 'skip', msg: '' };
      out.push(res);
      if (!line.trim()) continue;
      // "√64 = 8 and √81 = 9" or "a = 2; b = 3": check each clause on its own
      const clauses = line.split(/\s+and\s+|;\s*/i).filter((c) => c.trim());
      if (clauses.length > 1 && clauses.every((c) => /[=≈<>≤≥]/.test(c))) {
        const rank = { skip: 0, ok: 1, warn: 2, bad: 3 };
        for (const c of checkWorking(clauses.join('\n'), ctx)) if (rank[c.status] > rank[res.status]) { res.status = c.status; res.msg = c.msg; }
        carry = null;
        continue;
      }
      const norm = baseNormalize(line);

      // inequality lines
      if (/[<>≤≥]/.test(norm)) {
        if (kind === 'inequality' && ctx.ineq) {
          const r = checkIneqLine(norm, ctx.ineq);
          if (r) { res.status = r.status; res.msg = r.msg; }
        }
        carry = null;
        continue;
      }

      // label prefix "Step 1:" / "Area:" (not ratios like 2:3)
      let body = norm;
      const lab = /^([^:=]*[a-zA-Z]{3,}[^:=]*):(.*)$/.exec(body);
      if (lab) body = lab[2];

      const pieces = body.split(/(≈|≅|~=|=)/);
      const parts = [], ops = [];
      for (let i = 0; i < pieces.length; i++) { if (i % 2 === 0) parts.push(pieces[i]); else ops.push(pieces[i] === '=' ? '=' : '≈'); }
      if (parts.length === 1) { carry = null; continue; }

      const vals = parts.map((p) => evalPart(p, algebra, ctx));
      if (parts[0].trim() === '' && carry) vals[0] = carry;
      // unitless steps inherit the unit of the next quantity in the chain (4 h = 4 × 60 = 240 min)
      for (let i = 0; i < vals.length; i++) {
        if (!vals[i] || vals[i].poly || vals[i].unit) continue;
        let u = null;
        for (let j = i + 1; j < vals.length && !u; j++) if (vals[j] && vals[j].unit) u = vals[j].unit;
        for (let j = i - 1; j >= 0 && !u; j--) if (vals[j] && vals[j].unit) u = vals[j].unit;
        if (u) vals[i] = Object.assign({}, vals[i], { unit: u });
      }

      let worst = 'skip', msg = '';
      const rank = { skip: 0, ok: 1, warn: 2, bad: 3 };
      for (let i = 1; i < parts.length; i++) {
        const a = vals[i - 1], b = vals[i];
        if (!a || !b) continue;
        const r = compareVals(a, b, ops[i - 1], parts[i], ctx);
        if (rank[r.status] > rank[worst]) { worst = r.status; msg = r.msg; }
      }
      res.status = worst; res.msg = msg;
      const last = vals[vals.length - 1];
      carry = last || null;
    }
    return out;
  }
  H.checkWorking = checkWorking;

  const UNITS = (() => {
    const u = {};
    const put = (dim, list) => list.forEach(([names, n, d]) => names.split(' ').forEach((nm) => (u[nm] = { dim, f: new F(n, d || 1), key: names.split(' ')[0] })));
    put('L', [['mm', 1, 1000], ['cm', 1, 100], ['dm', 1, 10], ['m', 1], ['dam', 10], ['hm', 100], ['km', 1000]]);
    put('A', [['mm^2 mm²', 1, 1000000], ['cm^2 cm²', 1, 10000], ['m^2 m²', 1], ['ha', 10000], ['km^2 km²', 1000000]]);
    put('V', [['cm^3 cm³ ml mls', 1, 1000000], ['m^3 m³', 1], ['l litre litres liter liters ltr ltrs', 1, 1000]]);
    put('M', [['mg', 1, 1000], ['g', 1], ['kg', 1000], ['t tonnes tonne', 1000000]]);
    put('T', [['s sec secs second seconds', 1], ['min mins minute minutes', 60], ['h hr hrs hour hours', 3600], ['day days', 86400]]);
    put('S', [['m/s', 1], ['km/h kmph', 5, 18]]);
    return u;
  })();
  function unitOf(part) {
    const t = baseNormalize(part).trim();
    const m = /(?:\d|\))\s*(km\/h|kmph|m\/s|[a-zA-Z]+(?:\^[23])?)\s*$/.exec(t);
    if (!m) return null;
    return UNITS[m[1]] || UNITS[m[1].toLowerCase()] || null;
  }

  function evalPart(p, algebra, ctx) {
    const raw = p.trim();
    if (!raw) return null;
    const hasPct = /%/.test(raw);
    if (algebra) {
      const t = prepSide(raw, 'algebra');
      try {
        const ast = parse(t, 'algebra', ctx.letters);
        if (hasNode(ast, 'var')) {
          try { return { poly: evalPoly(ast), pi: false }; } catch (e) { return null; }
        }
        const n = evalNum(ast, null, 'div');
        return { num: n, alt: hasPct ? evalNum(ast, null, 'ignore') : null, pi: hasNode(ast, 'pi') };
      } catch (e) { /* fall through to arithmetic with units */ }
    }
    const t = prepSide(raw, 'arith');
    try {
      const ast = parse(t, 'arith');
      return { num: evalNum(ast, null, 'div'), alt: hasPct ? evalNum(ast, null, 'ignore') : null, pi: hasNode(ast, 'pi'), unit: unitOf(raw) };
    } catch (e) { return null; }
  }

  function compareVals(a, b, op, bText, ctx) {
    if ((a.poly || b.poly) && (ctx.kind === 'equation' || ctx.kind === 'simul')) {
      if (!ctx.sol) return { status: 'skip', msg: '' };
      try {
        const lv = a.poly ? a.poly.at(ctx.sol) : a.num;
        const rv = b.poly ? b.poly.at(ctx.sol) : b.num;
        if (sameValue(lv, rv)) return { status: 'ok', msg: '' };
        return { status: 'bad', msg: 'This equation is not balanced with the earlier steps. Check what you did to both sides.' };
      } catch (e) { return { status: 'skip', msg: '' }; }
    }
    if (a.poly || b.poly) {
      const pa = a.poly || Poly.c(a.num instanceof F ? a.num : F.fromDecimal(roundDp(a.num, 9)));
      const pb = b.poly || Poly.c(b.num instanceof F ? b.num : F.fromDecimal(roundDp(b.num, 9)));
      if (pa.eq(pb)) return { status: 'ok', msg: '' };
      if (ctx.vars) {
        try { if (pa.at(ctx.vars).eq(pb.at(ctx.vars))) return { status: 'ok', msg: '' }; } catch (e) { /* ignore */ }
      }
      return { status: 'bad', msg: 'These two expressions are not equal.' };
    }
    if (a.unit && b.unit && a.unit.key !== b.unit.key) {
      if (a.unit.dim !== b.unit.dim) return { status: 'skip', msg: '' };
      const sc = (v, u) => (v instanceof F ? v.mul(u.f) : toN(v) * toN(u.f));
      a = Object.assign({}, a, { num: sc(a.num, a.unit), alt: null });
      b = Object.assign({}, b, { num: sc(b.num, b.unit), alt: null });
    }
    const lefts = [a.num].concat(a.alt != null ? [a.alt] : []);
    const rights = [b.num].concat(b.alt != null ? [b.alt] : []);
    const usesPi = a.pi || b.pi;
    const dp = writtenDp(bText);
    let approx = false;
    for (const x of lefts) for (const y of rights) {
      if (usesPi ? sameValue(x, y, 1.5e-3) : sameValue(x, y)) {
        if (op === '≈' && !usesPi) return { status: 'ok', msg: '' };
        return { status: 'ok', msg: '' };
      }
      const tol = 0.5 * Math.pow(10, -dp) * (1 + 1e-9) + 1e-12;
      if (Math.abs(toN(x) - toN(y)) <= tol && (dp > 0 || op === '≈')) approx = true;
      if (usesPi && Math.abs(toN(x) - toN(y)) <= Math.max(tol, 2e-3 * Math.abs(toN(x)))) approx = true;
    }
    if (approx) return op === '≈' ? { status: 'ok', msg: '' } : { status: 'warn', msg: 'Rounded value — fine, but write ≈ when you round.' };
    const show2 = (v) => (v instanceof F ? (v.decimal() || v.mixed()) : fmtNum(roundDp(v, 4)));
    return { status: 'bad', msg: show2(a.num) + ' is not equal to ' + show2(b.num) + '.' };
  }

  function checkIneqLine(norm, want) {
    const parts = norm.split(/(<|>|≤|≥)/);
    if (parts.length !== 3) return null;
    let L, R;
    try { L = H.polyOf(parts[0]); R = H.polyOf(parts[2]); } catch (e) { return null; }
    const d = L.sub(R); // d op 0
    const lin = d.linear(want.v);
    if (!lin || lin.a.n === 0) {
      if (lin && d.isConst()) return null;
      return null;
    }
    let op = parts[1];
    const val = lin.b.neg().div(lin.a);
    if (lin.a.n < 0) op = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' }[op];
    const iv = { lo: null, loInc: false, hi: null, hiInc: false };
    if (op === '<' || op === '≤') { iv.hi = val; iv.hiInc = op === '≤'; } else { iv.lo = val; iv.loInc = op === '≥'; }
    if (sameIneq(iv, want.value)) return { status: 'ok', msg: '' };
    return { status: 'bad', msg: 'This inequality does not have the same solution as the question. If you multiplied or divided by a negative number, reverse the sign.' };
  }

  /** does the working contain real working (not just the final answer)? */
  function workingIsEnough(text, spec) {
    const lines = String(text || '').split('\n').map((l) => l.trim()).filter(Boolean);
    if (!lines.length) return false;
    if (spec && spec.type === 'mcq') return lines.join(' ').length >= 8;
    if (spec && spec.type === 'task') return true;
    if (lines.length >= 2) return true;
    return /[=+\-×*÷/<>≤≥]/.test(baseNormalize(lines[0]).replace(/^\s*-/, '')) && lines[0].length >= 5;
  }
  H.workingIsEnough = workingIsEnough;

  /* ---------------- number words ---------------- */
  const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  function under1000(n) {
    const h = Math.floor(n / 100), r = n % 100;
    const parts = [];
    if (h) parts.push(ONES[h] + ' hundred');
    if (r) {
      const w = r < 20 ? ONES[r] : TENS[Math.floor(r / 10)] + (r % 10 ? '-' + ONES[r % 10] : '');
      parts.push((h ? 'and ' : '') + w);
    }
    return parts.join(' ');
  }
  function words(n) {
    if (n === 0) return 'zero';
    const groups = [[1e9, 'billion'], [1e6, 'million'], [1e3, 'thousand'], [1, '']];
    const parts = [];
    let rest = n;
    for (const [v, name] of groups) {
      const g = Math.floor(rest / v); rest %= v;
      if (!g) continue;
      let w = under1000(g);
      if (v === 1 && parts.length && g < 100) w = 'and ' + w;
      parts.push(w + (name ? ' ' + name : ''));
    }
    return parts.join(', ').replace(/, and /g, ' and ');
  }
  H.words = words;
})(typeof window !== 'undefined' ? window : globalThis);

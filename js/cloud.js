/* Hatua accounts: talks to Supabase when js/config.js is filled in.
   Until then a stand-in "server" in this browser behaves the same way
   (same functions, same rules), so everything can be tried before going live. */
(function (G) {
  'use strict';
  const H = G.H;
  const CFG = G.HATUA_CONFIG || {};
  const LIVE = !!(CFG.supabaseUrl && CFG.supabaseKey);
  const TS_KEY = 'hatua.tsess';

  H.uuid = function () {
    const b = new Uint8Array(16); crypto.getRandomValues(b);
    b[6] = (b[6] & 15) | 64; b[8] = (b[8] & 63) | 128;
    const h = Array.prototype.map.call(b, (x) => (x + 256).toString(16).slice(1)).join('');
    return h.slice(0, 8) + '-' + h.slice(8, 12) + '-' + h.slice(12, 16) + '-' + h.slice(16, 20) + '-' + h.slice(20);
  };
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* full */ } },
  };
  async function sha256(s) {
    const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
    return Array.prototype.map.call(new Uint8Array(d), (x) => (x + 256).toString(16).slice(1)).join('');
  }
  const linkParams = (raw) => new URLSearchParams(String(raw || '').replace(/^[#?]/, '').replace(/[#?]/g, '&'));
  function linkError(q) {
    if (!q.get('error') && !q.get('error_code')) return null;
    const d = (q.get('error_code') || '') + ' ' + (q.get('error_description') || '');
    return { error: /expired|invalid|otp/i.test(d) ? 'That email link has expired or was already used. Sign in with your email and password, or ask for a new link.' : (q.get('error_description') || 'That email link did not work.') };
  }
  class Offline extends Error { constructor() { super('offline'); this.offline = true; } }

  /* ======================= Supabase (live) ======================= */
  function live() {
    const base = CFG.supabaseUrl.replace(/\/+$/, '');
    // email links (confirm account, reset password) come back to this page
    const here = () => encodeURIComponent(location.origin + location.pathname);
    async function call(path, body, token, method = 'POST') {
      let r;
      const ctl = typeof AbortController === 'function' ? new AbortController() : null;
      const tm = ctl ? setTimeout(() => ctl.abort(), 20000) : null;
      try {
        r = await fetch(base + path, { method, signal: ctl ? ctl.signal : undefined,
          headers: { apikey: CFG.supabaseKey, Authorization: 'Bearer ' + (token || CFG.supabaseKey), 'Content-Type': 'application/json' },
          body: method === 'GET' ? undefined : JSON.stringify(body || {}) });
      } catch (e) { throw new Offline(); } finally { if (tm) clearTimeout(tm); }
      let j = null; try { j = await r.json(); } catch (e) { /* empty */ }
      if (!r.ok) return { error: authMsg(j), status: r.status };
      return j;
    }
    function authMsg(j) {
      const m = (j && (j.msg || j.error_description || j.message || j.error)) || 'Something went wrong. Try again.';
      if (/invalid login/i.test(m)) return 'Wrong email or password.';
      if (/not confirmed/i.test(m)) return 'Confirm your email first: open the link we emailed you.';
      if (/already registered/i.test(m)) return 'That email already has an account. Sign in instead.';
      if (/password/i.test(m) && /least/i.test(m)) return 'Use a password of at least 8 characters.';
      if (/JWT|jwt/.test(m)) return 'signin';
      return m;
    }
    const keep = (j, email) => {
      const s = { access_token: j.access_token, refresh_token: j.refresh_token, expires_at: Date.now() / 1000 + (j.expires_in || 3600), email: (j.user && j.user.email) || email };
      store.set(TS_KEY, s); return s;
    };
    async function token() {
      const s = store.get(TS_KEY); if (!s) return null;
      if (s.expires_at - 90 > Date.now() / 1000) return s.access_token;
      const j = await call('/auth/v1/token?grant_type=refresh_token', { refresh_token: s.refresh_token });
      if (!j || j.error || !j.access_token) { store.set(TS_KEY, null); return null; }
      return keep(j, s.email).access_token;
    }
    return {
      live: true,
      teacher: {
        session: () => store.get(TS_KEY),
        async signUp(email, password, name, school, role) {
          const j = await call('/auth/v1/signup?redirect_to=' + here(), { email, password, data: { name, school, role: role === 'supervisor' ? 'supervisor' : 'teacher' } });
          if (!j || j.error) return { error: (j && j.error) || 'Could not create the account.' };
          if (j.access_token) { keep(j, email); return { ok: true }; }
          return { ok: true, confirm: true };
        },
        async signIn(email, password) {
          const j = await call('/auth/v1/token?grant_type=password', { email, password });
          if (!j || j.error || !j.access_token) return { error: (j && j.error) || 'Could not sign in.' };
          keep(j, email); return { ok: true };
        },
        async signOut() { const t = await token().catch(() => null); store.set(TS_KEY, null); if (t) call('/auth/v1/logout', {}, t).catch(() => {}); },
        async resetPassword(email) {
          const j = await call('/auth/v1/recover?redirect_to=' + here(), { email });
          return j && j.error ? { error: j.error } : { ok: true };
        },
        async resend(email) {
          const j = await call('/auth/v1/resend?redirect_to=' + here(), { type: 'signup', email });
          return j && j.error ? { error: j.error } : { ok: true };
        },
        /** the address after tapping an email link: #access_token=…&type=signup|recovery, or #error=… */
        async fromLink(raw) {
          const q = linkParams(raw), bad = linkError(q); if (bad) return bad;
          const at = q.get('access_token'); if (!at) return null;
          const u = await call('/auth/v1/user', null, at, 'GET');
          keep({ access_token: at, refresh_token: q.get('refresh_token'), expires_in: Number(q.get('expires_in')) || 3600, user: u && !u.error ? u : null }, '');
          return { ok: true, type: q.get('type') || '' };
        },
        async updatePassword(password) {
          const t = await token(); if (!t) return { error: 'Your reset link has expired. Ask for a new one.' };
          const j = await call('/auth/v1/user', { password }, t, 'PUT');
          return j && j.error ? { error: j.error } : { ok: true };
        },
      },
      async rpc(name, args, asTeacher) {
        let t = null;
        if (asTeacher) { t = await token(); if (!t) return { error: 'signin' }; }
        const j = await call('/rest/v1/rpc/' + name, args || {}, t);
        if (j && j.error === 'signin') store.set(TS_KEY, null);
        return j;
      },
    };
  }

  /* ============ stand-in server in this browser (test mode) ============ */
  function demo() {
    const KEY = 'hatua.demo-server.v1';
    const load = () => Object.assign({ users: [], teachers: {}, classes: [], learners: [], sessions: {}, attempts: [], practice: [] }, store.get(KEY) || {});
    const today = () => H.plan.dayKey(Date.now());
    const rulesOf = (c) => ({ practice: c.req_practice == null ? 20 : c.req_practice, assess: c.req_assess == null ? 2 : c.req_assess, days: c.study_days == null ? 31 : c.study_days });
    const UUID = /^[0-9a-f]{8}-([0-9a-f]{4}-){3}[0-9a-f]{12}$/;
    const rand = (n) => { const b = new Uint32Array(1); crypto.getRandomValues(b); return b[0] % n; };
    const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const newPin = () => String(rand(10000)).padStart(4, '0');
    const err = (e, extra) => Object.assign({ error: e }, extra || {});
    const strip = (items) => items.map((e) => { const c = Object.assign({}, e); delete c.sketch; return c; });
    const me = () => { const s = store.get(TS_KEY); return s && s.uid; };
    const owns = (db, cid) => db.classes.some((c) => c.id === cid && c.teacher_id === me());
    const active = (l) => l.status !== 'pending';
    // unique in all of Hatua: first name + 2 random digits (3 if many are taken), as on the server
    const newUser = (db, cid, name) => {
      const base = name.split(' ')[0].toLowerCase().replace(/[^a-z]/g, '').slice(0, 12) || 'learner';
      for (let i = 1; ; i++) {
        const user = base + (i <= 60 ? 10 + rand(90) : 100 + rand(900));
        if (!db.learners.some((l) => l.username === user)) return user;
      }
    };
    async function learnerOf(db, token) {
      const s = db.sessions[await sha256(String(token || ''))];
      return s && s.expires > Date.now() ? s.learner : null;
    }
    const F = {
      async hatua_teacher_upsert(db, a) {
        const id = me(); if (!id) return err('signin');
        if (a.p_role != null && ['teacher', 'supervisor'].indexOf(a.p_role) < 0) return err('role');
        const t = db.teachers[id] = db.teachers[id] || { name: '', school: '', role: 'teacher' };
        if (a.p_name) t.name = String(a.p_name).trim().slice(0, 60);
        if (a.p_school != null) t.school = String(a.p_school).trim().slice(0, 80);
        if (a.p_role) t.role = a.p_role;
        return { id, name: t.name, school: t.school, role: t.role || 'teacher' };
      },
      async hatua_teacher_home(db) {
        const id = me(); if (!id) return err('signin');
        const t = db.teachers[id] || null;
        return { teacher: t && { name: t.name, school: t.school, role: t.role || 'teacher' }, classes: db.classes.filter((c) => c.teacher_id === id).map((c) => ({ id: c.id, name: c.name, grade: c.grade, code: c.code, school: c.school || '', learners: db.learners.filter((l) => l.class_id === c.id && active(l)).length, waiting: db.learners.filter((l) => l.class_id === c.id && !active(l)).length })) };
      },
      async hatua_create_class(db, a) {
        const id = me(); if (!id) return err('signin');
        if (![7, 8].includes(Number(a.p_grade))) return err('grade');
        const name = String(a.p_name || '').trim(); if (!name || name.length > 40) return err('name');
        const school = String(a.p_school || '').trim(); if (school.length < 2 || school.length > 80) return err('school');
        if (db.classes.filter((c) => c.teacher_id === id).length >= 30) return err('too_many');
        let code; do { code = ''; for (let i = 0; i < 6; i++) code += ALPHA[rand(32)]; } while (db.classes.some((c) => c.code === code));
        const c = { id: H.uuid(), teacher_id: id, name, grade: Number(a.p_grade), code, school, at: Date.now(), req_practice: 20, req_assess: 2, study_days: 31 };
        db.classes.push(c); db.teachers[id] = db.teachers[id] || { name: '', school: '', role: 'teacher' };
        return { id: c.id, code };
      },
      async hatua_delete_class(db, a) {
        if (!owns(db, a.p_class)) return err('denied');
        const lids = db.learners.filter((l) => l.class_id === a.p_class).map((l) => l.id);
        db.classes = db.classes.filter((c) => c.id !== a.p_class);
        db.learners = db.learners.filter((l) => l.class_id !== a.p_class);
        db.attempts = db.attempts.filter((x) => !lids.includes(x.learner_id));
        db.practice = db.practice.filter((x) => !lids.includes(x.learner_id));
        return { ok: true };
      },
      async hatua_add_learner(db, a) {
        if (!owns(db, a.p_class)) return err('denied');
        const name = String(a.p_name || '').trim().replace(/\s+/g, ' ');
        if (!name || name.length > 60) return err('name');
        if (db.learners.filter((l) => l.class_id === a.p_class).length >= 80) return err('too_many');
        const user = newUser(db, a.p_class, name);
        const pin = newPin(), salt = H.uuid();
        const l = { id: H.uuid(), class_id: a.p_class, name, username: user, salt, pinh: await sha256(salt + pin), fails: 0, locked: 0 };
        db.learners.push(l);
        return { id: l.id, name, username: user, pin };
      },
      async hatua_reset_pin(db, a) {
        const l = db.learners.find((x) => x.id === a.p_learner);
        if (!l || !owns(db, l.class_id)) return err('denied');
        const pin = newPin(); l.salt = H.uuid(); l.pinh = await sha256(l.salt + pin); l.fails = 0; l.locked = 0;
        for (const k in db.sessions) if (db.sessions[k].learner === l.id) delete db.sessions[k];
        return { pin };
      },
      async hatua_delete_learner(db, a) {
        const l = db.learners.find((x) => x.id === a.p_learner);
        if (!l || !owns(db, l.class_id)) return err('denied');
        db.learners = db.learners.filter((x) => x.id !== l.id);
        db.attempts = db.attempts.filter((x) => x.learner_id !== l.id);
        db.practice = db.practice.filter((x) => x.learner_id !== l.id);
        return { ok: true };
      },
      async hatua_class_detail(db, a) {
        if (!owns(db, a.p_class)) return err('denied');
        const c = db.classes.find((x) => x.id === a.p_class);
        const all = db.learners.filter((l) => l.class_id === c.id), ls = all.filter(active);
        const ids = ls.map((l) => l.id);
        const from = H.plan.addDays(today(), -60);
        const agg = {};
        db.practice.filter((x) => ids.includes(x.learner_id) && x.day > from).forEach((x) => {
          const k = x.learner_id + '|' + x.day + '|' + x.topic;
          const g = (agg[k] = agg[k] || { l: x.learner_id, d: x.day, t: x.topic, n: 0, c: 0 }); g.n++; if (x.ok) g.c++;
        });
        return { today: today(), class: { id: c.id, name: c.name, grade: c.grade, code: c.code, school: c.school || '', join_open: c.join_open !== false, rules: rulesOf(c) },
          requests: all.filter((l) => !active(l)).sort((x, y) => x.asked - y.asked).map((l) => ({ id: l.id, name: l.name, username: l.username, at: l.asked })),
          learners: ls.map((l) => ({ id: l.id, name: l.name, username: l.username, locked: l.locked > Date.now(), plan: l.plan || null, plan_at: l.plan_at || null })).sort((x, y) => x.name.localeCompare(y.name)),
          attempts: db.attempts.filter((x) => ids.includes(x.learner_id)).map((x) => ({ id: x.id, learner: x.learner_id, akey: x.akey, kind: x.kind, title: x.title, no: x.no, score: x.score, max: x.max, marks: x.marks, at: x.at, items: strip(x.items) })),
          practice: Object.values(agg) };
      },
      async hatua_approve_learner(db, a) {
        const l = db.learners.find((x) => x.id === a.p_learner);
        if (!l || !owns(db, l.class_id)) return err('denied');
        l.status = 'active'; return { ok: true };
      },
      async hatua_set_class_join(db, a) {
        if (!owns(db, a.p_class)) return err('denied');
        if (typeof a.p_open !== 'boolean') return err('open');
        db.classes.find((x) => x.id === a.p_class).join_open = a.p_open; return { ok: true };
      },
      async hatua_join_class(db, a) {
        const c = db.classes.find((x) => x.code === String(a.p_code || '').trim().toUpperCase());
        if (!c) return err('code');
        if (c.join_open === false) return err('closed');
        const name = String(a.p_name || '').trim().replace(/\s+/g, ' ');
        if (name.length < 3 || name.length > 60 || !/[A-Za-z].*\s.*[A-Za-z]/.test(name)) return err('name');
        const pin = String(a.p_pin || '');
        if (!/^\d{4}$/.test(pin)) return err('pin');
        if (/^(\d)\1\1\1$/.test(pin) || '0123456789 9876543210'.includes(pin)) return err('easy_pin');
        const mine = db.learners.filter((l) => l.class_id === c.id);
        if (mine.some((l) => !active(l) && l.name.toLowerCase() === name.toLowerCase())) return err('already');
        if (mine.filter((l) => !active(l)).length >= 20) return err('busy');
        if (mine.length >= 80) return err('full');
        const salt = H.uuid(), user = newUser(db, c.id, name);
        db.learners.push({ id: H.uuid(), class_id: c.id, name, username: user, salt, pinh: await sha256(salt + pin), fails: 0, locked: 0, status: 'pending', asked: Date.now() });
        return { username: user, class: { name: c.name, grade: c.grade, code: c.code, school: c.school || '' } };
      },
      async hatua_set_class_school(db, a) {
        if (!owns(db, a.p_class)) return err('denied');
        const school = String(a.p_school || '').trim(); if (school.length < 2 || school.length > 80) return err('school');
        db.classes.find((x) => x.id === a.p_class).school = school;
        return { ok: true };
      },
      async hatua_set_class_rules(db, a) {
        if (!owns(db, a.p_class)) return err('denied');
        const P = Number(a.p_practice), A = Number(a.p_assess), D = Number(a.p_days);
        if (![P, A, D].every(Number.isInteger) || P < 0 || P > 100 || A < 0 || A > 10 || D < 1 || D > 127) return err('rules');
        const c = db.classes.find((x) => x.id === a.p_class);
        c.req_practice = P; c.req_assess = A; c.study_days = D;
        return { ok: true };
      },
      async hatua_attempt_full(db, a) {
        const x = db.attempts.find((y) => y.id === a.p_attempt);
        const l = x && db.learners.find((y) => y.id === x.learner_id);
        if (!l || !owns(db, l.class_id)) return err('denied');
        return { id: x.id, items: x.items, marks: x.marks };
      },
      async hatua_set_marks(db, a) {
        const x = db.attempts.find((y) => y.id === a.p_attempt);
        const l = x && db.learners.find((y) => y.id === x.learner_id);
        if (!l || !owns(db, l.class_id)) return err('denied');
        if (!a.p_marks || typeof a.p_marks !== 'object' || JSON.stringify(a.p_marks).length > 20000) return err('marks');
        x.marks = a.p_marks; return { ok: true };
      },
      async hatua_learner_login(db, a) {
        const user = String(a.p_username || '').trim().toLowerCase(), code = String(a.p_code || '').trim().toUpperCase();
        let l, c;
        if (!code) {
          const all = db.learners.filter((x) => x.username === user);
          if (all.length > 1) return err('need_code');
          l = all[0]; c = l && db.classes.find((x) => x.id === l.class_id);
        } else {
          c = db.classes.find((x) => x.code === code);
          l = c && db.learners.find((x) => x.class_id === c.id && x.username === user);
        }
        if (!l || !c) return err('wrong');
        if (l.locked > Date.now()) return err('locked', { minutes: Math.ceil((l.locked - Date.now()) / 60000) });
        if (!/^\d{4}$/.test(String(a.p_pin || '')) || (await sha256(l.salt + a.p_pin)) !== l.pinh) {
          l.fails++; if (l.fails >= 5) { l.fails = 0; l.locked = Date.now() + 15 * 60000; }
          return err('wrong');
        }
        l.fails = 0; l.locked = 0;
        if (!active(l)) return err('pending', { class: c.name });
        const token = H.uuid().replace(/-/g, '') + H.uuid().replace(/-/g, '');
        db.sessions[await sha256(token)] = { learner: l.id, expires: Date.now() + 60 * 864e5 };
        return { token, learner: { id: l.id, name: l.name, username: l.username }, class: { name: c.name, grade: c.grade, code: c.code, school: c.school || '' } };
      },
      async hatua_learner_logout(db, a) { delete db.sessions[await sha256(String(a.p_token || ''))]; return { ok: true }; },
      async hatua_my_attempts(db, a) {
        const lid = await learnerOf(db, a.p_token); if (!lid) return err('session');
        const l = db.learners.find((x) => x.id === lid), c = db.classes.find((x) => x.id === l.class_id);
        const from = H.plan.addDays(today(), -200), days = {}, tops = {};
        db.practice.filter((x) => x.learner_id === lid).forEach((x) => {
          if (x.day > from) { const g = (days[x.day] = days[x.day] || { d: x.day, n: 0, c: 0 }); g.n++; if (x.ok) g.c++; }
          const t = (tops[x.topic] = tops[x.topic] || { t: x.topic, n: 0, c: 0 }); t.n++; if (x.ok) t.c++;
        });
        return { today: today(), plan: l.plan || null, rules: rulesOf(c),
          practice: Object.values(days).sort((x, y) => (x.d < y.d ? -1 : 1)), ptopics: Object.values(tops),
          attempts: db.attempts.filter((x) => x.learner_id === lid).map((x) => ({ id: x.id, akey: x.akey, kind: x.kind, title: x.title, no: x.no, marks: x.marks, at: x.at, items: x.items })) };
      },
      async hatua_save_plan(db, a) {
        const lid = await learnerOf(db, a.p_token); if (!lid) return err('session');
        const p = a.p_plan;
        if (!p || typeof p !== 'object' || Array.isArray(p) || JSON.stringify(p).length > 2000 || Object.keys(p).some((k) => ['am', 'pm', 'weak', 'start', 'subjects'].indexOf(k) < 0) || (p.subjects != null && (!Array.isArray(p.subjects) || p.subjects.length > 12))
          || (p.weak != null && (!Array.isArray(p.weak) || p.weak.length > 4)) || ['am', 'pm'].some((k) => p[k] != null && !Array.isArray(p[k]))) return err('plan');
        const l = db.learners.find((x) => x.id === lid), t = today();
        const start = l.plan && /^\d{4}-\d{2}-\d{2}$/.test(l.plan.start || '') ? l.plan.start : [t, H.plan.addDays(t, 1)].indexOf(p.start) >= 0 ? p.start : t;
        l.plan = Object.assign({}, p, { start }); l.plan_at = Date.now();
        return { plan: l.plan };
      },
      async hatua_log_practice(db, a) {
        const lid = await learnerOf(db, a.p_token); if (!lid) return err('session');
        if (!Array.isArray(a.p_items) || a.p_items.length > 200) return err('items');
        const t = today(), y = H.plan.addDays(t, -1);
        let saved = 0;
        for (const e of a.p_items) {
          if (!e || typeof e !== 'object' || !UUID.test(String(e.id || '')) || !/^[a-z0-9-]{1,40}$/.test(String(e.t || ''))) continue;
          const day = e.d === t || e.d === y ? e.d : t;
          if (db.practice.filter((x) => x.learner_id === lid && x.day === day).length >= 300) continue;
          if (db.practice.some((x) => x.id === e.id)) continue;
          db.practice.push({ id: e.id, learner_id: lid, day, topic: e.t, ok: e.ok === true, at: Date.now() }); saved++;
        }
        return { saved };
      },
      async hatua_submit_attempt(db, a) {
        const lid = await learnerOf(db, a.p_token); if (!lid) return err('session');
        if (!Array.isArray(a.p_items) || a.p_items.length < 1 || a.p_items.length > 40 || JSON.stringify(a.p_items).length > 3e6) return err('items');
        if (!['topic', 'test'].includes(a.p_kind) || !/^[a-z0-9-]{1,40}$/.test(String(a.p_akey || ''))) return err('kind');
        const ex = db.attempts.find((x) => x.id === a.p_id);
        if (ex) return ex.learner_id === lid ? { no: ex.no, repeat: true } : err('denied');
        const no = db.attempts.filter((x) => x.learner_id === lid && x.akey === a.p_akey).length + 1;
        if (no > 6) return err('limit');
        const clamp = (v) => Math.max(0, Math.min(Number(v) || 0, 40));
        db.attempts.push({ id: a.p_id, learner_id: lid, akey: a.p_akey, kind: a.p_kind, title: String(a.p_title || '').slice(0, 80), no, items: a.p_items, score: clamp(a.p_score), max: clamp(a.p_max), marks: {}, at: Date.now() });
        return { no };
      },
    };
    return {
      live: false,
      teacher: {
        session: () => store.get(TS_KEY),
        async signUp(email, password, name, school, role) {
          email = String(email).trim().toLowerCase();
          if (password.length < 8) return { error: 'Use a password of at least 8 characters.' };
          const db = load();
          if (db.users.some((u) => u.email === email)) return { error: 'That email already has an account. Sign in instead.' };
          const u = { id: H.uuid(), email, salt: H.uuid() }; u.pwh = await sha256(u.salt + password);
          db.users.push(u); db.teachers[u.id] = { name: String(name || '').slice(0, 60), school: String(school || '').slice(0, 80), role: role === 'supervisor' ? 'supervisor' : 'teacher' };
          store.set(KEY, db); store.set(TS_KEY, { uid: u.id, email });
          return { ok: true };
        },
        async signIn(email, password) {
          email = String(email).trim().toLowerCase();
          const u = load().users.find((x) => x.email === email);
          if (!u || (await sha256(u.salt + password)) !== u.pwh) return { error: 'Wrong email or password.' };
          store.set(TS_KEY, { uid: u.id, email }); return { ok: true };
        },
        async signOut() { store.set(TS_KEY, null); },
        async resetPassword() { return { error: 'Password reset emails only work once Hatua is connected to its server.' }; },
        async resend() { return { ok: true }; },
        async fromLink(raw) { return linkError(linkParams(raw)); },
        async updatePassword(password) {
          const s = store.get(TS_KEY), db = load(), u = s && db.users.find((x) => x.id === s.uid);
          if (!u) return { error: 'Your reset link has expired. Ask for a new one.' };
          if (password.length < 8) return { error: 'Use a password of at least 8 characters.' };
          u.pwh = await sha256(u.salt + password); store.set(KEY, db); return { ok: true };
        },
      },
      async rpc(name, args) {
        const fn = F[name]; if (!fn) return { error: 'unknown' };
        const db = load();
        const out = await fn(db, JSON.parse(JSON.stringify(args || {})));
        store.set(KEY, db);
        return JSON.parse(JSON.stringify(out));
      },
      _reset() { store.set(KEY, null); store.set(TS_KEY, null); },
    };
  }

  H.cloud = LIVE ? live() : demo();
  H.cloud.Offline = Offline;
})(typeof window !== 'undefined' ? window : globalThis);

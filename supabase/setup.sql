-- Hatua database. Run once in Supabase → SQL Editor. Safe to re-run.
--
-- Who can do what
--   • Teachers sign in with email + password (Supabase Auth). A teacher sees
--     only their own classes, learners and attempts.
--   • Learners have no email. A teacher creates them; they sign in with the
--     class code + username + 4-digit PIN and get a session token.
--     After 5 wrong PINs the learner is locked for 15 minutes.
--   • Each assessment allows 6 attempts: the first mark + up to 5 retries.
--     The database enforces this, so it cannot be bypassed from the browser.
--   • Nobody reads or writes the tables directly. Every action goes through a
--     function below that checks who is asking. Row Level Security is on with
--     no policies, so direct table access is denied to everyone.

create extension if not exists pgcrypto with schema extensions;

-- ---------- tables ----------
create table if not exists public.hatua_teachers (
  id uuid primary key references auth.users (id) on delete cascade,
  name text not null default '' check (char_length(name) <= 60),
  school text not null default '' check (char_length(school) <= 80),
  created_at timestamptz not null default now()
);

create table if not exists public.hatua_classes (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.hatua_teachers (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 40),
  grade int not null check (grade in (7, 8)),
  code text not null unique check (code ~ '^[A-Z2-9]{6}$'),
  created_at timestamptz not null default now()
);

create table if not exists public.hatua_learners (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.hatua_classes (id) on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 60),
  username text not null check (username ~ '^[a-z]{1,12}[0-9]{0,3}$'),
  pin_hash text not null,
  fails int not null default 0,
  locked_until timestamptz,
  created_at timestamptz not null default now(),
  unique (class_id, username)
);

create table if not exists public.hatua_sessions (
  token_hash text primary key,
  learner_id uuid not null references public.hatua_learners (id) on delete cascade,
  expires_at timestamptz not null
);
create index if not exists hatua_sessions_learner on public.hatua_sessions (learner_id);

create table if not exists public.hatua_attempts (
  id uuid primary key,
  learner_id uuid not null references public.hatua_learners (id) on delete cascade,
  akey text not null check (akey ~ '^[a-z0-9-]{1,40}$'),
  kind text not null check (kind in ('topic', 'test')),
  title text not null check (char_length(title) <= 80),
  attempt_no int not null check (attempt_no between 1 and 6),
  items jsonb not null check (jsonb_typeof(items) = 'array'),
  score int not null default 0,
  max int not null default 0,
  marks jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  unique (learner_id, akey, attempt_no)
);
create index if not exists hatua_attempts_learner on public.hatua_attempts (learner_id);

alter table public.hatua_teachers enable row level security;
alter table public.hatua_classes  enable row level security;
alter table public.hatua_learners enable row level security;
alter table public.hatua_sessions enable row level security;
alter table public.hatua_attempts enable row level security;
revoke all on public.hatua_teachers, public.hatua_classes, public.hatua_learners,
  public.hatua_sessions, public.hatua_attempts from anon, authenticated, public;

-- ---------- helpers (not callable from the website) ----------
create or replace function public.hatua_token_learner(p_token text) returns uuid
language sql stable security definer set search_path = public, extensions as $$
  select s.learner_id from public.hatua_sessions s
  where s.token_hash = encode(digest(coalesce(p_token, ''), 'sha256'), 'hex')
    and s.expires_at > now();
$$;

create or replace function public.hatua_teacher_owns_class(p_class uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.hatua_classes c where c.id = p_class and c.teacher_id = auth.uid());
$$;

create or replace function public.hatua_new_pin() returns text
language sql volatile security definer set search_path = public, extensions as $$
  select lpad(((('x' || encode(gen_random_bytes(4), 'hex'))::bit(32)::bigint % 10000))::text, 4, '0');
$$;

-- ---------- teacher functions ----------
create or replace function public.hatua_teacher_upsert(p_name text, p_school text) returns json
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then return json_build_object('error', 'signin'); end if;
  insert into public.hatua_teachers (id, name, school)
  values (auth.uid(), left(coalesce(trim(p_name), ''), 60), left(coalesce(trim(p_school), ''), 80))
  on conflict (id) do update
    set name = case when excluded.name <> '' then excluded.name else hatua_teachers.name end,
        school = case when excluded.school <> '' then excluded.school else hatua_teachers.school end;
  return (select json_build_object('id', t.id, 'name', t.name, 'school', t.school) from public.hatua_teachers t where t.id = auth.uid());
end $$;

create or replace function public.hatua_teacher_home() returns json
language plpgsql stable security definer set search_path = public as $$
begin
  if auth.uid() is null then return json_build_object('error', 'signin'); end if;
  return json_build_object(
    'teacher', (select json_build_object('name', t.name, 'school', t.school) from public.hatua_teachers t where t.id = auth.uid()),
    'classes', coalesce((select json_agg(json_build_object('id', c.id, 'name', c.name, 'grade', c.grade, 'code', c.code,
        'learners', (select count(*) from public.hatua_learners l where l.class_id = c.id)) order by c.created_at)
      from public.hatua_classes c where c.teacher_id = auth.uid()), '[]'::json));
end $$;

create or replace function public.hatua_create_class(p_name text, p_grade int) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare v_code text; v_id uuid; v_alpha constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; i int;
begin
  if auth.uid() is null then return json_build_object('error', 'signin'); end if;
  if p_grade not in (7, 8) then return json_build_object('error', 'grade'); end if;
  if char_length(trim(coalesce(p_name, ''))) not between 1 and 40 then return json_build_object('error', 'name'); end if;
  insert into public.hatua_teachers (id) values (auth.uid()) on conflict do nothing;
  if (select count(*) from public.hatua_classes where teacher_id = auth.uid()) >= 30 then return json_build_object('error', 'too_many'); end if;
  loop
    v_code := '';
    for i in 1..6 loop
      v_code := v_code || substr(v_alpha, 1 + (get_byte(gen_random_bytes(1), 0) % 32), 1);
    end loop;
    exit when not exists (select 1 from public.hatua_classes where code = v_code);
  end loop;
  insert into public.hatua_classes (teacher_id, name, grade, code) values (auth.uid(), trim(p_name), p_grade, v_code) returning id into v_id;
  return json_build_object('id', v_id, 'code', v_code);
end $$;

create or replace function public.hatua_delete_class(p_class uuid) returns json
language plpgsql security definer set search_path = public as $$
begin
  if not public.hatua_teacher_owns_class(p_class) then return json_build_object('error', 'denied'); end if;
  delete from public.hatua_classes where id = p_class;
  return json_build_object('ok', true);
end $$;

create or replace function public.hatua_add_learner(p_class uuid, p_name text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare v_base text; v_user text; v_pin text; v_id uuid; n int := 1;
begin
  if not public.hatua_teacher_owns_class(p_class) then return json_build_object('error', 'denied'); end if;
  p_name := regexp_replace(trim(coalesce(p_name, '')), '\s+', ' ', 'g');
  if char_length(p_name) not between 1 and 60 then return json_build_object('error', 'name'); end if;
  if (select count(*) from public.hatua_learners where class_id = p_class) >= 80 then return json_build_object('error', 'too_many'); end if;
  v_base := left(regexp_replace(lower(split_part(p_name, ' ', 1)), '[^a-z]', '', 'g'), 12);
  if v_base = '' then v_base := 'learner'; end if;
  v_user := v_base;
  while exists (select 1 from public.hatua_learners where class_id = p_class and username = v_user) loop
    n := n + 1; v_user := v_base || n;
  end loop;
  v_pin := public.hatua_new_pin();
  insert into public.hatua_learners (class_id, display_name, username, pin_hash)
  values (p_class, p_name, v_user, crypt(v_pin, gen_salt('bf', 8))) returning id into v_id;
  return json_build_object('id', v_id, 'name', p_name, 'username', v_user, 'pin', v_pin);
end $$;

create or replace function public.hatua_reset_pin(p_learner uuid) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare v_pin text; v_class uuid;
begin
  select class_id into v_class from public.hatua_learners where id = p_learner;
  if v_class is null or not public.hatua_teacher_owns_class(v_class) then return json_build_object('error', 'denied'); end if;
  v_pin := public.hatua_new_pin();
  update public.hatua_learners set pin_hash = crypt(v_pin, gen_salt('bf', 8)), fails = 0, locked_until = null where id = p_learner;
  delete from public.hatua_sessions where learner_id = p_learner;
  return json_build_object('pin', v_pin);
end $$;

create or replace function public.hatua_delete_learner(p_learner uuid) returns json
language plpgsql security definer set search_path = public as $$
declare v_class uuid;
begin
  select class_id into v_class from public.hatua_learners where id = p_learner;
  if v_class is null or not public.hatua_teacher_owns_class(v_class) then return json_build_object('error', 'denied'); end if;
  delete from public.hatua_learners where id = p_learner;
  return json_build_object('ok', true);
end $$;

-- Class overview: learners + every attempt WITHOUT sketches (kept small).
create or replace function public.hatua_class_detail(p_class uuid) returns json
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.hatua_teacher_owns_class(p_class) then return json_build_object('error', 'denied'); end if;
  return json_build_object(
    'class', (select json_build_object('id', c.id, 'name', c.name, 'grade', c.grade, 'code', c.code) from public.hatua_classes c where c.id = p_class),
    'learners', coalesce((select json_agg(json_build_object('id', l.id, 'name', l.display_name, 'username', l.username,
        'locked', l.locked_until is not null and l.locked_until > now()) order by l.display_name)
      from public.hatua_learners l where l.class_id = p_class), '[]'::json),
    'attempts', coalesce((select json_agg(json_build_object('id', a.id, 'learner', a.learner_id, 'akey', a.akey, 'kind', a.kind,
        'title', a.title, 'no', a.attempt_no, 'score', a.score, 'max', a.max, 'marks', a.marks,
        'at', (extract(epoch from a.created_at) * 1000)::bigint,
        'items', (select coalesce(jsonb_agg(e - 'sketch'), '[]'::jsonb) from jsonb_array_elements(a.items) e)) order by a.created_at)
      from public.hatua_attempts a join public.hatua_learners l on l.id = a.learner_id where l.class_id = p_class), '[]'::json));
end $$;

-- One attempt in full (with sketches), for reviewing.
create or replace function public.hatua_attempt_full(p_attempt uuid) returns json
language plpgsql stable security definer set search_path = public as $$
declare v_class uuid;
begin
  select l.class_id into v_class from public.hatua_attempts a join public.hatua_learners l on l.id = a.learner_id where a.id = p_attempt;
  if v_class is null or not public.hatua_teacher_owns_class(v_class) then return json_build_object('error', 'denied'); end if;
  return (select json_build_object('id', a.id, 'items', a.items, 'marks', a.marks) from public.hatua_attempts a where a.id = p_attempt);
end $$;

create or replace function public.hatua_set_marks(p_attempt uuid, p_marks jsonb) returns json
language plpgsql security definer set search_path = public as $$
declare v_class uuid;
begin
  select l.class_id into v_class from public.hatua_attempts a join public.hatua_learners l on l.id = a.learner_id where a.id = p_attempt;
  if v_class is null or not public.hatua_teacher_owns_class(v_class) then return json_build_object('error', 'denied'); end if;
  if jsonb_typeof(p_marks) <> 'object' or octet_length(p_marks::text) > 20000 then return json_build_object('error', 'marks'); end if;
  update public.hatua_attempts set marks = p_marks where id = p_attempt;
  return json_build_object('ok', true);
end $$;

-- ---------- learner functions (token based) ----------
create or replace function public.hatua_learner_login(p_code text, p_username text, p_pin text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare l record; v_token text;
begin
  select ln.*, c.name as cname, c.grade, c.code into l
  from public.hatua_learners ln join public.hatua_classes c on c.id = ln.class_id
  where c.code = upper(trim(coalesce(p_code, ''))) and ln.username = lower(trim(coalesce(p_username, '')));
  if l.id is null then return json_build_object('error', 'wrong'); end if;
  if l.locked_until is not null and l.locked_until > now() then
    return json_build_object('error', 'locked', 'minutes', ceil(extract(epoch from l.locked_until - now()) / 60));
  end if;
  if coalesce(p_pin, '') !~ '^[0-9]{4}$' or crypt(p_pin, l.pin_hash) <> l.pin_hash then
    update public.hatua_learners
      set fails = case when fails + 1 >= 5 then 0 else fails + 1 end,
          locked_until = case when fails + 1 >= 5 then now() + interval '15 minutes' else locked_until end
      where id = l.id;
    return json_build_object('error', 'wrong');
  end if;
  update public.hatua_learners set fails = 0, locked_until = null where id = l.id;
  delete from public.hatua_sessions where learner_id = l.id and expires_at < now();
  v_token := encode(gen_random_bytes(32), 'hex');
  insert into public.hatua_sessions (token_hash, learner_id, expires_at)
  values (encode(digest(v_token, 'sha256'), 'hex'), l.id, now() + interval '60 days');
  return json_build_object('token', v_token,
    'learner', json_build_object('id', l.id, 'name', l.display_name, 'username', l.username),
    'class', json_build_object('name', l.cname, 'grade', l.grade, 'code', l.code));
end $$;

create or replace function public.hatua_learner_logout(p_token text) returns json
language plpgsql security definer set search_path = public, extensions as $$
begin
  delete from public.hatua_sessions where token_hash = encode(digest(coalesce(p_token, ''), 'sha256'), 'hex');
  return json_build_object('ok', true);
end $$;

create or replace function public.hatua_my_attempts(p_token text) returns json
language plpgsql stable security definer set search_path = public as $$
declare v_l uuid := public.hatua_token_learner(p_token);
begin
  if v_l is null then return json_build_object('error', 'session'); end if;
  return json_build_object('attempts', coalesce((select json_agg(json_build_object('id', a.id, 'akey', a.akey, 'kind', a.kind,
      'title', a.title, 'no', a.attempt_no, 'marks', a.marks, 'at', (extract(epoch from a.created_at) * 1000)::bigint,
      'items', a.items) order by a.created_at)
    from public.hatua_attempts a where a.learner_id = v_l), '[]'::json));
end $$;

-- Saves one finished attempt. The attempt number is decided here, never by
-- the browser. Re-sending the same attempt id returns the stored number, so a
-- learner who was offline can safely send again.
create or replace function public.hatua_submit_attempt(p_token text, p_id uuid, p_akey text, p_kind text, p_title text,
  p_items jsonb, p_score int, p_max int) returns json
language plpgsql security definer set search_path = public as $$
declare v_l uuid := public.hatua_token_learner(p_token); v_no int; v_existing record;
begin
  if v_l is null then return json_build_object('error', 'session'); end if;
  if p_items is null or jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) not between 1 and 40
     or octet_length(p_items::text) > 3000000 then return json_build_object('error', 'items'); end if;
  if p_kind not in ('topic', 'test') or coalesce(p_akey, '') !~ '^[a-z0-9-]{1,40}$' then return json_build_object('error', 'kind'); end if;
  perform 1 from public.hatua_learners where id = v_l for update; -- one submit at a time per learner
  select attempt_no, learner_id into v_existing from public.hatua_attempts where id = p_id;
  if v_existing.learner_id is not null then
    if v_existing.learner_id <> v_l then return json_build_object('error', 'denied'); end if;
    return json_build_object('no', v_existing.attempt_no, 'repeat', true);
  end if;
  select count(*) + 1 into v_no from public.hatua_attempts where learner_id = v_l and akey = p_akey;
  if v_no > 6 then return json_build_object('error', 'limit'); end if;
  insert into public.hatua_attempts (id, learner_id, akey, kind, title, attempt_no, items, score, max)
  values (p_id, v_l, p_akey, p_kind, left(coalesce(p_title, ''), 80), v_no, p_items,
          greatest(0, least(coalesce(p_score, 0), 40)), greatest(0, least(coalesce(p_max, 0), 40)));
  return json_build_object('no', v_no);
end $$;

-- ---------- who may call what ----------
revoke all on function public.hatua_token_learner(text), public.hatua_teacher_owns_class(uuid), public.hatua_new_pin() from public, anon, authenticated;
revoke all on function public.hatua_teacher_upsert(text, text), public.hatua_teacher_home(), public.hatua_create_class(text, int),
  public.hatua_delete_class(uuid), public.hatua_add_learner(uuid, text), public.hatua_reset_pin(uuid), public.hatua_delete_learner(uuid),
  public.hatua_class_detail(uuid), public.hatua_attempt_full(uuid), public.hatua_set_marks(uuid, jsonb) from public, anon;
grant execute on function public.hatua_teacher_upsert(text, text), public.hatua_teacher_home(), public.hatua_create_class(text, int),
  public.hatua_delete_class(uuid), public.hatua_add_learner(uuid, text), public.hatua_reset_pin(uuid), public.hatua_delete_learner(uuid),
  public.hatua_class_detail(uuid), public.hatua_attempt_full(uuid), public.hatua_set_marks(uuid, jsonb) to authenticated;
revoke all on function public.hatua_learner_login(text, text, text), public.hatua_learner_logout(text), public.hatua_my_attempts(text),
  public.hatua_submit_attempt(text, uuid, text, text, text, jsonb, int, int) from public;
grant execute on function public.hatua_learner_login(text, text, text), public.hatua_learner_logout(text), public.hatua_my_attempts(text),
  public.hatua_submit_attempt(text, uuid, text, text, text, jsonb, int, int) to anon, authenticated;

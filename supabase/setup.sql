-- Hatua database. Run once in Supabase → SQL Editor. Safe to re-run.
--
-- Who can do what
--   • Teachers and supervisors sign in with email + password (Supabase Auth). Both have
--     the same powers: each sees only their own classes, learners and attempts.
--   • Learners have no email. A teacher creates them, or a learner asks to join
--     with the class code and waits until a teacher approves them (v7). They sign
--     in with username + 4-digit PIN (the class code is needed only to join a class)
--     and get a session token.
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

-- teacher or supervisor (v5): same powers, different title
alter table public.hatua_teachers add column if not exists role text not null default 'teacher' check (role in ('teacher', 'supervisor'));

-- each class belongs to a school (v5): learners must have one; teachers and supervisors need not
alter table public.hatua_classes add column if not exists school text not null default '' check (char_length(school) <= 80);

-- study plan (v3): class rules set by the teacher, the learner's own plan, and every practice question
alter table public.hatua_classes add column if not exists req_practice int not null default 20 check (req_practice between 0 and 100);
alter table public.hatua_classes add column if not exists req_assess int not null default 2 check (req_assess between 0 and 10);
alter table public.hatua_classes add column if not exists study_days int not null default 31 check (study_days between 1 and 127); -- bit 0 = Monday … bit 6 = Sunday
alter table public.hatua_learners add column if not exists plan jsonb;
alter table public.hatua_learners add column if not exists plan_at timestamptz;
create table if not exists public.hatua_practice (
  id uuid primary key,
  learner_id uuid not null references public.hatua_learners (id) on delete cascade,
  day date not null,
  topic text not null check (topic ~ '^[a-z0-9-]{1,40}$'),
  ok boolean not null,
  created_at timestamptz not null default now()
);
create index if not exists hatua_practice_learner_day on public.hatua_practice (learner_id, day);

-- learners can ask to join a class (v7): they wait as 'pending' until a teacher or supervisor approves them
alter table public.hatua_learners add column if not exists status text not null default 'active' check (status in ('active', 'pending'));
alter table public.hatua_learners add column if not exists asked_at timestamptz;
alter table public.hatua_classes add column if not exists join_open boolean not null default true;
-- sign in with username + PIN only (v8): usernames are looked up across all classes
create index if not exists hatua_learners_username on public.hatua_learners (username);

alter table public.hatua_teachers enable row level security;
alter table public.hatua_classes  enable row level security;
alter table public.hatua_learners enable row level security;
alter table public.hatua_sessions enable row level security;
alter table public.hatua_attempts enable row level security;
alter table public.hatua_practice enable row level security;
revoke all on public.hatua_teachers, public.hatua_classes, public.hatua_learners,
  public.hatua_sessions, public.hatua_attempts, public.hatua_practice from anon, authenticated, public;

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

-- today's date in Kenya (UTC+3): the day all daily targets are counted in
create or replace function public.hatua_today() returns date
language sql stable security definer set search_path = public as $$
  select (now() at time zone 'Africa/Nairobi')::date;
$$;

create or replace function public.hatua_new_pin() returns text
language sql volatile security definer set search_path = public, extensions as $$
  select lpad(((('x' || encode(gen_random_bytes(4), 'hex'))::bit(32)::bigint % 10000))::text, 4, '0');
$$;

-- a username that is free in ALL of Hatua (v8), so learners sign in with username + PIN only:
-- first name + 2 random digits (achieng47), or 3 digits if many are taken. The digits make usernames hard to guess.
create or replace function public.hatua_new_username(p_class uuid, p_name text) returns text
language plpgsql volatile security definer set search_path = public, extensions as $$
declare v_base text; v_user text; i int := 0;
begin
  v_base := left(regexp_replace(lower(split_part(p_name, ' ', 1)), '[^a-z]', '', 'g'), 12);
  if v_base = '' then v_base := 'learner'; end if;
  loop
    i := i + 1;
    v_user := v_base || case when i <= 60 then (10 + (('x' || encode(gen_random_bytes(2), 'hex'))::bit(16)::int % 90))::text
                             else (100 + (('x' || encode(gen_random_bytes(2), 'hex'))::bit(16)::int % 900))::text end;
    exit when not exists (select 1 from public.hatua_learners where username = v_user);
    if i > 2000 then raise exception 'no free username for %', v_base; end if;
  end loop;
  return v_user;
end $$;

-- ---------- teacher functions ----------
-- (v5 added p_role; the old two-argument version is removed so the website's call is never ambiguous)
drop function if exists public.hatua_teacher_upsert(text, text);
create or replace function public.hatua_teacher_upsert(p_name text, p_school text, p_role text default null) returns json
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then return json_build_object('error', 'signin'); end if;
  if p_role is not null and p_role not in ('teacher', 'supervisor') then return json_build_object('error', 'role'); end if;
  insert into public.hatua_teachers (id, name, school, role)
  values (auth.uid(), left(coalesce(trim(p_name), ''), 60), left(coalesce(trim(p_school), ''), 80), coalesce(p_role, 'teacher'))
  on conflict (id) do update
    set name = case when excluded.name <> '' then excluded.name else hatua_teachers.name end,
        school = case when p_school is not null then excluded.school else hatua_teachers.school end,
        role = coalesce(p_role, hatua_teachers.role);
  return (select json_build_object('id', t.id, 'name', t.name, 'school', t.school, 'role', t.role) from public.hatua_teachers t where t.id = auth.uid());
end $$;

-- The first time a new account opens its dashboard, keep the name, school and role it signed up with
-- (they wait in the sign-up details while the email is being confirmed).
create or replace function public.hatua_teacher_home() returns json
language plpgsql security definer set search_path = public as $$
declare m jsonb;
begin
  if auth.uid() is null then return json_build_object('error', 'signin'); end if;
  if not exists (select 1 from public.hatua_teachers where id = auth.uid()) then
    select coalesce(raw_user_meta_data, '{}'::jsonb) into m from auth.users where id = auth.uid();
    insert into public.hatua_teachers (id, name, school, role)
    values (auth.uid(), left(coalesce(trim(m->>'name'), ''), 60), left(coalesce(trim(m->>'school'), ''), 80),
            case when m->>'role' = 'supervisor' then 'supervisor' else 'teacher' end)
    on conflict do nothing;
  end if;
  return json_build_object(
    'teacher', (select json_build_object('name', t.name, 'school', t.school, 'role', t.role) from public.hatua_teachers t where t.id = auth.uid()),
    'classes', coalesce((select json_agg(json_build_object('id', c.id, 'name', c.name, 'grade', c.grade, 'code', c.code, 'school', c.school,
        'learners', (select count(*) from public.hatua_learners l where l.class_id = c.id and l.status = 'active'),
        'waiting', (select count(*) from public.hatua_learners l where l.class_id = c.id and l.status = 'pending')) order by c.created_at)
      from public.hatua_classes c where c.teacher_id = auth.uid()), '[]'::json));
end $$;

-- (v5 added p_school, which is required; the old version is removed)
drop function if exists public.hatua_create_class(text, int);
create or replace function public.hatua_create_class(p_name text, p_grade int, p_school text default null) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare v_code text; v_id uuid; v_alpha constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; i int;
begin
  if auth.uid() is null then return json_build_object('error', 'signin'); end if;
  if p_grade not in (7, 8) then return json_build_object('error', 'grade'); end if;
  if char_length(trim(coalesce(p_name, ''))) not between 1 and 40 then return json_build_object('error', 'name'); end if;
  if char_length(trim(coalesce(p_school, ''))) not between 2 and 80 then return json_build_object('error', 'school'); end if;
  insert into public.hatua_teachers (id) values (auth.uid()) on conflict do nothing;
  if (select count(*) from public.hatua_classes where teacher_id = auth.uid()) >= 30 then return json_build_object('error', 'too_many'); end if;
  loop
    v_code := '';
    for i in 1..6 loop
      v_code := v_code || substr(v_alpha, 1 + (get_byte(gen_random_bytes(1), 0) % 32), 1);
    end loop;
    exit when not exists (select 1 from public.hatua_classes where code = v_code);
  end loop;
  insert into public.hatua_classes (teacher_id, name, grade, code, school) values (auth.uid(), trim(p_name), p_grade, v_code, trim(p_school)) returning id into v_id;
  return json_build_object('id', v_id, 'code', v_code);
end $$;

-- Set the school of a class (classes made before v5 have none).
create or replace function public.hatua_set_class_school(p_class uuid, p_school text) returns json
language plpgsql security definer set search_path = public as $$
begin
  if not public.hatua_teacher_owns_class(p_class) then return json_build_object('error', 'denied'); end if;
  if char_length(trim(coalesce(p_school, ''))) not between 2 and 80 then return json_build_object('error', 'school'); end if;
  update public.hatua_classes set school = trim(p_school) where id = p_class;
  return json_build_object('ok', true);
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
declare v_user text; v_pin text; v_id uuid;
begin
  if not public.hatua_teacher_owns_class(p_class) then return json_build_object('error', 'denied'); end if;
  p_name := regexp_replace(trim(coalesce(p_name, '')), '\s+', ' ', 'g');
  if char_length(p_name) not between 1 and 60 then return json_build_object('error', 'name'); end if;
  if (select count(*) from public.hatua_learners where class_id = p_class) >= 80 then return json_build_object('error', 'too_many'); end if;
  v_user := public.hatua_new_username(p_class, p_name);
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

-- Class overview: rules, learners (with study plans), every attempt WITHOUT sketches (kept small),
-- and practice counts per learner, day and topic for the last 60 days.
create or replace function public.hatua_class_detail(p_class uuid) returns json
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.hatua_teacher_owns_class(p_class) then return json_build_object('error', 'denied'); end if;
  return json_build_object(
    'today', public.hatua_today(),
    'class', (select json_build_object('id', c.id, 'name', c.name, 'grade', c.grade, 'code', c.code, 'school', c.school,
        'join_open', c.join_open,
        'rules', json_build_object('practice', c.req_practice, 'assess', c.req_assess, 'days', c.study_days)) from public.hatua_classes c where c.id = p_class),
    'learners', coalesce((select json_agg(json_build_object('id', l.id, 'name', l.display_name, 'username', l.username,
        'locked', l.locked_until is not null and l.locked_until > now(), 'plan', l.plan,
        'plan_at', (extract(epoch from l.plan_at) * 1000)::bigint) order by l.display_name)
      from public.hatua_learners l where l.class_id = p_class and l.status = 'active'), '[]'::json),
    'requests', coalesce((select json_agg(json_build_object('id', l.id, 'name', l.display_name, 'username', l.username,
        'at', (extract(epoch from l.asked_at) * 1000)::bigint) order by l.asked_at)
      from public.hatua_learners l where l.class_id = p_class and l.status = 'pending'), '[]'::json),
    'attempts', coalesce((select json_agg(json_build_object('id', a.id, 'learner', a.learner_id, 'akey', a.akey, 'kind', a.kind,
        'title', a.title, 'no', a.attempt_no, 'score', a.score, 'max', a.max, 'marks', a.marks,
        'at', (extract(epoch from a.created_at) * 1000)::bigint,
        'items', (select coalesce(jsonb_agg(e - 'sketch'), '[]'::jsonb) from jsonb_array_elements(a.items) e)) order by a.created_at)
      from public.hatua_attempts a join public.hatua_learners l on l.id = a.learner_id where l.class_id = p_class), '[]'::json),
    'practice', coalesce((select json_agg(json_build_object('l', x.learner_id, 'd', x.day, 't', x.topic, 'n', x.n, 'c', x.c))
      from (select p.learner_id, p.day, p.topic, count(*) as n, count(*) filter (where p.ok) as c
            from public.hatua_practice p join public.hatua_learners l on l.id = p.learner_id
            where l.class_id = p_class and p.day > public.hatua_today() - 60
            group by p.learner_id, p.day, p.topic) x), '[]'::json));
end $$;

-- The teacher's daily rules for a class: practice questions and assessments per study day, and which days are study days.
create or replace function public.hatua_set_class_rules(p_class uuid, p_practice int, p_assess int, p_days int) returns json
language plpgsql security definer set search_path = public as $$
begin
  if not public.hatua_teacher_owns_class(p_class) then return json_build_object('error', 'denied'); end if;
  if p_practice is null or p_assess is null or p_days is null or p_practice not between 0 and 100
     or p_assess not between 0 and 10 or p_days not between 1 and 127 then return json_build_object('error', 'rules'); end if;
  update public.hatua_classes set req_practice = p_practice, req_assess = p_assess, study_days = p_days where id = p_class;
  return json_build_object('ok', true);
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

-- Join requests (v7). A learner asks with the class code, their name and a PIN they choose;
-- they cannot sign in until a teacher or supervisor of that class approves them.
create or replace function public.hatua_approve_learner(p_learner uuid) returns json
language plpgsql security definer set search_path = public as $$
declare v_class uuid;
begin
  select class_id into v_class from public.hatua_learners where id = p_learner;
  if v_class is null or not public.hatua_teacher_owns_class(v_class) then return json_build_object('error', 'denied'); end if;
  update public.hatua_learners set status = 'active' where id = p_learner;
  return json_build_object('ok', true);
end $$;

create or replace function public.hatua_set_class_join(p_class uuid, p_open boolean) returns json
language plpgsql security definer set search_path = public as $$
begin
  if not public.hatua_teacher_owns_class(p_class) then return json_build_object('error', 'denied'); end if;
  if p_open is null then return json_build_object('error', 'open'); end if;
  update public.hatua_classes set join_open = p_open where id = p_class;
  return json_build_object('ok', true);
end $$;

-- ---------- learner functions (token based) ----------
create or replace function public.hatua_join_class(p_code text, p_name text, p_pin text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare c record; v_user text;
begin
  select * into c from public.hatua_classes where code = upper(trim(coalesce(p_code, '')));
  if c.id is null then return json_build_object('error', 'code'); end if;
  if not c.join_open then return json_build_object('error', 'closed'); end if;
  p_name := regexp_replace(trim(coalesce(p_name, '')), '\s+', ' ', 'g');
  if char_length(p_name) not between 3 and 60 or p_name !~ '[A-Za-z].*\s.*[A-Za-z]' then return json_build_object('error', 'name'); end if;
  if coalesce(p_pin, '') !~ '^[0-9]{4}$' then return json_build_object('error', 'pin'); end if;
  if p_pin ~ '^(\d)\1\1\1$' or strpos('0123456789 9876543210', p_pin) > 0 then return json_build_object('error', 'easy_pin'); end if;
  if exists (select 1 from public.hatua_learners where class_id = c.id and status = 'pending' and lower(display_name) = lower(p_name)) then
    return json_build_object('error', 'already'); end if;
  if (select count(*) from public.hatua_learners where class_id = c.id and status = 'pending') >= 20 then return json_build_object('error', 'busy'); end if;
  if (select count(*) from public.hatua_learners where class_id = c.id) >= 80 then return json_build_object('error', 'full'); end if;
  v_user := public.hatua_new_username(c.id, p_name);
  insert into public.hatua_learners (class_id, display_name, username, pin_hash, status, asked_at)
  values (c.id, p_name, v_user, crypt(p_pin, gen_salt('bf', 8)), 'pending', now());
  return json_build_object('username', v_user, 'class', json_build_object('name', c.name, 'grade', c.grade, 'code', c.code, 'school', c.school));
end $$;

create or replace function public.hatua_learner_login(p_code text, p_username text, p_pin text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare l record; v_token text; v_n int;
begin
  -- v8: the class code is optional. Without it the username must belong to exactly one learner
  -- (usernames made since v8 are unique everywhere; an older duplicate asks for the class code).
  if trim(coalesce(p_code, '')) = '' then
    select count(*) into v_n from public.hatua_learners where username = lower(trim(coalesce(p_username, '')));
    if v_n > 1 then return json_build_object('error', 'need_code'); end if;
    select ln.*, c.name as cname, c.grade, c.code, c.school into l
    from public.hatua_learners ln join public.hatua_classes c on c.id = ln.class_id
    where ln.username = lower(trim(coalesce(p_username, '')));
  else
    select ln.*, c.name as cname, c.grade, c.code, c.school into l
    from public.hatua_learners ln join public.hatua_classes c on c.id = ln.class_id
    where c.code = upper(trim(coalesce(p_code, ''))) and ln.username = lower(trim(coalesce(p_username, '')));
  end if;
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
  if l.status = 'pending' then return json_build_object('error', 'pending', 'class', l.cname); end if;
  delete from public.hatua_sessions where learner_id = l.id and expires_at < now();
  v_token := encode(gen_random_bytes(32), 'hex');
  insert into public.hatua_sessions (token_hash, learner_id, expires_at)
  values (encode(digest(v_token, 'sha256'), 'hex'), l.id, now() + interval '60 days');
  return json_build_object('token', v_token,
    'learner', json_build_object('id', l.id, 'name', l.display_name, 'username', l.username),
    'class', json_build_object('name', l.cname, 'grade', l.grade, 'code', l.code, 'school', l.school));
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
  return json_build_object(
    'today', public.hatua_today(),
    'plan', (select l.plan from public.hatua_learners l where l.id = v_l),
    'rules', (select json_build_object('practice', c.req_practice, 'assess', c.req_assess, 'days', c.study_days)
      from public.hatua_learners l join public.hatua_classes c on c.id = l.class_id where l.id = v_l),
    'practice', coalesce((select json_agg(json_build_object('d', x.day, 'n', x.n, 'c', x.c) order by x.day)
      from (select day, count(*) as n, count(*) filter (where ok) as c from public.hatua_practice
            where learner_id = v_l and day > public.hatua_today() - 200 group by day) x), '[]'::json),
    'ptopics', coalesce((select json_agg(json_build_object('t', x.topic, 'n', x.n, 'c', x.c))
      from (select topic, count(*) as n, count(*) filter (where ok) as c from public.hatua_practice
            where learner_id = v_l group by topic) x), '[]'::json),
    'attempts', coalesce((select json_agg(json_build_object('id', a.id, 'akey', a.akey, 'kind', a.kind,
      'title', a.title, 'no', a.attempt_no, 'marks', a.marks, 'at', (extract(epoch from a.created_at) * 1000)::bigint,
      'items', a.items) order by a.created_at)
    from public.hatua_attempts a where a.learner_id = v_l), '[]'::json));
end $$;

-- The learner's study plan (hours + weak subjects). The first day that counts is fixed by the
-- server the first time and never moves, so re-saving a plan cannot wipe out missed days.
create or replace function public.hatua_save_plan(p_token text, p_plan jsonb) returns json
language plpgsql security definer set search_path = public as $$
declare v_l uuid := public.hatua_token_learner(p_token); v_old jsonb; v_start date; v_today date := public.hatua_today();
begin
  if v_l is null then return json_build_object('error', 'session'); end if;
  if p_plan is null or jsonb_typeof(p_plan) <> 'object' or octet_length(p_plan::text) > 2000
     or (p_plan - 'am' - 'pm' - 'weak' - 'start' - 'subjects') <> '{}'::jsonb
     or jsonb_typeof(coalesce(p_plan->'subjects', '[]'::jsonb)) <> 'array' or jsonb_array_length(coalesce(p_plan->'subjects', '[]'::jsonb)) > 12
     or jsonb_typeof(coalesce(p_plan->'weak', '[]'::jsonb)) <> 'array' or jsonb_array_length(coalesce(p_plan->'weak', '[]'::jsonb)) > 4
     or coalesce(jsonb_typeof(p_plan->'am'), 'null') not in ('array', 'null')
     or coalesce(jsonb_typeof(p_plan->'pm'), 'null') not in ('array', 'null') then
    return json_build_object('error', 'plan');
  end if;
  select plan into v_old from public.hatua_learners where id = v_l for update;
  if v_old is not null and coalesce(v_old->>'start', '') ~ '^\d{4}-\d{2}-\d{2}$' then v_start := (v_old->>'start')::date;
  elsif p_plan->>'start' in (v_today::text, (v_today + 1)::text) then v_start := (p_plan->>'start')::date;
  else v_start := v_today; end if;
  update public.hatua_learners set plan = jsonb_set(p_plan, '{start}', to_jsonb(v_start::text)), plan_at = now() where id = v_l;
  return json_build_object('plan', (select plan from public.hatua_learners where id = v_l));
end $$;

-- Practice questions answered (first try of each). Sending the same id again counts once.
-- The day is decided here (Kenya time); work done offline may count for yesterday, never earlier.
create or replace function public.hatua_log_practice(p_token text, p_items jsonb) returns json
language plpgsql security definer set search_path = public as $$
declare v_l uuid := public.hatua_token_learner(p_token); v_today date := public.hatua_today(); e jsonb; v_day date; v_n int := 0; v_have int;
begin
  if v_l is null then return json_build_object('error', 'session'); end if;
  if p_items is null or jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) > 200 then return json_build_object('error', 'items'); end if;
  perform 1 from public.hatua_learners where id = v_l for update;
  for e in select * from jsonb_array_elements(p_items) loop
    if jsonb_typeof(e) <> 'object' or coalesce(e->>'id', '') !~ '^[0-9a-f]{8}-([0-9a-f]{4}-){3}[0-9a-f]{12}$'
       or coalesce(e->>'t', '') !~ '^[a-z0-9-]{1,40}$' then continue; end if;
    v_day := case when e->>'d' in (v_today::text, (v_today - 1)::text) then (e->>'d')::date else v_today end;
    select count(*) into v_have from public.hatua_practice where learner_id = v_l and day = v_day;
    if v_have >= 300 then continue; end if; -- a day's practice is capped
    insert into public.hatua_practice (id, learner_id, day, topic, ok)
    values ((e->>'id')::uuid, v_l, v_day, e->>'t', coalesce(e->'ok' = 'true'::jsonb, false)) on conflict (id) do nothing;
    if found then v_n := v_n + 1; end if;
  end loop;
  return json_build_object('saved', v_n);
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
revoke all on function public.hatua_token_learner(text), public.hatua_teacher_owns_class(uuid), public.hatua_new_pin(), public.hatua_today(),
  public.hatua_new_username(uuid, text) from public, anon, authenticated;
revoke all on function public.hatua_approve_learner(uuid), public.hatua_set_class_join(uuid, boolean) from public, anon;
grant execute on function public.hatua_approve_learner(uuid), public.hatua_set_class_join(uuid, boolean) to authenticated;
revoke all on function public.hatua_join_class(text, text, text) from public;
grant execute on function public.hatua_join_class(text, text, text) to anon, authenticated;
revoke all on function public.hatua_teacher_upsert(text, text, text), public.hatua_teacher_home(), public.hatua_create_class(text, int, text),
  public.hatua_delete_class(uuid), public.hatua_add_learner(uuid, text), public.hatua_reset_pin(uuid), public.hatua_delete_learner(uuid),
  public.hatua_class_detail(uuid), public.hatua_attempt_full(uuid), public.hatua_set_marks(uuid, jsonb),
  public.hatua_set_class_rules(uuid, int, int, int), public.hatua_set_class_school(uuid, text) from public, anon;
grant execute on function public.hatua_teacher_upsert(text, text, text), public.hatua_teacher_home(), public.hatua_create_class(text, int, text),
  public.hatua_delete_class(uuid), public.hatua_add_learner(uuid, text), public.hatua_reset_pin(uuid), public.hatua_delete_learner(uuid),
  public.hatua_class_detail(uuid), public.hatua_attempt_full(uuid), public.hatua_set_marks(uuid, jsonb),
  public.hatua_set_class_rules(uuid, int, int, int), public.hatua_set_class_school(uuid, text) to authenticated;
revoke all on function public.hatua_learner_login(text, text, text), public.hatua_learner_logout(text), public.hatua_my_attempts(text),
  public.hatua_submit_attempt(text, uuid, text, text, text, jsonb, int, int),
  public.hatua_save_plan(text, jsonb), public.hatua_log_practice(text, jsonb) from public;
grant execute on function public.hatua_learner_login(text, text, text), public.hatua_learner_logout(text), public.hatua_my_attempts(text),
  public.hatua_submit_attempt(text, uuid, text, text, text, jsonb, int, int),
  public.hatua_save_plan(text, jsonb), public.hatua_log_practice(text, jsonb) to anon, authenticated;

-- Each check raises an exception if a rule is broken.
create temp table v(k text primary key, val text);
grant all on v to anon, authenticated;

-- Teacher A creates a class and learners
set role authenticated; select set_config('request.jwt.claim.sub', '11111111-1111-1111-1111-111111111111', false);
select hatua_teacher_upsert('Mwalimu A', 'Test School');
insert into v select 'class', (hatua_create_class('7 Blue', 7, 'Test Junior School')->>'id');
do $$ declare r json; begin
  r := hatua_add_learner((select val from v where k='class')::uuid, 'Achieng Wanjiru');
  assert r->>'username' ~ '^achieng[0-9]{2}$', 'username ' || r::text;
  assert r->>'pin' ~ '^[0-9]{4}$', 'pin ' || r::text;
  insert into v values ('pin', r->>'pin'), ('lid', r->>'id'), ('user', r->>'username');
  r := hatua_add_learner((select val from v where k='class')::uuid, 'Achieng Otieno');
  assert r->>'username' ~ '^achieng[0-9]{2}$' and r->>'username' <> (select val from v where k='user'), 'second Achieng gets a different username ' || r::text;
  assert hatua_create_class('X', 9, 'S')->>'error' = 'grade';
  assert hatua_create_class('X', 7)->>'error' = 'school', 'class without a school';
  assert hatua_create_class('X', 7, '  ')->>'error' = 'school', 'blank school';
end $$;
insert into v select 'code', (hatua_class_detail((select val from v where k='class')::uuid)->'class'->>'code');

-- Teachers and supervisors: role saved; details typed at sign-up survive email confirmation
do $$ declare r json; begin
  r := hatua_teacher_home();
  assert r->'teacher'->>'role' = 'teacher', 'A is a teacher ' || r::text;
  assert hatua_teacher_upsert('Mwalimu A', 'Test School', 'boss')->>'error' = 'role', 'bad role accepted';
  r := hatua_teacher_upsert('Mwalimu A', '', null);
  assert r->>'school' = '' and r->>'role' = 'teacher', 'school optional, role kept ' || r::text;
  perform hatua_teacher_upsert('Mwalimu A', 'Test School');   -- the old two-argument call still works
end $$;
select set_config('request.jwt.claim.sub', '33333333-3333-3333-3333-333333333333', false);
do $$ declare r json; c json; begin
  r := hatua_teacher_home();   -- first visit after confirming the email
  assert r->'teacher'->>'name' = 'Sheldon O' and r->'teacher'->>'role' = 'supervisor' and r->'teacher'->>'school' = '', 'supervisor from sign-up details ' || r::text;
  c := hatua_create_class('Holiday group', 8, 'Kilimani Junior School');
  assert hatua_set_class_school((c->>'id')::uuid, 'Kilimani JS')->>'ok' = 'true', 'set school';
  assert hatua_set_class_school((c->>'id')::uuid, '')->>'error' = 'school', 'empty school refused';
  assert hatua_class_detail((c->>'id')::uuid)->'class'->>'school' = 'Kilimani JS', 'school in class detail';
  assert hatua_set_class_school((select val from v where k='class')::uuid, 'Hijack')->>'error' = 'denied', 'school of another''s class';
  assert c->>'code' is not null, 'supervisor can create a class';
  assert (hatua_add_learner((c->>'id')::uuid, 'Test Learner')->>'pin') is not null, 'supervisor can add learners';
  assert hatua_set_class_rules((c->>'id')::uuid, 10, 1, 127)->>'ok' = 'true', 'supervisor can set rules';
  assert hatua_class_detail((select val from v where k='class')::uuid)->>'error' = 'denied', 'supervisor cannot see a teacher''s class';
  assert hatua_teacher_upsert('Sheldon O', null, 'teacher')->>'role' = 'teacher', 'role can be changed';
  perform hatua_teacher_upsert('Sheldon O', null, 'supervisor');
end $$;
select set_config('request.jwt.claim.sub', '44444444-4444-4444-4444-444444444444', false);
do $$ begin assert hatua_teacher_home()->'teacher'->>'role' = 'teacher', 'unknown role in sign-up details becomes teacher'; end $$;
select set_config('request.jwt.claim.sub', '11111111-1111-1111-1111-111111111111', false);

-- Teacher B cannot see or change A's class
select set_config('request.jwt.claim.sub', '22222222-2222-2222-2222-222222222222', false);
do $$ begin
  assert hatua_class_detail((select val from v where k='class')::uuid)->>'error' = 'denied', 'B read A class';
  assert hatua_add_learner((select val from v where k='class')::uuid, 'Intruder')->>'error' = 'denied', 'B added learner';
  assert hatua_reset_pin((select val from v where k='lid')::uuid)->>'error' = 'denied', 'B reset pin';
  assert hatua_delete_class((select val from v where k='class')::uuid)->>'error' = 'denied', 'B deleted class';
end $$;

-- Anonymous visitor: no table access, no teacher functions
reset role; set role anon; select set_config('request.jwt.claim.sub', '', false);
do $$ begin
  begin perform * from hatua_learners; raise exception 'anon read learners'; exception when insufficient_privilege then null; end;
  begin perform * from hatua_attempts; raise exception 'anon read attempts'; exception when insufficient_privilege then null; end;
  begin perform hatua_class_detail((select val from v where k='class')::uuid); raise exception 'anon called teacher fn'; exception when insufficient_privilege then null; end;
  begin perform hatua_token_learner('x'); raise exception 'anon called helper'; exception when insufficient_privilege then null; end;
end $$;

-- Learner login: wrong PIN, lockout after 5, right PIN while locked refused
do $$ declare r json; code text := (select val from v where k='code'); pin text := (select val from v where k='pin'); bad text; i int; begin
  bad := lpad(((pin::int + 1) % 10000)::text, 4, '0');
  assert hatua_learner_login(code, 'nobody', pin)->>'error' = 'wrong';
  for i in 1..4 loop assert hatua_learner_login(code, (select val from v where k='user'), bad)->>'error' = 'wrong', 'wrong pin accepted'; end loop;
  r := hatua_learner_login(lower(code), ' ' || upper((select val from v where k='user')) || ' ', pin);  -- case/space tolerant; resets fails
  assert r->>'token' is not null, 'login failed ' || r::text;
  assert r->'class'->>'school' = 'Test Junior School', 'learner gets the class school ' || r::text;
  for i in 1..5 loop perform hatua_learner_login(code, (select val from v where k='user'), bad); end loop;
  r := hatua_learner_login(code, (select val from v where k='user'), pin);
  assert r->>'error' = 'locked', 'not locked after 5 fails: ' || r::text;
end $$;
reset role;
update hatua_learners set locked_until = now() - interval '1 second';  -- time passes
set role anon;
do $$ declare r json; tok text; i int; id uuid; begin
  r := hatua_learner_login((select val from v where k='code'), (select val from v where k='user'), (select val from v where k='pin'));
  tok := r->>'token'; assert tok is not null, 'login after lock expiry ' || r::text;
  -- v8: username + PIN only, no class code
  r := hatua_learner_login('', ' ' || upper((select val from v where k='user')), (select val from v where k='pin'));
  assert r->>'token' is not null and r->'class'->>'code' = (select val from v where k='code'), 'sign in without class code ' || r::text;
  assert hatua_learner_login(null, (select val from v where k='user'), lpad((((select val from v where k='pin')::int + 1) % 10000)::text, 4, '0'))->>'error' = 'wrong', 'no code + wrong PIN refused';
  assert hatua_learner_login('', 'nobody99', '2580')->>'error' = 'wrong', 'unknown username refused';
  perform hatua_learner_login('', (select val from v where k='user'), (select val from v where k='pin'));  -- reset fails after the wrong try
  assert hatua_submit_attempt('forged', gen_random_uuid(), 'g7-whole', 'topic', 'T', '[{"a":1}]', 8, 8)->>'error' = 'session', 'forged token';
  -- six attempts allowed, seventh refused
  for i in 1..6 loop
    r := hatua_submit_attempt(tok, gen_random_uuid(), 'g7-whole', 'topic', '1.1 Whole Numbers', '[{"seed":1,"sketch":"data:x"}]', 5, 8);
    assert (r->>'no')::int = i, 'attempt numbering ' || r::text;
  end loop;
  assert hatua_submit_attempt(tok, gen_random_uuid(), 'g7-whole', 'topic', 'T', '[{"a":1}]', 8, 8)->>'error' = 'limit', '7th attempt allowed';
  -- a different assessment has its own count; resending the same id is idempotent
  id := gen_random_uuid();
  assert (hatua_submit_attempt(tok, id, 'test7', 'test', 'Mixed', '[{"a":1}]', 99, 99)->>'no')::int = 1;
  r := hatua_submit_attempt(tok, id, 'test7', 'test', 'Mixed', '[{"a":1}]', 1, 1);
  assert (r->>'no')::int = 1 and (r->>'repeat')::boolean, 'resend not idempotent ' || r::text;
  assert hatua_submit_attempt(tok, gen_random_uuid(), 'BAD KEY', 'topic', 'T', '[{"a":1}]', 1, 1)->>'error' = 'kind';
  assert hatua_submit_attempt(tok, gen_random_uuid(), 'x', 'topic', 'T', '[]', 1, 1)->>'error' = 'items';
  assert json_array_length(hatua_my_attempts(tok)->'attempts') = 7, 'my attempts';
  insert into v values ('tok', tok);
end $$;
reset role;
do $$ begin assert (select max from hatua_attempts where akey='test7') = 40, 'score not clamped'; end $$;

-- Teacher A sees attempts (without sketches), marks one, B cannot
set role authenticated; select set_config('request.jwt.claim.sub', '11111111-1111-1111-1111-111111111111', false);
do $$ declare d json; aid uuid; begin
  d := hatua_class_detail((select val from v where k='class')::uuid);
  assert json_array_length(d->'attempts') = 7, 'teacher attempts';
  assert not ((d->'attempts'->0->'items'->0)::jsonb ? 'sketch'), 'sketch not stripped';
  aid := (d->'attempts'->0->>'id')::uuid;
  assert (hatua_attempt_full(aid)->'items'->0)::jsonb ? 'sketch', 'full attempt lacks sketch';
  assert hatua_set_marks(aid, '{"0":{"m":"2","c":"Good"}}')->>'ok' = 'true';
  insert into v values ('aid', aid::text);
end $$;
select set_config('request.jwt.claim.sub', '22222222-2222-2222-2222-222222222222', false);
do $$ begin
  assert hatua_set_marks((select val from v where k='aid')::uuid, '{}')->>'error' = 'denied', 'B set marks';
  assert hatua_attempt_full((select val from v where k='aid')::uuid)->>'error' = 'denied', 'B read attempt';
end $$;

-- Study plan: the learner saves a plan; the start day is fixed by the server and never moves
reset role; set role anon;
do $$ declare r json; tok text := (select val from v where k='tok'); t date := (now() at time zone 'Africa/Nairobi')::date; begin
  assert hatua_save_plan('forged', '{"am":[510,720]}')->>'error' = 'session', 'forged token saved plan';
  assert hatua_save_plan(tok, '{"am":[510,720],"evil":"x"}')->>'error' = 'plan', 'unknown key accepted';
  assert hatua_save_plan(tok, '{"am":[510,720],"weak":["a","b","c","d","e"]}')->>'error' = 'plan', '5 weak accepted';
  assert hatua_save_plan(tok, '[1,2]')->>'error' = 'plan', 'array plan accepted';
  assert hatua_save_plan(tok, '{"am":[510,720],"subjects":"maths"}')->>'error' = 'plan', 'subjects not a list accepted';
  assert hatua_save_plan(tok, '{"am":[510,720],"subjects":["a","b","c","d","e","f","g","h","i","j","k","l","m"]}')->>'error' = 'plan', '13 subjects accepted';
  r := hatua_save_plan(tok, ('{"am":[510,720],"pm":[870,1020],"weak":["maths"],"start":"' || (t - 30) || '"}')::jsonb);
  assert r->'plan'->>'start' = t::text, 'back-dated start accepted: ' || r::text;
  r := hatua_save_plan(tok, ('{"am":[540,720],"pm":null,"weak":["sci"],"start":"' || (t + 5) || '"}')::jsonb);
  assert r->'plan'->>'start' = t::text, 'start moved by re-saving: ' || r::text;
  assert r->'plan'->'weak'->>0 = 'sci', 'plan not updated';
  r := hatua_my_attempts(tok);
  assert r->'plan'->>'start' = t::text and (r->'rules'->>'practice')::int = 20 and (r->'rules'->>'days')::int = 31, 'my plan/rules ' || r::text;
  assert r->>'today' = t::text, 'server today';
end $$;

-- Practice log: counted once per id, day decided by the server, capped per day
do $$ declare r json; tok text := (select val from v where k='tok'); t date := (now() at time zone 'Africa/Nairobi')::date; a uuid := gen_random_uuid(); begin
  assert hatua_log_practice('forged', '[]')->>'error' = 'session', 'forged practice';
  r := hatua_log_practice(tok, jsonb_build_array(
    jsonb_build_object('id', a, 't', 'g7-whole', 'ok', true, 'd', t),
    jsonb_build_object('id', gen_random_uuid(), 't', 'g7-whole', 'ok', false, 'd', t - 1),       -- yesterday: allowed (offline)
    jsonb_build_object('id', gen_random_uuid(), 't', 'g7-whole', 'ok', true, 'd', t - 9),        -- older: counted today
    jsonb_build_object('id', gen_random_uuid(), 't', 'BAD TOPIC', 'ok', true, 'd', t),           -- skipped
    jsonb_build_object('id', 'not-a-uuid', 't', 'g7-whole', 'ok', true),                         -- skipped
    jsonb_build_object('id', gen_random_uuid(), 't', 'g7-whole', 'ok', 'yes', 'd', t)));         -- odd ok = false
  assert (r->>'saved')::int = 4, 'saved ' || r::text;
  assert (hatua_log_practice(tok, jsonb_build_array(jsonb_build_object('id', a, 't', 'g7-whole', 'ok', true)))->>'saved')::int = 0, 'resend counted twice';
  r := hatua_my_attempts(tok);
  assert json_array_length(r->'practice') = 2, 'practice days ' || (r->'practice')::text;
  assert (select (x->>'n')::int from json_array_elements(r->'practice') x where x->>'d' = t::text) = 3, 'today count ' || (r->'practice')::text;
  assert (select (x->>'c')::int from json_array_elements(r->'practice') x where x->>'d' = t::text) = 2, 'today correct ' || (r->'practice')::text;
  assert (select (x->>'n')::int from json_array_elements(r->'ptopics') x where x->>'t' = 'g7-whole') = 4, 'topic totals';
  assert hatua_log_practice(tok, (select jsonb_agg(jsonb_build_object('id', gen_random_uuid(), 't', 'x')) from generate_series(1, 201)))->>'error' = 'items', '201 items accepted';
  for i in 1..2 loop perform hatua_log_practice(tok, (select jsonb_agg(jsonb_build_object('id', gen_random_uuid(), 't', 'x')) from generate_series(1, 200))); end loop;
  assert (select (x->>'n')::int from json_array_elements(hatua_my_attempts(tok)->'practice') x where x->>'d' = t::text) = 300, 'daily cap';
end $$;
reset role;
do $$ begin
  begin set role anon; perform * from hatua_practice; raise exception 'anon read practice'; exception when insufficient_privilege then null; end;
  reset role;
end $$;

-- Class rules: only the owner sets them, values checked; teacher sees plans and practice
set role authenticated; select set_config('request.jwt.claim.sub', '22222222-2222-2222-2222-222222222222', false);
do $$ begin
  assert hatua_set_class_rules((select val from v where k='class')::uuid, 5, 1, 31)->>'error' = 'denied', 'B set rules';
end $$;
select set_config('request.jwt.claim.sub', '11111111-1111-1111-1111-111111111111', false);
do $$ declare d json; c uuid := (select val from v where k='class')::uuid; begin
  assert hatua_set_class_rules(c, 101, 1, 31)->>'error' = 'rules', 'practice > 100';
  assert hatua_set_class_rules(c, 10, 11, 31)->>'error' = 'rules', 'assess > 10';
  assert hatua_set_class_rules(c, 10, 1, 0)->>'error' = 'rules', 'no study days';
  assert hatua_set_class_rules(c, 10, 1, 128)->>'error' = 'rules', 'days > 127';
  assert hatua_set_class_rules(c, null, 1, 31)->>'error' = 'rules', 'null practice';
  assert hatua_set_class_rules(c, 15, 3, 63)->>'ok' = 'true', 'set rules';
  d := hatua_class_detail(c);
  assert (d->'class'->'rules'->>'practice')::int = 15 and (d->'class'->'rules'->>'assess')::int = 3 and (d->'class'->'rules'->>'days')::int = 63, 'rules ' || (d->'class')::text;
  assert (select count(*) from json_array_elements(d->'learners') l where l->'plan'->>'start' is not null) = 1, 'plan visible to teacher';
  assert (select sum((p->>'n')::int) from json_array_elements(d->'practice') p) = 301, 'practice visible to teacher: ' || (d->'practice')::text;
  assert d->>'today' is not null, 'today';
end $$;
reset role; set role anon;
do $$ begin assert (hatua_my_attempts((select val from v where k='tok'))->'rules'->>'assess')::int = 3, 'learner sees new rules'; end $$;
reset role; set role authenticated;

-- Join requests (v7): a learner asks with the class code; they cannot sign in until approved
reset role; set role anon; select set_config('request.jwt.claim.sub', '', false);
do $$ declare r json; code text := (select val from v where k='code'); begin
  assert hatua_join_class('ZZZZZZ', 'Brian Otieno', '2580')->>'error' = 'code', 'unknown code';
  assert hatua_join_class(code, 'Brian', '2580')->>'error' = 'name', 'first name only refused';
  assert hatua_join_class(code, 'Brian Otieno', '12a4')->>'error' = 'pin', 'bad pin';
  assert hatua_join_class(code, 'Brian Otieno', '1234')->>'error' = 'easy_pin', '1234 refused';
  assert hatua_join_class(code, 'Brian Otieno', '7777')->>'error' = 'easy_pin', '7777 refused';
  assert hatua_join_class(code, 'Brian Otieno', '6543')->>'error' = 'easy_pin', '6543 refused';
  r := hatua_join_class(lower(code), '  Brian   Otieno ', '2580');
  assert r->>'username' ~ '^brian[0-9]{2}$' and r->'class'->>'name' = '7 Blue', 'join ' || r::text;
  insert into v values ('buser', r->>'username');
  assert hatua_join_class(code, 'brian otieno', '2581')->>'error' = 'already', 'same name twice';
  assert hatua_learner_login(code, (select val from v where k='buser'), '0000')->>'error' = 'wrong', 'pending + wrong pin says wrong';
  assert hatua_learner_login(code, (select val from v where k='buser'), '2580')->>'error' = 'pending', 'pending learner cannot sign in';
  begin perform hatua_approve_learner(gen_random_uuid()); raise exception 'anon approved'; exception when insufficient_privilege then null; end;
  begin perform hatua_new_username(gen_random_uuid(), 'x'); raise exception 'anon called username helper'; exception when insufficient_privilege then null; end;
end $$;
reset role;
do $$ begin assert (select count(*) from hatua_sessions s join hatua_learners l on l.id = s.learner_id where l.username = (select val from v where k='buser')) = 0, 'pending learner got a session'; end $$;
set role authenticated; select set_config('request.jwt.claim.sub', '22222222-2222-2222-2222-222222222222', false);
do $$ declare b uuid; begin
  reset role; select id into b from hatua_learners where username = (select val from v where k='buser'); set role authenticated;
  assert hatua_approve_learner(b)->>'error' = 'denied', 'B approved A''s learner';
  assert hatua_set_class_join((select val from v where k='class')::uuid, false)->>'error' = 'denied', 'B closed A''s class';
end $$;
select set_config('request.jwt.claim.sub', '11111111-1111-1111-1111-111111111111', false);
do $$ declare d json; h json; b uuid; begin
  d := hatua_class_detail((select val from v where k='class')::uuid);
  assert json_array_length(d->'requests') = 1 and d->'requests'->0->>'name' = 'Brian Otieno', 'request listed ' || (d->'requests')::text;
  assert not exists (select 1 from json_array_elements(d->'learners') l where l->>'username' = (select val from v where k='buser')), 'pending not among learners';
  assert (d->'class'->>'join_open')::boolean, 'joining open by default';
  h := hatua_teacher_home();
  assert (select (c->>'waiting')::int from json_array_elements(h->'classes') c where c->>'id' = (select val from v where k='class')) = 1, 'waiting count ' || h::text;
  b := (d->'requests'->0->>'id')::uuid;
  assert hatua_approve_learner(b)->>'ok' = 'true', 'approve';
  d := hatua_class_detail((select val from v where k='class')::uuid);
  assert json_array_length(d->'requests') = 0 and exists (select 1 from json_array_elements(d->'learners') l where l->>'username' = (select val from v where k='buser')), 'approved learner listed';
  assert hatua_set_class_join((select val from v where k='class')::uuid, false)->>'ok' = 'true', 'close joining';
end $$;
reset role; set role anon;
do $$ declare code text := (select val from v where k='code'); begin
  assert hatua_learner_login(code, (select val from v where k='buser'), '2580')->>'token' is not null, 'approved learner signs in with own PIN';
  assert hatua_join_class(code, 'Faith Chebet', '2580')->>'error' = 'closed', 'closed class refuses requests';
end $$;
reset role; set role authenticated; select set_config('request.jwt.claim.sub', '11111111-1111-1111-1111-111111111111', false);
do $$ declare i int; code text := (select val from v where k='code'); begin
  perform hatua_set_class_join((select val from v where k='class')::uuid, true);
  set local role anon;
  for i in 1..20 loop assert hatua_join_class(code, 'Spam Learner' || chr(96 + i), '2580')->>'username' is not null, 'request ' || i; end loop;
  assert hatua_join_class(code, 'One More', '2580')->>'error' = 'busy', 'at most 20 waiting';
end $$;
reset role;
delete from hatua_learners where status = 'pending';
set role authenticated;

-- Older usernames that exist in two classes: without a class code Hatua asks for it
reset role;
insert into hatua_learners (class_id, display_name, username, pin_hash)
  select c.id, 'Old Wanjiku', 'wanjiku', extensions.crypt('4826', extensions.gen_salt('bf', 8)) from hatua_classes c order by c.created_at limit 2;
do $$ begin
  assert (select count(*) from hatua_learners where username = 'wanjiku') = 2, 'two legacy learners';
  assert hatua_new_username(gen_random_uuid(), 'Wanjiku Kamau') ~ '^wanjiku[0-9]{2}$', 'new usernames always get digits';
end $$;
set role anon;
do $$ begin
  assert hatua_learner_login('', 'wanjiku', '4826')->>'error' = 'need_code', 'duplicate username asks for the class code';
  assert hatua_learner_login((select val from v where k='code'), 'wanjiku', '4826')->>'token' is not null, 'with the class code it works';
end $$;
reset role; delete from hatua_learners where username = 'wanjiku'; set role authenticated;

-- Reset PIN logs the learner out; delete learner removes their attempts
select set_config('request.jwt.claim.sub', '11111111-1111-1111-1111-111111111111', false);
do $$ begin
  perform hatua_reset_pin((select val from v where k='lid')::uuid);
  assert hatua_my_attempts((select val from v where k='tok'))->>'error' = 'session', 'old token still valid after PIN reset';
  perform hatua_delete_learner((select val from v where k='lid')::uuid);
end $$;
reset role;
do $$ begin assert (select count(*) from hatua_attempts) = 0, 'attempts not deleted with learner';
  assert (select count(*) from hatua_practice) = 0, 'practice not deleted with learner'; end $$;
select 'ALL SQL CHECKS PASSED';

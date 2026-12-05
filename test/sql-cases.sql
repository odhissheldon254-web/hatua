-- Each check raises an exception if a rule is broken.
create temp table v(k text primary key, val text);
grant all on v to anon, authenticated;

-- Teacher A creates a class and learners
set role authenticated; select set_config('request.jwt.claim.sub', '11111111-1111-1111-1111-111111111111', false);
select hatua_teacher_upsert('Mwalimu A', 'Test School');
insert into v select 'class', (hatua_create_class('7 Blue', 7)->>'id');
do $$ declare r json; begin
  r := hatua_add_learner((select val from v where k='class')::uuid, 'Achieng Wanjiru');
  assert r->>'username' = 'achieng', 'username ' || r::text;
  assert r->>'pin' ~ '^[0-9]{4}$', 'pin ' || r::text;
  insert into v values ('pin', r->>'pin'), ('lid', r->>'id');
  r := hatua_add_learner((select val from v where k='class')::uuid, 'Achieng Otieno');
  assert r->>'username' = 'achieng2', 'dup username ' || r::text;
  assert hatua_create_class('X', 9)->>'error' = 'grade';
end $$;
insert into v select 'code', (hatua_class_detail((select val from v where k='class')::uuid)->'class'->>'code');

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
  for i in 1..4 loop assert hatua_learner_login(code, 'achieng', bad)->>'error' = 'wrong', 'wrong pin accepted'; end loop;
  r := hatua_learner_login(lower(code), ' Achieng ', pin);  -- case/space tolerant; resets fails
  assert r->>'token' is not null, 'login failed ' || r::text;
  for i in 1..5 loop perform hatua_learner_login(code, 'achieng', bad); end loop;
  r := hatua_learner_login(code, 'achieng', pin);
  assert r->>'error' = 'locked', 'not locked after 5 fails: ' || r::text;
end $$;
reset role;
update hatua_learners set locked_until = now() - interval '1 second';  -- time passes
set role anon;
do $$ declare r json; tok text; i int; id uuid; begin
  r := hatua_learner_login((select val from v where k='code'), 'achieng', (select val from v where k='pin'));
  tok := r->>'token'; assert tok is not null, 'login after lock expiry ' || r::text;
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

-- Reset PIN logs the learner out; delete learner removes their attempts
select set_config('request.jwt.claim.sub', '11111111-1111-1111-1111-111111111111', false);
do $$ begin
  perform hatua_reset_pin((select val from v where k='lid')::uuid);
  assert hatua_my_attempts((select val from v where k='tok'))->>'error' = 'session', 'old token still valid after PIN reset';
  perform hatua_delete_learner((select val from v where k='lid')::uuid);
end $$;
reset role;
do $$ begin assert (select count(*) from hatua_attempts) = 0, 'attempts not deleted with learner'; end $$;
select 'ALL SQL CHECKS PASSED';

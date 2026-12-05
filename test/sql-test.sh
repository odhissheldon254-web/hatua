#!/usr/bin/env bash
# Runs supabase/setup.sql on a throwaway Postgres (Docker) with a minimal
# stand-in for Supabase's auth schema, then attacks the rules.
set -euo pipefail
cd "$(dirname "$0")/.."
NAME=hatua-sqltest-$$
docker run -d --rm --name $NAME -e POSTGRES_PASSWORD=x postgres:16-alpine >/dev/null
trap 'docker rm -f $NAME >/dev/null 2>&1' EXIT
for i in $(seq 1 30); do docker exec $NAME pg_isready -U postgres >/dev/null 2>&1 && break; sleep 1; done
sleep 2
P() { docker exec -i $NAME psql -U postgres -v ON_ERROR_STOP=1 -q -t -A "$@"; }
P <<'SQL'
create role anon nologin; create role authenticated nologin;
create schema auth; create schema extensions;
grant usage on schema public, extensions to anon, authenticated;
create table auth.users (id uuid primary key, raw_user_meta_data jsonb);
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
grant usage on schema auth to anon, authenticated;
insert into auth.users values ('11111111-1111-1111-1111-111111111111', null), ('22222222-2222-2222-2222-222222222222', null),
  ('33333333-3333-3333-3333-333333333333', '{"name":"Sheldon O","school":"","role":"supervisor"}'), ('44444444-4444-4444-4444-444444444444', '{"name":"Jane","role":"admin"}');
SQL
docker cp supabase/setup.sql $NAME:/setup.sql
P -f /setup.sql; P -f /setup.sql   # twice: must be re-runnable
echo "setup ran twice OK"
docker cp test/sql-cases.sql $NAME:/cases.sql
P -f /cases.sql

#!/usr/bin/env bash
# Throw-away PostgreSQL: applies the Physics fixture, proves the Maths migration leaves Physics untouched,
# runs the security tests, then proves the rollback restores the original state. Usage: bash supabase/tests/run_rls_tests.sh
set -euo pipefail
cd "$(dirname "$0")/../.."
BIN=${PGBIN:-$(dirname "$(ls /usr/lib/postgresql/*/bin/initdb 2>/dev/null | tail -1 || which initdb)")}
D=$(mktemp -d); chmod 777 "$D"; PORT=${PGPORT:-54331}
[ "$(id -u)" = 0 ] && AS="su postgres -c" || AS="bash -c"
$AS "$BIN/initdb -D $D/data -A trust >/dev/null"
$AS "$BIN/pg_ctl -D $D/data -o '-p $PORT -k $D' -l $D/log -w start >/dev/null"
trap '$AS "$BIN/pg_ctl -D $D/data -m immediate stop >/dev/null" || true' EXIT
P="$BIN/psql -h $D -p $PORT -U postgres -v ON_ERROR_STOP=1 -q -t -A"
$AS "$P -c 'create database t' postgres"
$AS "$P -d t -f supabase/tests/auth_shim.sql"
$AS "$P -d t -f supabase/tests/fixtures/physics_init_fixture.sql"
DIG="select md5(string_agg(x, '|' order by x)) from (
 select 'pol:'||tablename||policyname||cmd||roles::text||coalesce(qual,'')||coalesce(with_check,'') x from pg_policies where tablename not like 'maths\_%'
 union all select 'col:'||table_name||column_name||data_type||coalesce(column_default,'')||is_nullable from information_schema.columns where table_schema='public' and table_name not like 'maths\_%'
 union all select 'con:'||conrelid::regclass::text||pg_get_constraintdef(oid) from pg_constraint where connamespace='public'::regnamespace and conrelid::regclass::text not like 'maths\_%'
 union all select 'trg:'||tgname||tgrelid::regclass::text from pg_trigger where not tgisinternal and tgrelid::regclass::text not like 'maths\_%'
 union all select 'fn:'||proname||prosecdef::text||coalesce(proconfig::text,'') from pg_proc where pronamespace='public'::regnamespace and proname not like 'maths\_%'
 union all select 'grant:'||grantee||table_name||privilege_type from information_schema.role_table_grants where table_schema='public' and grantee in ('anon','authenticated') and table_name not like 'maths\_%') s"
BEFORE=$($AS "$P -d t -c \"$DIG\"")
$AS "$P -d t -f supabase/migrations/20261201000000_maths_tables.sql"
AFTER=$($AS "$P -d t -c \"$DIG\"")
[ "$BEFORE" = "$AFTER" ] && echo "PHYSICS OBJECTS UNCHANGED by the maths migration ($BEFORE)" || { echo "FAIL: Physics objects changed"; exit 1; }
$AS "$P -d t -f supabase/tests/rls_test.sql" | tail -1
$AS "$P -d t -c \"select 'maths tables: '||count(*) from pg_tables where schemaname='public' and tablename like 'maths\\_%'\""
$AS "$P -d t -f supabase/rollback/20261201000000_maths_tables_rollback.sql"
R=$($AS "$P -d t -c \"$DIG\"")
LEFT=$($AS "$P -d t -c \"select count(*) from pg_tables where tablename like 'maths\\_%' union all select count(*) from pg_proc where proname like 'maths\\_%'\"" | tr '\n' ' ')
[ "$R" = "$BEFORE" ] && echo "ROLLBACK OK: Physics unchanged, maths objects remaining: $LEFT" || { echo "FAIL after rollback"; exit 1; }

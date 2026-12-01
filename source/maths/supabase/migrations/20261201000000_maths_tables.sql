-- AS Mathematics (9709 Pure Mathematics 1) study site: database tables and security.
-- ADDITIVE ONLY: creates new maths_* tables, one helper function and policies.
-- It does not alter, drop or redefine any Physics table, policy, trigger or function.
-- The shared sign-up trigger (public.handle_new_user -> public.profiles) already exists and is reused as is.
--
-- Chapter codes (checked by format so later chapters need no migration):
--   q = Quadratics, fn = Functions, cg = Coordinate geometry, cm = Circular measure,
--   tr = Trigonometry, se = Series, di = Differentiation, in = Integration

create function public.maths_set_updated_at()
returns trigger language plpgsql set search_path = public as $$
begin new.updated_at := now(); return new; end $$;

create table public.maths_objective_progress (
  user_id        uuid not null references auth.users(id) on delete cascade,
  chapter        text not null check (chapter ~ '^[a-z][a-z0-9]{0,11}$'),
  objective_code text not null check (objective_code ~ '^[1-9]\.[0-9]{1,2}\.[0-9]{1,2}$'),
  status         text not null check (status in ('learning','practised','done','revise')),
  updated_at     timestamptz not null default now(),
  primary key (user_id, chapter, objective_code)
);

create table public.maths_section_progress (
  user_id    uuid not null references auth.users(id) on delete cascade,
  chapter    text not null check (chapter ~ '^[a-z][a-z0-9]{0,11}$'),
  section_id text not null check (char_length(section_id) between 1 and 40),
  kind       text not null check (kind in ('read','tool')),   -- read a section / used an interactive tool
  updated_at timestamptz not null default now(),
  primary key (user_id, chapter, section_id, kind)
);

create table public.maths_quiz_results (
  user_id    uuid not null references auth.users(id) on delete cascade,
  chapter    text not null check (chapter ~ '^[a-z][a-z0-9]{0,11}$'),
  source     text not null check (source in ('chapter','hub')),
  answered   int  not null default 0 check (answered >= 0),
  correct    int  not null default 0 check (correct >= 0),
  total      int  not null default 0 check (total >= 0),
  attempts   int  not null default 0 check (attempts >= 0),
  best       int  check (best between 0 and 100),
  last       text check (char_length(last) <= 12),
  wrong_ids  jsonb not null default '[]'::jsonb check (octet_length(wrong_ids::text) <= 20000),
  updated_at timestamptz not null default now(),
  primary key (user_id, chapter, source)
);

create table public.maths_quiz_attempts (
  user_id    uuid not null references auth.users(id) on delete cascade,
  id         text not null check (char_length(id) between 6 and 64),
  chapter    text not null check (chapter ~ '^[a-z][a-z0-9]{0,11}$'),   -- includes 'all' for mixed practice
  score      int  not null check (score >= 0),
  total      int  not null check (total > 0),
  wrong_ids  jsonb not null default '[]'::jsonb check (octet_length(wrong_ids::text) <= 20000),
  taken_at   timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);

create table public.maths_bookmarks (
  user_id    uuid not null references auth.users(id) on delete cascade,
  item_id    text not null check (char_length(item_id) between 1 and 120),
  label      text not null check (char_length(label) <= 200),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, item_id)
);

create table public.maths_notes (
  user_id    uuid not null references auth.users(id) on delete cascade,
  chapter    text not null check (chapter ~ '^[a-z][a-z0-9]{0,11}$'),
  body       text not null check (char_length(body) <= 20000),
  updated_at timestamptz not null default now(),
  primary key (user_id, chapter)
);

-- Past-paper log. Marks are numbers (unlike Physics's free-text score) so percentages can be calculated.
create table public.maths_paper_records (
  user_id        uuid not null references auth.users(id) on delete cascade,
  id             text not null check (char_length(id) between 6 and 64),
  paper          text check (char_length(paper) <= 60),
  session        text check (char_length(session) <= 60),
  question       text check (char_length(question) <= 60),
  chapter        text check (chapter ~ '^[a-z][a-z0-9]{0,11}$'),
  objective_code text check (char_length(objective_code) <= 12),
  marks_obtained int  check (marks_obtained >= 0),
  marks_total    int  check (marks_total > 0),
  needs_revision boolean not null default false,
  notes          text check (char_length(notes) <= 5000),
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),
  primary key (user_id, id),
  check (marks_obtained is null or marks_total is null or marks_obtained <= marks_total)
);

create table public.maths_preferences (
  user_id    uuid not null references auth.users(id) on delete cascade,
  key        text not null check (key ~ '^[a-z_]{1,40}$'),
  value      jsonb not null check (octet_length(value::text) <= 50000),
  updated_at timestamptz not null default now(),
  primary key (user_id, key)
);

-- Revision priorities are derived, not stored: objectives with status 'revise',
-- maths_paper_records.needs_revision and maths_quiz_results.wrong_ids.

do $$
declare t text;
begin
  foreach t in array array['maths_objective_progress','maths_section_progress','maths_quiz_results',
                           'maths_quiz_attempts','maths_bookmarks','maths_notes','maths_paper_records',
                           'maths_preferences']
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format('alter table public.%I force row level security', t);
    execute format('create policy "%1$s_select_own" on public.%1$I for select to authenticated using (user_id = (select auth.uid()))', t);
    execute format('create policy "%1$s_insert_own" on public.%1$I for insert to authenticated with check (user_id = (select auth.uid()))', t);
    execute format('create policy "%1$s_update_own" on public.%1$I for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()))', t);
    execute format('create policy "%1$s_delete_own" on public.%1$I for delete to authenticated using (user_id = (select auth.uid()))', t);
    execute format('revoke all on public.%I from anon', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    execute format('create trigger %1$s_touch before update on public.%1$I for each row execute function public.maths_set_updated_at()', t);
  end loop;
end $$;

revoke all on function public.maths_set_updated_at() from public, anon, authenticated;

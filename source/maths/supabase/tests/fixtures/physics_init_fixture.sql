-- AS Physics study site: database schema, security and sign-up trigger.
-- Run once in the Supabase SQL Editor (or with `supabase db push`).
-- Every table is private to the signed-in student who owns the row.

-- ---------- helper: chapter codes used by the site ----------
-- u = Physical quantities and units, kin = Kinematics, dyn = Dynamics,
-- stat = Forces/density/pressure, wep = Work, energy and power

create table public.profiles (
  id           uuid primary key references auth.users(id) on delete cascade,
  display_name text check (char_length(display_name) <= 60),
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create table public.objective_progress (
  user_id        uuid not null references auth.users(id) on delete cascade,
  chapter        text not null check (chapter in ('u','kin','dyn','stat','wep')),
  objective_code text not null check (objective_code ~ '^[1-5]\.[0-9]\.[0-9]{1,2}$'),
  status         text not null check (status in ('learning','practised','done','revise')),
  updated_at     timestamptz not null default now(),
  primary key (user_id, chapter, objective_code)
);

create table public.section_progress (
  user_id    uuid not null references auth.users(id) on delete cascade,
  chapter    text not null check (chapter in ('u','kin','dyn','stat','wep')),
  section_id text not null check (char_length(section_id) between 1 and 40),
  kind       text not null check (kind in ('read','lab')),   -- read a section / used a lab
  updated_at timestamptz not null default now(),
  primary key (user_id, chapter, section_id, kind)
);

-- Running totals for a chapter's quiz (one row per chapter and quiz source)
create table public.quiz_results (
  user_id    uuid not null references auth.users(id) on delete cascade,
  chapter    text not null check (chapter in ('u','kin','dyn','stat','wep')),
  source     text not null check (source in ('chapter','hub')),
  answered   int  not null default 0 check (answered >= 0),
  correct    int  not null default 0 check (correct >= 0),
  total      int  not null default 0 check (total >= 0),
  attempts   int  not null default 0 check (attempts >= 0),
  best       int  check (best between 0 and 100),
  last       text check (char_length(last) <= 12),                    -- e.g. '7/10'
  wrong_ids  jsonb not null default '[]'::jsonb,              -- questions to revise
  updated_at timestamptz not null default now(),
  primary key (user_id, chapter, source)
);

-- One row per finished practice quiz (history)
create table public.quiz_attempts (
  user_id    uuid not null references auth.users(id) on delete cascade,
  id         text not null check (char_length(id) between 6 and 64),
  chapter    text not null check (chapter in ('u','kin','dyn','stat','wep','all')),
  score      int  not null check (score >= 0),
  total      int  not null check (total > 0),
  wrong_ids  jsonb not null default '[]'::jsonb,
  taken_at   timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);

create table public.bookmarks (
  user_id    uuid not null references auth.users(id) on delete cascade,
  item_id    text not null check (char_length(item_id) between 1 and 120),
  label      text not null check (char_length(label) <= 200),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, item_id)
);

create table public.notes (
  user_id    uuid not null references auth.users(id) on delete cascade,
  chapter    text not null check (chapter in ('u','kin','dyn','stat','wep')),
  body       text not null check (char_length(body) <= 20000),
  updated_at timestamptz not null default now(),
  primary key (user_id, chapter)
);

create table public.paper_records (
  user_id        uuid not null references auth.users(id) on delete cascade,
  id             text not null check (char_length(id) between 6 and 64),
  paper          text check (char_length(paper) <= 60),
  session        text check (char_length(session) <= 60),
  question       text check (char_length(question) <= 60),
  chapter        text check (chapter in ('u','kin','dyn','stat','wep')),
  objective_code text check (char_length(objective_code) <= 12),
  score          text check (char_length(score) <= 40),
  needs_revision boolean not null default false,
  notes          text check (char_length(notes) <= 5000),
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),
  primary key (user_id, id)
);

-- Small settings and "recently studied" state (key / JSON value)
create table public.preferences (
  user_id    uuid not null references auth.users(id) on delete cascade,
  key        text not null check (key in ('opened','last','worksheets','worksheet_limit')),
  value      jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, key)
);

-- Revision priorities are derived, not stored: objectives with status 'revise',
-- paper_records.needs_revision, and quiz_results.wrong_ids.

-- ---------- Row Level Security ----------
do $$
declare t text;
begin
  foreach t in array array['objective_progress','section_progress','quiz_results','quiz_attempts',
                           'bookmarks','notes','paper_records','preferences']
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format('alter table public.%I force row level security', t);
    execute format('create policy "%1$s_select_own" on public.%1$I for select to authenticated using (user_id = (select auth.uid()))', t);
    execute format('create policy "%1$s_insert_own" on public.%1$I for insert to authenticated with check (user_id = (select auth.uid()))', t);
    execute format('create policy "%1$s_update_own" on public.%1$I for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()))', t);
    execute format('create policy "%1$s_delete_own" on public.%1$I for delete to authenticated using (user_id = (select auth.uid()))', t);
    execute format('revoke all on public.%I from anon', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
  end loop;
end $$;

alter table public.profiles enable row level security;
alter table public.profiles force row level security;
create policy profiles_select_own on public.profiles for select to authenticated using (id = (select auth.uid()));
create policy profiles_update_own on public.profiles for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy profiles_insert_own on public.profiles for insert to authenticated with check (id = (select auth.uid()));
create policy profiles_delete_own on public.profiles for delete to authenticated using (id = (select auth.uid()));
revoke all on public.profiles from anon;
grant select, insert, update, delete on public.profiles to authenticated;

-- ---------- create a profile row automatically at sign-up ----------
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, nullif(left(coalesce(new.raw_user_meta_data->>'display_name',''), 60), ''))
  on conflict (id) do nothing;
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

revoke all on function public.handle_new_user() from public, anon, authenticated;

-- MockTest Platform schema
-- Run this in the SQL Editor of the SEPARATE MockTest Supabase project.
-- Do not run it in the Credwiser or Image Resizer projects.

create extension if not exists pgcrypto;

-- Public profile mirror for signed-in users
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text not null default '',
  email text not null default '',
  avatar_url text not null default '',
  created_at timestamptz not null default now()
);

-- One row per submitted test, powers the all-India leaderboard
create table if not exists public.scores (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete set null,
  user_name text not null default 'Guest',
  test_title text not null default '',
  score numeric not null default 0,
  total int not null default 0,
  correct int not null default 0,
  wrong int not null default 0,
  accuracy int not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists scores_score_idx on public.scores (score desc, created_at desc);
create index if not exists scores_user_idx on public.scores (user_id);

alter table public.profiles enable row level security;
alter table public.scores enable row level security;

-- Profiles: anyone can read display names for the leaderboard,
-- users can only write their own row.
drop policy if exists "profiles read" on public.profiles;
create policy "profiles read" on public.profiles
  for select using (true);

drop policy if exists "profiles insert own" on public.profiles;
create policy "profiles insert own" on public.profiles
  for insert with check (auth.uid() = id);

drop policy if exists "profiles update own" on public.profiles;
create policy "profiles update own" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

-- Scores: public read for leaderboard. Signed-in users insert as themselves;
-- guest inserts are allowed with user_id null so free guest scores can rank.
-- Nobody can update or delete scores from the client.
drop policy if exists "scores read" on public.scores;
create policy "scores read" on public.scores
  for select using (true);

drop policy if exists "scores insert" on public.scores;
create policy "scores insert" on public.scores
  for insert with check (user_id is null or auth.uid() = user_id);

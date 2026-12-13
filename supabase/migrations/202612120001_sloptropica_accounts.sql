-- Sloptropica account data. Apply this migration to the dedicated game project.
create table if not exists public.game_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique check (username ~ '^[a-z][a-z0-9_-]{2,15}$'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.game_saves (
  user_id uuid primary key references auth.users(id) on delete cascade,
  save jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.game_profiles enable row level security;
alter table public.game_saves enable row level security;
revoke all on public.game_profiles, public.game_saves from public, anon;

create policy "players read own profile" on public.game_profiles for select using (auth.uid() = user_id);
create policy "players create own profile" on public.game_profiles for insert with check (auth.uid() = user_id);
create policy "players update own profile" on public.game_profiles for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "players read own save" on public.game_saves for select using (auth.uid() = user_id);
create policy "players create own save" on public.game_saves for insert with check (auth.uid() = user_id);
create policy "players update own save" on public.game_saves for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

grant select, insert, update on public.game_profiles to authenticated;
grant select, insert, update on public.game_saves to authenticated;

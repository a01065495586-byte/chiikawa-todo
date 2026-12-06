-- 1. profiles (사용자 프로필)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  nickname text,
  avatar_url text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

-- 2. characters (캐릭터 마스터)
create table if not exists public.characters (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  status text not null default 'draft' check (status in ('draft', 'approved', 'archived')),
  version int not null default 1,
  created_at timestamptz not null default now()
);

alter table public.characters enable row level security;

create policy "Anyone can view approved characters"
  on public.characters for select
  using (status = 'approved');

-- 3. character_assets (AI 생성 에셋 및 저작권 이력)
create table if not exists public.character_assets (
  id uuid primary key default gen_random_uuid(),
  character_id uuid not null references public.characters (id) on delete cascade,
  asset_type text not null check (asset_type in ('default', 'happy', 'sad', 'thumbnail')),
  storage_path text not null,
  ai_tool_name text not null,
  prompt_log text not null,
  human_edit_note text,
  copyright_checked boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.character_assets enable row level security;

create policy "Anyone can view assets of approved characters"
  on public.character_assets for select
  using (
    exists (
      select 1 from public.characters c
      where c.id = character_assets.character_id
        and c.status = 'approved'
    )
  );

-- 4. Storage bucket for character assets
insert into storage.buckets (id, name, public)
values ('character-assets', 'character-assets', true)
on conflict (id) do nothing;

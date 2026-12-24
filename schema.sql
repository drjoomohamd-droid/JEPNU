-- JEPNU starter schema. Review against the existing Supabase project before running.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role text not null default 'student' check (role in ('student','owner')),
  created_at timestamptz not null default now()
);

create table if not exists public.course_files (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  storage_path text not null,
  mime_type text,
  size_bytes bigint,
  created_at timestamptz not null default now()
);

create table if not exists public.exams (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  content jsonb not null default '{}'::jsonb,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.shares (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  resource_type text not null check (resource_type in ('file','exam','explanation')),
  resource_id uuid not null,
  share_token text not null unique default encode(gen_random_bytes(18), 'hex'),
  can_view boolean not null default true,
  expires_at timestamptz,
  created_at timestamptz not null default now()
);

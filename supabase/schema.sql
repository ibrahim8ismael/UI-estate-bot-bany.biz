create extension if not exists pgcrypto;

create table if not exists public.access_users (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  full_name text,
  role text not null default 'agent',
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.properties (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  property_type text not null,
  listing_status text not null default 'Available',
  city text not null,
  address text,
  price numeric(12, 2) not null default 0,
  bedrooms integer not null default 0,
  bathrooms integer not null default 0,
  area_sqm numeric(10, 2) not null,
  description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_current_timestamp_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists access_users_set_updated_at on public.access_users;

create trigger access_users_set_updated_at
before update on public.access_users
for each row
execute function public.set_current_timestamp_updated_at();

drop trigger if exists properties_set_updated_at on public.properties;

create trigger properties_set_updated_at
before update on public.properties
for each row
execute function public.set_current_timestamp_updated_at();

alter table public.access_users enable row level security;
alter table public.properties enable row level security;

drop policy if exists "Users can view own access profile" on public.access_users;
create policy "Users can view own access profile"
on public.access_users
for select
using (auth.uid() = id);

drop policy if exists "Users can view own properties" on public.properties;
create policy "Users can view own properties"
on public.properties
for select
using (auth.uid() = user_id);

drop policy if exists "Users can insert own properties" on public.properties;
create policy "Users can insert own properties"
on public.properties
for insert
with check (auth.uid() = user_id);

drop policy if exists "Users can update own properties" on public.properties;
create policy "Users can update own properties"
on public.properties
for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users can delete own properties" on public.properties;
create policy "Users can delete own properties"
on public.properties
for delete
using (auth.uid() = user_id);

insert into public.access_users (id, email, full_name, role, is_active)
select
  id,
  email,
  raw_user_meta_data ->> 'full_name',
  'agent',
  true
from auth.users
where email is not null
on conflict (id) do update
set
  email = excluded.email,
  full_name = coalesce(excluded.full_name, public.access_users.full_name);

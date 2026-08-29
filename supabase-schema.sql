-- Jouzia Portfolio Content Studio
-- Run once in Supabase SQL Editor.

create table if not exists projects(
  id bigint generated always as identity primary key,
  created_at timestamptz default now(),
  title text not null,
  slug text unique,
  description text not null,
  category text,
  tags text[] default '{}',
  live_url text,
  github_url text,
  image_url text,
  is_featured boolean default false,
  published boolean default true,
  problem text,
  solution text,
  features text[] default '{}',
  learning text
);

create table if not exists certificates(
  id bigint generated always as identity primary key,
  created_at timestamptz default now(),
  title text not null,
  issuer text not null,
  date date,
  pdf_url text not null,
  category text default 'Professional',
  description text,
  image_url text,
  published boolean default true
);

alter table projects add column if not exists category text;
alter table certificates add column if not exists image_url text;

alter table projects enable row level security;
alter table certificates enable row level security;

drop policy if exists "public read published projects" on projects;
drop policy if exists "public read published certificates" on certificates;
drop policy if exists "authenticated manage projects" on projects;
drop policy if exists "authenticated manage certificates" on certificates;

create policy "public read published projects" on projects for select using(published=true);
create policy "public read published certificates" on certificates for select using(published=true);
create policy "authenticated manage projects" on projects for all to authenticated using(true) with check(true);
create policy "authenticated manage certificates" on certificates for all to authenticated using(true) with check(true);

-- Public image bucket used by the Content Studio.
insert into storage.buckets (id, name, public)
values ('portfolio-assets', 'portfolio-assets', true)
on conflict (id) do update set public = true;

drop policy if exists "public read portfolio assets" on storage.objects;
drop policy if exists "authenticated upload portfolio assets" on storage.objects;
drop policy if exists "authenticated update portfolio assets" on storage.objects;
drop policy if exists "authenticated delete portfolio assets" on storage.objects;

create policy "public read portfolio assets" on storage.objects for select using(bucket_id='portfolio-assets');
create policy "authenticated upload portfolio assets" on storage.objects for insert to authenticated with check(bucket_id='portfolio-assets');
create policy "authenticated update portfolio assets" on storage.objects for update to authenticated using(bucket_id='portfolio-assets') with check(bucket_id='portfolio-assets');
create policy "authenticated delete portfolio assets" on storage.objects for delete to authenticated using(bucket_id='portfolio-assets');

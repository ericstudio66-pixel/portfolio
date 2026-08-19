-- Portfolio Eric Towanou — schéma initial

create extension if not exists "pgcrypto";

-- profile (singleton)
create table if not exists profile (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  tagline text not null default 'Architecture, Urbanisme, Design.',
  bio text not null default '',
  contact_email text not null,
  phone text,
  location text,
  education text,
  skills_software text[] not null default '{}',
  skills_soft text[] not null default '{}',
  languages jsonb not null default '[]',
  cv_url text,
  updated_at timestamptz not null default now()
);

create table if not exists experiences (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  organization text not null,
  kind text not null default 'stage' check (kind in ('stage', 'professionnelle')),
  start_date text,
  end_date text,
  bullets text[] not null default '{}',
  "order" integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists workshops (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  location text not null,
  start_date text,
  end_date text,
  description text not null default '',
  "order" integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  location text not null default '',
  year_label text not null default '',
  category text not null default '',
  summary text not null default '',
  body text not null default '',
  "order" integer not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists project_images (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references projects (id) on delete cascade,
  url text not null,
  caption text,
  "order" integer not null default 0,
  created_at timestamptz not null default now()
);

-- RLS

alter table profile enable row level security;
alter table experiences enable row level security;
alter table workshops enable row level security;
alter table projects enable row level security;
alter table project_images enable row level security;

create policy "public read profile" on profile for select using (true);
create policy "public read experiences" on experiences for select using (true);
create policy "public read workshops" on workshops for select using (true);
create policy "public read published projects" on projects for select using (published = true);
create policy "authenticated read all projects" on projects for select to authenticated using (true);
create policy "public read images of published projects" on project_images for select using (
  exists (select 1 from projects p where p.id = project_images.project_id and p.published = true)
);
create policy "authenticated read all images" on project_images for select to authenticated using (true);

create policy "authenticated write profile" on profile for all to authenticated using (true) with check (true);
create policy "authenticated write experiences" on experiences for all to authenticated using (true) with check (true);
create policy "authenticated write workshops" on workshops for all to authenticated using (true) with check (true);
create policy "authenticated write projects" on projects for all to authenticated using (true) with check (true);
create policy "authenticated write project_images" on project_images for all to authenticated using (true) with check (true);

-- storage bucket for project images

insert into storage.buckets (id, name, public)
values ('project-images', 'project-images', true)
on conflict (id) do nothing;

create policy "public read project-images bucket" on storage.objects
  for select using (bucket_id = 'project-images');

create policy "authenticated write project-images bucket" on storage.objects
  for all to authenticated using (bucket_id = 'project-images') with check (bucket_id = 'project-images');

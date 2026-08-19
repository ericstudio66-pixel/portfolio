-- Logo, réseaux sociaux, actus, PDF dans les fichiers projet

alter table profile add column if not exists logo_url text;
alter table profile add column if not exists social_links jsonb not null default '[]';

alter table project_images add column if not exists file_type text not null default 'image' check (file_type in ('image', 'pdf'));

create table if not exists posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  excerpt text,
  cover_url text,
  link_url text,
  "order" integer not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

alter table posts enable row level security;

create policy "public read published posts" on posts for select using (published = true);
create policy "authenticated read all posts" on posts for select to authenticated using (true);
create policy "authenticated write posts" on posts for all to authenticated using (true) with check (true);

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
  skills_software jsonb not null default '[]',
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
-- Contenu initial — Eric Towanou

insert into profile (name, tagline, bio, contact_email, phone, location, education, skills_software, skills_soft, languages)
values (
  'Eric Towanou',
  'Étudiant en architecture, ENSAPLV',
  'Étudiant en architecture en 5e année à l''ENSAPLV, je développe une pratique à la croisée de l''analyse urbaine, du logement collectif et des workshops internationaux — de Montreuil à Aubervilliers, de la Bolivie au Cambodge.',
  'ericalfrinkmerveil.towanou@yahoo.fr',
  '+33 6 69 10 07 72',
  '78170 La Celle Saint-Cloud',
  'ENSAPLV — École Nationale Supérieure d''Architecture de Paris-La Villette, Paris (75019). Septembre 2020 – 2026.',
  '[{"name":"ArchiCAD","level":85},{"name":"SketchUp","level":80},{"name":"InDesign","level":75},{"name":"Photoshop","level":70}]'::jsonb,
  array['Travail d''équipe', 'Initiative', 'Résolution de problèmes'],
  '[{"name":"Français","level":100},{"name":"Anglais","level":75},{"name":"Espagnol","level":75}]'::jsonb
);

insert into experiences (title, organization, kind, start_date, end_date, bullets, "order")
values (
  'Stage',
  'Nelly Larour Paris Architecte',
  'stage',
  'Février 2023',
  'Février 2023',
  array[
    'Participation aux réunions de conception',
    'Développement de dessins d''architecture',
    'Modélisation complète d''une maison sur ArchiCAD',
    'Relevés de site précis',
    'Préparation de moodboards',
    'Visites de site'
  ],
  1
);

insert into workshops (title, location, start_date, end_date, description, "order")
values
  (
    'Workshop international',
    'Phnom Penh, Cambodge',
    'Janvier 2026',
    'Février 2026',
    'Collaboration avec Norton University (Cambodge). Relevé de site et dessin de l''existant dans le quartier de Daun Penh — travail devenu le Projet de Fin d''Études présenté dans les Projets.',
    1
  ),
  (
    'Workshop international',
    'Tiwanaku, Bolivie',
    'Avril 2025',
    'Avril 2025',
    'Revitalisation du site patrimonial de Tiwanaku : reconnexion de son environnement naturel et urbain, projet de logement en tissu agricole aymara.',
    2
  ),
  (
    'Workshop international',
    'France',
    'Octobre 2023',
    'Novembre 2023',
    'Collaboration avec l''École Spéciale d''Architecture et l''université Meiji (Japon) — conception de logement collectif en contexte urbain.',
    3
  );

insert into projects (slug, title, location, year_label, category, summary, body, "order", published)
values
  (
    'montreuil',
    'Projet urbain — Murs à Pêches',
    'Montreuil',
    '2025-2026',
    'Projet urbain',
    'Étude morphologique de Montreuil et projet urbain sur le site patrimonial des Murs à Pêches.',
    'Ce projet urbain s''inscrit dans une étude approfondie de la ville de Montreuil, abordée à travers son histoire, sa formation et ses dynamiques actuelles. L''objectif était de comprendre comment la ville s''est construite dans le temps, afin d''en révéler les logiques urbaines et les transformations.

À partir de cette analyse, nous avons été amenés à identifier une zone de projet pertinente. J''ai choisi de travailler sur le site des Murs à pêches, un territoire singulier, à la fois chargé d''histoire et aujourd''hui protégé. Ce choix s''est imposé comme une manière d''interroger la relation entre préservation du patrimoine, usages contemporains et potentiel d''évolution du site.

Ce projet a ainsi été l''occasion de développer une réflexion à la fois urbaine et sensible, en prenant en compte les spécificités du lieu, ses qualités existantes et les enjeux liés à sa transformation.

Travail collectif avec Brunet Marie, Jehanno Jeanne et Fortin Roman.',
    1,
    true
  ),
  (
    'aubervilliers',
    'The Circuit — logements collectifs',
    'Aubervilliers',
    '2025-2026',
    'Projet architectural',
    '147 logements sociaux collectifs sur un terrain triangulaire en pente, le long du canal Saint-Denis.',
    'Ce projet architectural, situé à Aubervilliers, consiste à imaginer un ensemble de logements capable de s''inscrire dans un site contraint, à la géométrie triangulaire et marqué par une légère pente.

L''enjeu principal était de tirer parti de ces contraintes pour structurer le projet. La forme du terrain a guidé l''implantation du bâti, tandis que la topographie a permis de travailler les niveaux et les accès, en créant des transitions progressives entre les espaces.

Le projet propose ainsi une organisation des logements qui s''adapte au site, en jouant sur les orientations, les volumes et les circulations. L''objectif était de concevoir un ensemble cohérent, à la fois fonctionnel et agréable à habiter, en lien direct avec les spécificités du lieu.

147 logements sociaux collectifs, encadrement Y. Nussaume et A. Saubot, avec Menaouel Rayan.',
    2,
    true
  ),
  (
    'bolivie',
    'Revitaliser Tiwanaku',
    'Tiwanaku, Bolivie',
    '2025',
    'Workshop international',
    'Workshop de revitalisation du site patrimonial de Tiwanaku et projet de logement en tissu agricole.',
    'Ce projet s''inscrit dans le cadre d''un workshop réalisé en Bolivie, sur le site de Tiwanaku, un territoire marqué par une forte dimension historique et culturelle.

Ce travail a été l''occasion d''aborder le projet architectural dans un contexte différent, en prenant en compte les spécificités locales, tant sur le plan géographique que social. L''approche s''est appuyée sur une observation attentive du site, de ses paysages et de ses usages, afin de proposer une intervention en lien avec son identité.

Ce workshop a permis de développer une réflexion sensible, à la croisée de l''architecture, du territoire et du patrimoine, tout en expérimentant une manière de concevoir ancrée dans le réel et nourrie par l''expérience du terrain.

Atelier "El Alto — Tiwanacu", enseignante Varinia Taboada.',
    3,
    true
  ),
  (
    'phnom-penh',
    'Daun Penh — nature et intérieur de l''îlot',
    'Phnom Penh, Cambodge',
    '2025-2026',
    'Workshop de fin d''études',
    'Étude morphogénétique du quartier de Daun Penh et projet sur la nature et l''intérieur de l''îlot en ville dense.',
    'Ce travail, intitulé « Daun Penh : nature et intérieur de l''îlot au cœur de la ville dense », est le résultat d''un workshop de deux semaines réalisé en février à Phnom Penh, au Cambodge.

L''étude porte sur un territoire d''environ 1 km² comprenant trois secteurs aux caractéristiques distinctes : le quartier chinois, marqué par une forte densité, des maisons à compartiments et une importante activité commerciale autour du marché Phsar Chas ; le secteur institutionnel organisé autour du Wat Phnom ; et l''ancienne caserne militaire transformée en quartier d''habitation, caractérisée par une densité plus faible et une organisation proche du village.

Daun Penh est un territoire composé de multiples couches historiques qui se sont superposées au fil du temps et ont accompagné la densification progressive de la ville. À travers l''étude de la morphogenèse urbaine, des usages et de l''évolution des tissus urbains, ce travail cherche à comprendre les transformations du district et les relations entre habitat, activités, végétation et espace public.

Travail réalisé en collaboration avec Norton University (Cambodge), dans le cadre d''un workshop en cours de 5e année.',
    4,
    true
  );

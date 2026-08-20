# Portfolio Eric Towanou — Documentation complète (référence exhaustive)

Un seul fichier, tout dedans : liens, stack, schéma SQL complet, chaque page, chaque composant,
chaque action serveur, chaque bug rencontré et sa correction, comment tout reconstruire de zéro.
Garder ce fichier à jour à chaque changement majeur — c'est la mémoire du projet indépendante de toute IA.

---

## 1. Liens et accès

| | |
|---|---|
| **Site public** | https://eric-towanou.vercel.app |
| **Alias secondaire (identique)** | https://site-ten-delta-99.vercel.app |
| **Dashboard admin** | https://eric-towanou.vercel.app/admin/login |
| **Code source** | https://github.com/ericstudio66-pixel/portfolio (branche `main`) |
| **Projet Vercel** | `eric-towanou`, équipe `ericstudio66-4084s-projects` |
| **Projet Supabase** | ref `eobnxlcpklwkmzxgkbsq` → URL `https://eobnxlcpklwkmzxgkbsq.supabase.co` |
| **Compte GitHub + Vercel** (technique, jamais affiché) | ericstudio66@gmail.com |
| **Mail de contact affiché sur le site** | ericalfrinkmerveil.towanou@yahoo.fr |
| **Compte admin du dashboard** | créé manuellement par Eric via `/admin/login` — email/mot de passe au choix, stockés uniquement dans Supabase Auth (personne d'autre ne les connaît, y compris l'IA qui a construit ce site) |

**Stack exacte** (voir `package.json`) :
- Next.js `16.3.1` — App Router, React Server Components, Server Actions, Turbopack
- React `19.2.8` / React DOM `19.2.8`
- TypeScript `^5` (strict)
- Tailwind CSS `^4` (nouveau moteur CSS-first, `@theme inline` dans `globals.css`, pas de `tailwind.config.js`)
- `@supabase/supabase-js ^2.112.3` + `@supabase/ssr ^0.12.4`
- `framer-motion ^13.1.0`
- Déployé sur Vercel (fonctions serverless Node.js)

⚠️ **Next.js 16 a des différences importantes par rapport aux versions plus anciennes connues des IA/développeurs** :
- `middleware.ts` est déprécié → remplacé par `proxy.ts` (export nommé `proxy`, pas `middleware`)
- `params` et `searchParams` dans les pages sont des `Promise` (`await props.params`)
- Type helper global `PageProps<'/route/[param]'>` généré automatiquement (pas besoin de l'importer)
- Avant de coder quoi que ce soit avec une IA sur ce projet, lui dire de lire `node_modules/next/dist/docs/` — un fichier `AGENTS.md` à la racine de `site/` le rappelle automatiquement aux IA compatibles.

---

## 2. Reconstruire le projet de zéro (checklist complète)

### 2.1 Cloner et installer

```bash
git clone https://github.com/ericstudio66-pixel/portfolio.git
cd portfolio
npm install
```

### 2.2 Variables d'environnement

Créer `.env.local` à la racine (jamais commité, dans `.gitignore` via le pattern `.env*`) :

```
NEXT_PUBLIC_SUPABASE_URL=https://eobnxlcpklwkmzxgkbsq.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<clé anon / sb_publishable_... — Supabase Dashboard > Project Settings > API>
```

Si nouveau projet Supabase : remplacer l'URL par la nouvelle, et suivre §2.3 avant de démarrer.

### 2.3 Base de données (si nouveau projet Supabase)

Dans **Supabase Dashboard > SQL Editor > New query**, coller et exécuter **dans l'ordre** :
1. `supabase/migrations/0001_init.sql` (schéma + RLS + bucket)
2. `supabase/migrations/0002_seed.sql` (contenu initial — optionnel si on reconstruit avec un autre contenu)
3. `supabase/migrations/0003_logo_social_posts.sql` (logo, réseaux sociaux, actus, PDF)

Le contenu complet de ces 3 fichiers est reproduit intégralement en **§6** ci-dessous — donc même si les fichiers venaient à disparaître, ce document seul suffit à reconstruire le schéma.

### 2.4 Compte admin

**Supabase Dashboard > Authentication > Users > Add user** :
- Email + mot de passe au choix
- Cocher **"Auto Confirm User"** (sinon Supabase envoie un mail de confirmation dont le lien ne pointe nulle part d'utile sur ce site — bug déjà rencontré, voir §8.6)

Alternative : **Authentication > Sign In / Providers > Email > désactiver "Confirm email"** avant de créer le compte, puis le compte est utilisable immédiatement.

⚠️ Une IA ne doit **jamais** créer ce compte à la place de l'utilisateur (ni choisir le mot de passe, ni le saisir dans un formulaire) — c'est une règle de sécurité stricte suivie pendant tout le développement.

### 2.5 Lancer en local

```bash
npm run dev        # démarre sur http://localhost:3000
npm run build       # build de production — à lancer avant tout déploiement pour vérifier
npm run lint         # ESLint
```

### 2.6 Déployer

```bash
vercel login                  # une fois, avec ericstudio66@gmail.com
vercel link --yes --scope ericstudio66-4084s-projects   # relie au projet existant
vercel env add NEXT_PUBLIC_SUPABASE_URL production
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY production
vercel --prod --yes
```

Pour un nouveau projet Vercel (pas une simple mise à jour) : `vercel link` proposera de créer un nouveau projet si aucun nom ne correspond. Domaine court `<nom>.vercel.app` : `vercel domains add <nom>.vercel.app <nom-projet>` (fonctionne seulement si le nom n'est pas déjà pris par un autre compte Vercel).

---

## 3. Arborescence complète des fichiers

```
site/
├── .env.local                          NON commité — clés Supabase (voir §2.2)
├── .env.example                        modèle des variables attendues
├── next.config.ts                      domaines d'images autorisés (Supabase Storage) + limite upload Server Actions (4 Mo)
├── package.json                        dépendances + scripts (dev/build/start/lint)
├── PROJECT_DOCUMENTATION.md            CE FICHIER
├── AGENTS.md                           avertissement pour IA sur les nouveautés Next.js 16 (auto-régénéré par `next dev`)
├── supabase/
│   └── migrations/
│       ├── 0001_init.sql               schéma initial : profile, experiences, workshops, projects, project_images + RLS + bucket storage
│       ├── 0002_seed.sql               contenu initial (profil Eric, 1 expérience, 3 workshops, 4 projets)
│       ├── 0003_logo_social_posts.sql  ajoute logo_url + social_links à profile, file_type à project_images, crée la table posts
│       └── RUN_ME_ONCE.sql             fusion historique de 0001+0002 (gardé pour référence, ne pas relancer)
└── src/
    ├── proxy.ts                        protège /admin/* (session Supabase) — remplace middleware.ts
    ├── app/
    │   ├── layout.tsx                  layout racine : polices Google (Poppins/Inter via next/font), <html>/<body>
    │   ├── globals.css                 tokens de couleur (--navy, --cream, --yellow...), styles de base (@layer base)
    │   ├── favicon.ico
    │   │
    │   ├── (site)/                     ── GROUPE DE ROUTES PUBLIQUES (URL sans "(site)") ──
    │   │   ├── layout.tsx              fetch getProfile() → passe logo_url/social_links à <Header>/<Footer>
    │   │   ├── page.tsx                / — accueil
    │   │   ├── parcours/page.tsx       /parcours
    │   │   ├── projets/page.tsx        /projets
    │   │   ├── projets/[slug]/page.tsx /projets/[slug] — fiche projet
    │   │   └── contact/page.tsx        /contact
    │   │
    │   └── admin/                      ── DASHBOARD ──
    │       ├── login/page.tsx          /admin/login — formulaire connexion (HORS groupe protégé, sinon boucle de redirection)
    │       └── (dashboard)/            ── GROUPE PROTÉGÉ par proxy.ts (URL sans "(dashboard)") ──
    │           ├── layout.tsx          nav latérale (Vue d'ensemble/Profil/Projets/Expériences/Workshops/Actus) + bouton déconnexion
    │           ├── actions.ts          TOUTES les Server Actions (§7) — mutations DB + uploads Storage
    │           ├── page.tsx            /admin — vue d'ensemble (compteurs)
    │           ├── profile/
    │           │   ├── page.tsx        /admin/profile
    │           │   ├── ProfileForm.tsx formulaire texte (nom, bio, contact, formation, compétences, langues, réseaux sociaux, CV)
    │           │   └── LogoUploader.tsx formulaire séparé (upload fichier) pour changer le logo
    │           ├── projects/
    │           │   ├── page.tsx        /admin/projects — liste + bouton "Nouveau projet"
    │           │   ├── new/page.tsx    /admin/projects/new
    │           │   ├── ProjectForm.tsx formulaire texte (titre, slug, lieu, année, catégorie, résumé, corps, ordre, publié)
    │           │   ├── DeleteButton.tsx
    │           │   └── [id]/
    │           │       ├── page.tsx        /admin/projects/[id] — édition + liste images/PDF
    │           │       └── ImageManager.tsx upload + suppression d'images/PDF pour CE projet
    │           ├── experiences/        page.tsx (liste+form) + ExperienceForm.tsx + DeleteButton.tsx + [id]/page.tsx (édition)
    │           ├── workshops/          page.tsx (liste+form) + WorkshopForm.tsx + DeleteButton.tsx + [id]/page.tsx (édition)
    │           └── posts/              page.tsx (liste+form) + PostForm.tsx + DeleteButton.tsx + [id]/page.tsx (édition)
    │
    ├── components/                     composants UI partagés (détail §5)
    │   ├── Header.tsx, Footer.tsx, Logo.tsx
    │   ├── Hero.tsx, Reveal.tsx, Gallery.tsx, SkillGauge.tsx
    │   ├── ProjectCard.tsx, PostCard.tsx, DiscoverList.tsx, SocialLinks.tsx
    │   ├── PageHeader.tsx, SectionSidebar.tsx, Button.tsx, Chip.tsx
    │
    └── lib/supabase/
        ├── client.ts                   createClient() navigateur (createBrowserClient)
        ├── server.ts                   createClient() serveur, lit/écrit les cookies de session (createServerClient)
        ├── queries.ts                  TOUTES les lectures publiques : getProfile, getExperiences, getWorkshops, getProjects, getProjectBySlug, getPosts
        ├── auth-actions.ts             signIn(formData), signOut()
        └── types.ts                    types TS : Profile, Experience, Workshop, Project, ProjectImage, Post
```

---

## 4. Design system — charte graphique

Définie dans `src/app/globals.css` (Tailwind v4, syntaxe `@theme inline`) :

```css
--navy: #0d2846;        /* texte principal, fonds sombres (header overlay, hero) */
--navy-2: #12335a;      /* texte secondaire */
--cream: #f2efe9;       /* fond de page ("papier") */
--cream-2: #e9e4da;     /* fond de section alterné, pistes des jauges */
--white: #ffffff;
--yellow: #f2c94c;      /* accent — hover, jauges, soulignement actif */
--yellow-dark: #b98f00; /* accent texte (catégories, eyebrows) */
--text-muted: #5b7089;
--line: rgba(13, 40, 70, 0.2);
```

Polices : **Poppins** (700-800, titres/nav/labels, souvent capitales espacées) via `--font-heading`, **Inter** (400-600, texte courant) via `--font-body`. Chargées via `next/font/google` dans `src/app/layout.tsx`.

Règle héritée du kit de design d'origine (agence Wilmotte, adapté) : boutons/chips toujours en pill (`rounded-full`), images presque droites (`rounded-[2px]`), le jaune réservé aux micro-interactions (jamais en aplat large), Poppins uniquement pour ce qui structure.

---

## 5. Composants — détail

| Composant | Rôle | Notes techniques |
|---|---|---|
| `Header.tsx` | Logo + tagline + bouton 3 barres → overlay plein écran (liens géants, Échap pour fermer) | `"use client"`, Framer Motion `AnimatePresence`, bloque le scroll du body quand ouvert |
| `Logo.tsx` | Monogramme "ET" en SVG (stroke) par défaut, ou `<Image>` si `src` fourni | Reçoit `logo_url` du profil via layout serveur → Header → ici |
| `Footer.tsx` | Nom + réseaux sociaux + copyright | Reçoit `social_links` du profil |
| `SocialLinks.tsx` | Liste de liens `platform → url`, cible `_blank` | Utilisé par Footer |
| `Hero.tsx` | Bloc d'intro accueil, parallax léger lié au scroll | `useScroll` + `useTransform` de Framer Motion sur un `ref` |
| `Reveal.tsx` | `Reveal`, `RevealGroup`, `RevealItem` — fondu + décalage vertical à l'entrée dans le viewport | Framer Motion `whileInView` — **fonctionne bien pour du fade simple**, contrairement à SkillGauge (voir §8.4) |
| `SkillGauge.tsx` | Barre de progression (logiciel/langue), remplissage animé au **montage** (pas au scroll) | CSS transition pure + `useEffect`/`useState`, volontairement sans rAF/IntersectionObserver — voir §8.4 |
| `Gallery.tsx` | Galerie unifiée images + PDF, grille de vignettes cliquables → visionneuse plein écran (lightbox) avec flèches clavier | `"use client"`, gère `activeIndex`, rend `<img>` ou `<iframe>` selon `file_type` |
| `ProjectCard.tsx` | Carte projet (liste + accueil) | Filtre les PDF pour choisir l'image de couverture |
| `PostCard.tsx` | Carte actu, cliquable si `link_url` renseigné | — |
| `DiscoverList.tsx` | Liste "Découvrir aussi" (grands liens avec flèche ronde) | — |
| `PageHeader.tsx` | Bandeau de titre navy (eyebrow + h1 + intro) | Utilisé sur Parcours/Projets/Contact |
| `SectionSidebar.tsx` | Nav latérale sticky (ancre + soulignement jaune actif) | Utilisée sur Parcours |
| `Button.tsx` | `Button` (bouton) + `ButtonLink` (lien stylé pareil) | Variants `outline` (défaut) / `solid` |
| `Chip.tsx` | Filtre pill, état actif rempli | Défini mais pas utilisé activement pour l'instant (prévu pour un futur filtre de projets) |

---

## 6. Backend Supabase — schéma SQL complet

### 6.1 Tables et RLS (`0001_init.sql`)

```sql
create extension if not exists "pgcrypto";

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

insert into storage.buckets (id, name, public)
values ('project-images', 'project-images', true)
on conflict (id) do nothing;

create policy "public read project-images bucket" on storage.objects
  for select using (bucket_id = 'project-images');

create policy "authenticated write project-images bucket" on storage.objects
  for all to authenticated using (bucket_id = 'project-images') with check (bucket_id = 'project-images');
```

### 6.2 Ajouts logo/réseaux sociaux/actus/PDF (`0003_logo_social_posts.sql`)

```sql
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
```

### 6.3 Schéma final — résumé par table

| Table | Colonnes | RLS lecture publique | RLS écriture |
|---|---|---|---|
| `profile` (1 seule ligne en usage) | id, name, tagline, bio, contact_email, phone, location, education, skills_software (jsonb `[{name,level}]`), skills_soft (text[]), languages (jsonb `[{name,level}]`), cv_url, logo_url, social_links (jsonb `[{platform,url}]`), updated_at | toujours | authentifié uniquement |
| `experiences` | id, title, organization, kind (`stage`\|`professionnelle`), start_date, end_date, bullets (text[]), order, created_at | toujours | authentifié uniquement |
| `workshops` | id, title, location, start_date, end_date, description, order, created_at | toujours | authentifié uniquement |
| `projects` | id, slug (unique), title, location, year_label, category, summary, body, order, published, created_at | si `published = true` | authentifié uniquement |
| `project_images` | id, project_id (fk → projects, cascade delete), url, caption, order, file_type (`image`\|`pdf`), created_at | si le projet parent est publié | authentifié uniquement |
| `posts` | id, title, excerpt, cover_url, link_url, order, published, created_at | si `published = true` | authentifié uniquement |

### 6.4 Storage

Un seul bucket : **`project-images`** (public en lecture, écriture réservée aux utilisateurs authentifiés). Utilisé pour TOUT :
- Images/PDF de projets → chemin `<project_id>/<uuid>.<ext>`
- Logo du site → chemin `site/logo-<uuid>.<ext>`
- Couvertures d'actus → chemin `posts/<uuid>.<ext>`

Noms de fichiers **toujours générés côté serveur en `crypto.randomUUID()`**, jamais le nom d'origine (bug corrigé — voir §8.3).

---

## 7. Server Actions — détail complet (`src/app/admin/(dashboard)/actions.ts`)

Toutes protégées par `requireUser()` (redirige vers `/admin/login` si pas de session). Utilisent le client Supabase **serveur** (`createClient()` de `lib/supabase/server.ts`), donc la session de l'utilisateur connecté — jamais de clé `service_role`.

| Fonction | Paramètres | Fait |
|---|---|---|
| `updateProfile(prevState, formData)` | champs texte du profil + `social_links`, `skills_software`, `languages` (parsés depuis des textarea multi-lignes) | upsert dans `profile` |
| `uploadLogo(prevState, formData)` | `file` | upload vers `project-images/site/`, met à jour `profile.logo_url` |
| `upsertExperience(prevState, formData)` | `id?`, title, organization, kind, dates, bullets, order | insert ou update `experiences`, puis `redirect("/admin/experiences")` |
| `deleteExperience(id)` | `id` | delete dans `experiences` |
| `upsertWorkshop(prevState, formData)` | `id?`, title, location, dates, description, order | insert ou update `workshops` |
| `deleteWorkshop(id)` | `id` | delete dans `workshops` |
| `upsertProject(prevState, formData)` | `id?`, slug, title, location, year_label, category, summary, body, order, published | insert ou update `projects`, redirige vers `/admin/projects/[id]` |
| `deleteProject(id)` | `id` | delete dans `projects` (cascade sur `project_images`) |
| `addProjectImage(prevState, formData)` | `project_id`, `file` (image OU pdf), `caption?`, `order?` | upload Storage, détecte `file.type === "application/pdf"`, insert dans `project_images` avec `file_type` correct |
| `deleteProjectImage(id, projectId)` | `id`, `projectId` | delete dans `project_images` |
| `upsertPost(prevState, formData)` | `id?`, title, excerpt, link_url, order, published, `file?` (couverture), `existing_cover_url` (hidden field pour ne pas perdre l'image si pas de nouveau fichier) | upload Storage si nouveau fichier, insert ou update `posts` |
| `deletePost(id)` | `id` | delete dans `posts` |

Fonctions utilitaires internes : `parseList` (textarea → string[] ligne par ligne), `parseLanguages`/`parseSocialLinks` (ligne `"Nom, valeur"` → objet), `sanitizedExtension` (extension de fichier nettoyée pour le nom Storage).

**Auth** (`src/lib/supabase/auth-actions.ts`) :
- `signIn(prevState, formData)` — `email`/`password` → `signInWithPassword`, redirige vers `/admin`
- `signOut()` — `auth.signOut()`, redirige vers `/admin/login`

---

## 8. Historique des bugs rencontrés et corrections (détaillé)

### 8.1 `<h1>` blanc invisible sur fond navy
**Symptôme** : titre de `PageHeader` invisible sur les pages Projets/Parcours/Contact.
**Cause** : règle CSS `h1,h2,h3,h4{color:var(--navy)}` écrite en dehors de tout `@layer` dans `globals.css`. En Tailwind v4, le CSS non catégorisé (hors layer) l'emporte sur les utilitaires Tailwind (qui sont dans des layers), donc `text-white` perdait face à cette règle globale.
**Fix** : tout passer dans `@layer base { ... }`.

### 8.2 Upload d'image → erreur 500 brute
**Symptôme** : ajouter une image sur un projet plantait avec une erreur serveur générique.
**Cause** : Next.js limite par défaut le corps d'une requête Server Action à **1 Mo**.
**Fix** : `next.config.ts` → `experimental.serverActions.bodySizeLimit: "4mb"` (4 Mo = plafond réel imposé par les fonctions serverless Vercel, donc pas la peine de monter plus haut). Ajout aussi d'une vérification côté client (`ImageManager.tsx`) qui affiche un message clair avant l'envoi si le fichier dépasse 4 Mo.

### 8.3 Upload → "Invalid key"
**Symptôme** : erreur `Invalid key: <uuid>/Capture d'écran ... à 12.54.23 AM.png`.
**Cause** : Supabase Storage rejette les espaces, accents et caractères spéciaux dans les clés d'objets (chemins de fichiers).
**Fix** : dans `addProjectImage`/`uploadLogo`/`upsertPost`, le nom de fichier stocké est **toujours** `crypto.randomUUID() + extension`, jamais `file.name` original.

### 8.4 Jauges de compétences invisibles sur mobile (jaune absent)
**Symptôme** : les barres de progression s'affichaient correctement (jaune, largeur animée) sur ordinateur, mais restaient à 0 % de largeur sur téléphone.
**Cause identifiée par élimination** : trois versions successives testées —
1. Framer Motion `whileInView` animant `width` — bloqué.
2. Framer Motion `whileInView` animant `scaleX` (transform, en théorie plus fiable) — toujours bloqué.
3. `IntersectionObserver` natif + `setState` — toujours bloqué.
4. `useEffect` + `requestAnimationFrame` + `setState` — toujours bloqué.

Le point commun des 4 échecs : ils dépendent tous d'une API navigateur asynchrone (`requestAnimationFrame`, callback d'`IntersectionObserver`) — **mise en pause par les navigateurs mobiles quand l'onglet n'est pas activement au premier plan**, une optimisation batterie plus agressive sur mobile que sur desktop.
**Fix définitif** : `useEffect(() => setVisible(true), [])` — un `setState` **synchrone et direct** dans `useEffect`, sans passer par `requestAnimationFrame` ni `IntersectionObserver`. Les effets React s'exécutent toujours après le commit, indépendamment du throttling navigateur. Conséquence assumée : la jauge se remplit dès le montage du composant (pas seulement au scroll) — perte du petit effet "reveal au scroll" pour cet élément précis, gain de fiabilité totale.

### 8.5 `middleware.ts` ne fonctionne pas
**Cause** : Next.js 16 a renommé la convention en `proxy.ts` (export nommé `proxy`, pas `middleware`), avec un codemod officiel (`npx @next/codemod@canary middleware-to-proxy .`) si jamais un ancien `middleware.ts` traîne quelque part.
**Fix** : `src/proxy.ts`, `export async function proxy(request: NextRequest)`, `export const config = { matcher: ["/admin/:path*"] }`.

### 8.6 Confirmation d'email cassée pour le compte admin
**Symptôme** : lien de confirmation reçu par email après inscription via `/admin/setup` (page maintenant supprimée), mais le lien ne menait nulle part d'utilisable.
**Cause** : Supabase envoie un lien de confirmation basé sur l'URL du site (Site URL configurée dans le projet Supabase), mais l'app n'a pas de route `/auth/confirm` pour traiter ce lien.
**Fix appliqué** : désactivation de "Confirm email" dans Supabase Auth (Authentication > Providers > Email), suppression de la page d'auto-inscription `/admin/setup` une fois le compte créé (pour qu'on ne puisse plus en créer un autre sans repasser par le Dashboard Supabase directement).

### 8.7 Vercel ne peut pas lier automatiquement le repo GitHub
**Symptôme** : `vercel link` échoue à connecter `ericstudio66-pixel/portfolio` avec `Error: Failed to link... You need to add a Login Connection to your GitHub account first.`
**Cause** : le compte Vercel (ericstudio66@gmail.com) n'a pas GitHub comme méthode de connexion liée (nécessite une action dans l'interface Vercel, impossible en CLI).
**Contournement utilisé** : déploiement direct via `vercel --prod` (upload du code depuis la machine), qui fonctionne très bien mais ne déclenche pas de déploiement automatique à chaque `git push`. Pour activer l'auto-déploiement plus tard : lier GitHub dans les paramètres du compte Vercel, puis reconnecter le repo au projet.

### 8.8 URL du MCP Supabase corrompue
**Symptôme** : le serveur MCP Supabase (outil utilisé par Claude Code pour administrer la base) restait bloqué en "Pending approval" avec une URL affichant `...branchingclaude` au lieu de `...branching`.
**Cause** : deux commandes collées à la suite se sont fusionnées sans saut de ligne lors de la configuration initiale.
**Fix** : `claude mcp remove supabase -s project` puis `claude mcp add ...` avec l'URL propre. Le MCP est ensuite resté bloqué sur l'étape d'authentification OAuth (nécessite un terminal interactif local, incompatible avec l'environnement où tournait l'IA) — **toutes les opérations de base de données ont finalement été faites via copier-coller manuel dans le SQL Editor de Supabase**, une méthode 100 % fiable qui ne dépend d'aucune connexion d'outil.

---

## 9. Limites connues

- **Upload plafonné à 4 Mo par fichier** — contrainte des fonctions serverless Vercel (pas contournable facilement sans changer d'architecture d'hébergement). Compresser les images/PDF lourds avant upload.
- **Un seul compte admin prévu** — pas de gestion de rôles/permissions multiples.
- **Pas de page publique listant toutes les "Actus"** — elles n'apparaissent que sur la page d'accueil.
- **Domaine `eric-towanou.vercel.app`** — sous-domaine Vercel gratuit, pas un vrai nom de domaine. Pour `erictowanou.com` ou équivalent : l'acheter chez un registrar, puis `vercel domains add` ou via le Dashboard Vercel (section Domains du projet).
- **`Chip.tsx`** est codé mais pas encore branché à un vrai filtre de projets par catégorie — prêt à l'emploi si besoin.

---

## 10. Opérations courantes — comment faire

- **Changer une couleur de la charte** → `src/app/globals.css`, variables `:root` (`--navy`, `--yellow`, etc.). Se propage partout automatiquement.
- **Ajouter un champ à une table existante** → écrire une nouvelle migration SQL (`alter table ... add column if not exists ...`), l'exécuter dans le SQL Editor Supabase, mettre à jour le type correspondant dans `src/lib/supabase/types.ts`, et le formulaire admin concerné.
- **Ajouter une nouvelle section de contenu** (comme "Actus") → créer la table SQL + policies RLS, ajouter le type dans `types.ts`, une fonction `getXxx()` dans `queries.ts`, une action `upsertXxx`/`deleteXxx` dans `actions.ts`, un dossier `/admin/xxx/` avec `page.tsx` + `XxxForm.tsx`, et l'ajouter à la nav dans `admin/(dashboard)/layout.tsx`.
- **Voir les logs d'erreur en production** → `vercel logs <url-du-déploiement>` (ou `vercel logs eric-towanou.vercel.app`).
- **Revenir à un déploiement précédent** → `vercel rollback` ou re-déployer un commit antérieur avec `vercel --prod` après `git checkout`.

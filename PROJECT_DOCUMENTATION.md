# Portfolio Eric Towanou — Documentation complète

Document de référence unique : stack, structure, base de données, dashboard, déploiement.
À garder pour recloner / faire évoluer le projet plus tard, avec ou sans IA.

---

## 1. Vue d'ensemble

| | |
|---|---|
| **Site public** | https://eric-towanou.vercel.app |
| **Alias secondaire** | https://site-ten-delta-99.vercel.app (identique, ne rien casser en le supprimant sans vérifier) |
| **Dashboard admin** | https://eric-towanou.vercel.app/admin/login |
| **Code source** | https://github.com/ericstudio66-pixel/portfolio (branche `main`) |
| **Hébergement** | Vercel — projet `eric-towanou`, équipe `ericstudio66-4084s-projects` |
| **Base de données** | Supabase — projet `eobnxlcpklwkmzxgkbsq` |
| **Compte GitHub/Vercel** | ericstudio66@gmail.com (usage technique — ne jamais afficher publiquement) |
| **Mail de contact affiché sur le site** | ericalfrinkmerveil.towanou@yahoo.fr |

**Stack** : Next.js 16 (App Router, React 19, Server Components + Server Actions), TypeScript strict, Tailwind CSS v4, Supabase (Postgres + Auth + Storage), Framer Motion (animations), déployé sur Vercel.

---

## 2. Comment recloner ce projet de zéro

```bash
git clone https://github.com/ericstudio66-pixel/portfolio.git
cd portfolio
npm install
```

Créer un fichier `.env.local` à la racine :

```
NEXT_PUBLIC_SUPABASE_URL=https://eobnxlcpklwkmzxgkbsq.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<clé "anon public" ou "sb_publishable_..." — Supabase Dashboard > Project Settings > API>
```

Lancer en local :

```bash
npm run dev
```

Build de production (vérification avant déploiement) :

```bash
npm run build
```

Déploiement (une fois `vercel login` fait avec le compte ericstudio66@gmail.com) :

```bash
vercel --prod
```

**Si c'est un tout nouveau projet Supabase** (pas une simple recopie), exécuter dans l'ordre, dans le **SQL Editor** de Supabase, le contenu des fichiers de `supabase/migrations/` :
1. `0001_init.sql` — tables + RLS + bucket de stockage
2. `0002_seed.sql` — contenu initial (profil, expérience, workshops, 4 projets)
3. `0003_logo_social_posts.sql` — logo, réseaux sociaux, table `posts`, PDF sur les projets

(`RUN_ME_ONCE.sql` = fusion de 0001+0002, gardé seulement pour référence historique.)

Puis créer le compte admin manuellement dans **Supabase Dashboard > Authentication > Users > Add user** (email + mot de passe), avec **"Auto Confirm User"** coché pour éviter le problème de confirmation par email rencontré la première fois. Ne jamais faire créer ce compte par une IA (règle de sécurité : elle ne doit pas saisir de mot de passe).

---

## 3. Structure des dossiers

```
site/
├── src/
│   ├── app/
│   │   ├── layout.tsx              racine : polices (Poppins/Inter), html/body
│   │   ├── globals.css             tokens de couleur, styles de base
│   │   ├── (site)/                 groupe de routes PUBLIQUES (avec Header+Footer)
│   │   │   ├── layout.tsx          récupère le profil, passe logo/réseaux sociaux à Header/Footer
│   │   │   ├── page.tsx            accueil
│   │   │   ├── parcours/page.tsx   formation, expériences, workshops, jauges de compétences
│   │   │   ├── projets/page.tsx    liste des projets
│   │   │   ├── projets/[slug]/page.tsx   fiche projet + galerie images/PDF
│   │   │   └── contact/page.tsx
│   │   └── admin/                  dashboard — PAS de Header/Footer public
│   │       ├── login/page.tsx      formulaire de connexion (hors groupe protégé)
│   │       └── (dashboard)/        groupe protégé par proxy.ts
│   │           ├── layout.tsx      nav latérale + déconnexion
│   │           ├── actions.ts      TOUTES les Server Actions (mutations DB + uploads)
│   │           ├── page.tsx        vue d'ensemble
│   │           ├── profile/        formulaire profil + upload logo
│   │           ├── projects/       CRUD projets + upload images/PDF par projet
│   │           ├── experiences/    CRUD expériences
│   │           ├── workshops/      CRUD workshops
│   │           └── posts/          CRUD "Actus"
│   ├── components/                 composants UI réutilisables (voir §5)
│   ├── lib/supabase/
│   │   ├── client.ts                client Supabase navigateur
│   │   ├── server.ts                client Supabase serveur (cookies de session)
│   │   ├── queries.ts               toutes les lectures publiques (getProfile, getProjects, ...)
│   │   ├── auth-actions.ts          signIn / signOut
│   │   └── types.ts                 types TypeScript du schéma DB
│   └── proxy.ts                     protège /admin/* (remplace middleware.ts en Next 16)
├── supabase/migrations/             fichiers SQL à coller dans Supabase (voir §2 et §6)
├── next.config.ts                   domaines d'images autorisés + limite d'upload (4 Mo)
└── .env.local                       NON committé (voir §7)
```

---

## 4. Frontend public

**4 gabarits de page** (repris du kit de design d'origine) :
- **Accueil** — hero (bio + parallax léger au scroll) → projets récents → compétences (jauges) → actualités → "Découvrir aussi"
- **Page liste** (Projets) — grille de cartes
- **Page détail** (fiche projet) — image de couverture pleine largeur, métadonnées, texte, galerie unifiée images/PDF
- **Page expertise** (Parcours) — sidebar de navigation + sections (formation/expérience/workshops/compétences)

**Charte graphique** (`src/app/globals.css`, tokens Tailwind) :
`--navy #0d2846` · `--navy-2 #12335a` · `--cream #f2efe9` · `--cream-2 #e9e4da` · `--yellow #f2c94c` · `--yellow-dark #b98f00`. Polices : Poppins (titres/nav) + Inter (texte courant).

**Composants clés** (`src/components/`) :
- `Header.tsx` — logo + menu plein écran (3 barres → overlay, Framer Motion), Échap pour fermer
- `Logo.tsx` — logo personnalisé (uploadé) ou monogramme "ET" par défaut
- `Hero.tsx` — bloc d'intro avec parallax de scroll
- `Reveal.tsx` — animations d'apparition au scroll (`Reveal`, `RevealGroup`, `RevealItem`)
- `SkillGauge.tsx` — jauge de compétence (remplissage animé au montage, **pas** au scroll — voir §8 bug connu)
- `Gallery.tsx` — galerie unifiée images + PDF avec visionneuse plein écran (lightbox)
- `ProjectCard.tsx`, `PostCard.tsx`, `SocialLinks.tsx`, `DiscoverList.tsx`, `PageHeader.tsx`, `SectionSidebar.tsx`, `Button.tsx`, `Chip.tsx`, `Footer.tsx`

---

## 5. Dashboard admin

Toutes les pages sous `/admin` (sauf `/admin/login`) sont protégées par `src/proxy.ts` : sans session Supabase valide → redirection automatique vers `/admin/login`.

| Section | URL | Actions possibles |
|---|---|---|
| Vue d'ensemble | `/admin` | compteurs par section |
| Profil | `/admin/profile` | nom, bio, contact, formation, logo (upload), réseaux sociaux, compétences logiciels/langues (avec niveau %), CV |
| Projets | `/admin/projects` | créer/modifier/supprimer, publier/dépublier, upload images **et PDF** par projet (4 Mo max/fichier) |
| Expériences | `/admin/experiences` | CRUD |
| Workshops | `/admin/workshops` | CRUD |
| Actus | `/admin/posts` | CRUD, image de couverture, lien externe optionnel |

**Authentification** : Supabase Auth, email + mot de passe, un seul compte admin. Pas de page d'inscription (`/admin/setup` a été volontairement supprimée après création du premier compte — voir §2 pour en recréer un).

**Toutes les mutations** passent par des Server Actions dans `src/app/admin/(dashboard)/actions.ts`, exécutées avec la session de l'utilisateur connecté (jamais de clé `service_role` côté app — la sécurité repose sur les policies RLS de Supabase).

---

## 6. Backend — schéma Supabase

### Tables

- **`profile`** (une seule ligne) — name, tagline, bio, contact_email, phone, location, education, skills_software (jsonb `{name, level}[]`), skills_soft (text[]), languages (jsonb `{name, level}[]`), cv_url, logo_url, social_links (jsonb `{platform, url}[]`)
- **`experiences`** — title, organization, kind, start_date, end_date, bullets (text[]), order
- **`workshops`** — title, location, start_date, end_date, description, order
- **`projects`** — slug, title, location, year_label, category, summary, body, order, published
- **`project_images`** — project_id (fk), url, caption, order, file_type (`image` | `pdf`)
- **`posts`** ("Actus") — title, excerpt, cover_url, link_url, order, published

### RLS (Row Level Security)

- Lecture publique : `profile`, `experiences`, `workshops` (pas de statut publié) ; `projects`/`project_images`/`posts` où `published = true`
- Lecture complète (y compris brouillons) : uniquement utilisateurs authentifiés (le dashboard)
- Écriture (insert/update/delete) : uniquement utilisateurs authentifiés

### Storage

- Bucket `project-images` (public en lecture, écriture réservée aux utilisateurs authentifiés) — contient TOUT : images/PDF de projets (`<project_id>/...`), logo (`site/logo-...`), couvertures d'actus (`posts/...`). Les noms de fichiers sont toujours générés via `crypto.randomUUID()` côté serveur (jamais le nom d'origine — bug corrigé : Supabase Storage rejette espaces/accents dans les clés).

---

## 7. Variables d'environnement

| Variable | Où | Valeur |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | `.env.local` + Vercel (Production/Preview/Development) | `https://eobnxlcpklwkmzxgkbsq.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `.env.local` + Vercel | clé `anon`/`sb_publishable_...` (publique, sans risque — jamais la `service_role`/`sb_secret_...`) |

`.env.local` n'est **jamais** commité (dans `.gitignore`). Pour les récupérer/modifier sur Vercel : `vercel env ls` / `vercel env add`.

---

## 8. Bugs rencontrés et corrigés (historique utile)

1. **Titre `<h1>` invisible sur fond navy** — une règle CSS globale non catégorisée (hors `@layer`) écrasait les classes Tailwind `text-white`. Fix : tout passer dans `@layer base`.
2. **Upload d'image → erreur 500** — Next.js limite les Server Actions à 1 Mo par défaut. Fix : `experimental.serverActions.bodySizeLimit: "4mb"` dans `next.config.ts` (4 Mo = plafond réel des fonctions serverless Vercel).
3. **Upload → "Invalid key"** — Supabase Storage refuse espaces/accents/apostrophes dans les noms de fichiers (ex. captures d'écran Mac). Fix : noms de fichiers générés en UUID côté serveur, jamais le nom d'origine.
4. **Jauges de compétences invisibles sur mobile** — l'animation dépendait de `requestAnimationFrame`/`IntersectionObserver`, mis en pause par les navigateurs sur les onglets en arrière-plan (économie de batterie, plus agressif sur mobile). Fix : déclenchement via un simple `useEffect` + `useState` (toujours exécuté par React, indépendant du throttling navigateur).
5. **`middleware.ts` → `proxy.ts`** — Next.js 16 a renommé la convention ; ne pas recréer un `middleware.ts`, utiliser `src/proxy.ts` avec `export function proxy(request)`.

---

## 9. Limites connues / points d'attention

- **Upload de fichiers plafonné à 4 Mo** (contrainte Vercel serverless, pas modifiable facilement sans changer d'hébergeur). Compresser images/PDF lourds avant upload.
- **Domaine** : `eric-towanou.vercel.app` est un sous-domaine Vercel gratuit. Pour un vrai nom de domaine (ex. `erictowanou.com`), l'acheter puis l'ajouter via `vercel domains add` ou le Dashboard Vercel.
- **Un seul compte admin** prévu — le système n'est pas conçu pour plusieurs utilisateurs/rôles.
- **Pas de page publique dédiée aux "Actus"** — elles n'apparaissent que sur la page d'accueil pour l'instant.

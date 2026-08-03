-- ArbitreClub Basket — schéma de base de données Supabase
-- À exécuter une fois dans l'éditeur SQL de votre projet Supabase (onglet "SQL Editor" -> "New query")

create extension if not exists "pgcrypto";

create table if not exists referees (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  code text not null unique,
  club text default '',
  created_at timestamptz not null default now()
);

create table if not exists progress (
  id uuid primary key default gen_random_uuid(),
  referee_id uuid not null references referees(id) on delete cascade,
  theme_slug text not null,
  chapters_read text[] not null default '{}',
  completed boolean not null default false,
  best_score numeric,
  attempts integer not null default 0,
  last_attempt timestamptz,
  unique (referee_id, theme_slug)
);

create table if not exists quiz_results (
  id uuid primary key default gen_random_uuid(),
  referee_id uuid not null references referees(id) on delete cascade,
  theme_slug text not null,
  score integer not null,
  total integer not null,
  created_at timestamptz not null default now()
);

-- Table "evaluations" v2 : calquée sur la fiche officielle du club "FICHE D'ÉVALUATION PAR MATCH"
-- (24 critères en 4 familles A/B/C/D). Si vous avez déjà une ancienne table "evaluations" (avec les
-- colonnes nom/prenom/niveau/global_score...) d'une version précédente du site, ce script la
-- supprime et la recrée avec le nouveau format — les évaluations déjà enregistrées avec l'ancien
-- format seront donc perdues (les comptes arbitres, eux, ne sont pas touchés).
drop table if exists evaluations;

create table evaluations (
  id uuid primary key default gen_random_uuid(),
  referee_id uuid references referees(id) on delete set null,
  match_date date not null,
  categorie text default '',
  equipe_a text default '',
  equipe_b text default '',
  score_final text default '',
  arbitre_1 text default '',
  arbitre_2 text default '',
  formateur text default '',
  lieu text default '',
  week_end text default '',
  scores jsonb not null,
  score_total numeric not null,
  score_max numeric not null,
  note_globale numeric not null,
  mention text not null,
  bilan text default '',
  piste_1 text default '',
  piste_2 text default '',
  piste_3 text default '',
  created_at timestamptz not null default now()
);

create table if not exists designations (
  id text primary key default 'current',
  week_label text not null,
  sections jsonb not null,
  updated_at timestamptz not null default now()
);

-- Quiz obligatoires "Quizz" : indépendants des 6 modules de formation, créés depuis l'espace
-- responsable et visibles des arbitres uniquement une fois publiés individuellement (colonne
-- "published"). Le contenu (questions) est stocké en jsonb, au même format que les quiz de
-- formation (id, question, 4 options, correctOptionId, explanation).
create table if not exists standalone_quizzes (
  id uuid primary key default gen_random_uuid(),
  theme text not null default '',
  title text not null,
  description text default '',
  published boolean not null default false,
  questions jsonb not null default '[]',
  created_at timestamptz not null default now()
);

create table if not exists standalone_quiz_results (
  id uuid primary key default gen_random_uuid(),
  referee_id uuid not null references referees(id) on delete cascade,
  quiz_id uuid not null references standalone_quizzes(id) on delete cascade,
  score integer not null,
  total integer not null,
  created_at timestamptz not null default now()
);

-- Vidéos explicatives (YouTube / Vimeo) rattachées à un module de formation, gérées depuis
-- l'espace responsable (ajout / suppression), affichées automatiquement dans le module concerné.
create table if not exists theme_videos (
  id uuid primary key default gen_random_uuid(),
  theme_slug text not null,
  url text not null,
  title text not null,
  description text default '',
  created_at timestamptz not null default now()
);

create index if not exists idx_theme_videos_slug on theme_videos(theme_slug);

-- Images envoyées par le responsable depuis l'espace responsable, insérées dans un chapitre
-- précis d'un thème (ex : photo de terrain, schéma fait maison, capture d'un cas concret).
-- Le fichier lui-même est stocké dans Supabase Storage (bucket "course-images", créé ci-dessous) ;
-- cette table ne garde que le lien public et les métadonnées.
insert into storage.buckets (id, name, public)
values ('course-images', 'course-images', true)
on conflict (id) do nothing;

create table if not exists theme_images (
  id uuid primary key default gen_random_uuid(),
  theme_slug text not null,
  chapter_id text not null,
  storage_path text not null,
  url text not null,
  caption text default '',
  created_at timestamptz not null default now()
);

-- Visibilité globale de la formation (ancienne version, une seule ligne pour tous les thèmes).
-- Conservée telle quelle pour compatibilité mais plus utilisée par le code : remplacée par
-- "theme_visibility" ci-dessous, qui gère chaque module indépendamment.
create table if not exists formation_settings (
  id text primary key default 'current',
  published boolean not null default false,
  updated_at timestamptz not null default now()
);

insert into formation_settings (id, published)
values ('current', false)
on conflict (id) do nothing;

-- Visibilité PAR MODULE : tant que "published" est à false pour un thème donné, les visiteurs ne
-- le voient pas dans la liste /formation et /formation/[slug-du-theme] leur affiche une page "en
-- préparation" (le responsable, lui, continue de voir le contenu complet en aperçu). Chaque thème
-- est créé ici avec published = false : tous les modules sont masqués par défaut tant que vous ne
-- cliquez pas sur "Publier" pour chacun, individuellement, depuis l'espace responsable.
create table if not exists theme_visibility (
  theme_slug text primary key,
  published boolean not null default false,
  updated_at timestamptz not null default now()
);

insert into theme_visibility (theme_slug, published) values
  ('regles-fondamentales', false),
  ('placement-mecanique', false),
  ('violations-fautes-sanctions', false),
  ('communication-gestuelle', false),
  ('gestion-des-matchs', false),
  ('ethique-posture', false)
on conflict (theme_slug) do nothing;

create index if not exists idx_theme_images_theme_chapter on theme_images(theme_slug, chapter_id);
create index if not exists idx_progress_referee on progress(referee_id);
create index if not exists idx_quiz_results_referee on quiz_results(referee_id);
create index if not exists idx_evaluations_referee on evaluations(referee_id);
create index if not exists idx_standalone_quiz_results_referee on standalone_quiz_results(referee_id);
create index if not exists idx_standalone_quiz_results_quiz on standalone_quiz_results(quiz_id);

-- Row Level Security : désactivée ici car toutes les requêtes passent par le serveur
-- Next.js (clé "service role", jamais exposée au navigateur). Si vous exposez un jour
-- ces tables directement au navigateur, pensez à activer RLS avec des policies adaptées.

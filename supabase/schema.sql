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

create index if not exists idx_progress_referee on progress(referee_id);
create index if not exists idx_quiz_results_referee on quiz_results(referee_id);
create index if not exists idx_evaluations_referee on evaluations(referee_id);
create index if not exists idx_standalone_quiz_results_referee on standalone_quiz_results(referee_id);
create index if not exists idx_standalone_quiz_results_quiz on standalone_quiz_results(quiz_id);

-- Row Level Security : désactivée ici car toutes les requêtes passent par le serveur
-- Next.js (clé "service role", jamais exposée au navigateur). Si vous exposez un jour
-- ces tables directement au navigateur, pensez à activer RLS avec des policies adaptées.

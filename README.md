# ArbitreClub Basket

Plateforme de formation et d'évaluation des arbitres de club de basket-ball, construite avec Next.js 15
(App Router), TypeScript, Tailwind CSS v4, des composants inspirés de shadcn/ui, et Supabase pour la base
de données.

## Fonctionnalités

- **Page d'accueil premium** : hero, présentation, parcours de formation, statistiques, appels à l'action.
- **Contenu pédagogique vérifié et à jour (juillet 2026)** : les 6 thèmes ont été relus et corrigés à partir
  du Règlement Officiel du Basketball FIBA, des interprétations officielles et du manuel IOT. Les
  encadrés bleus « Nouvelle règle » signalent les changements applicables à partir du 1er octobre 2026
  (saison 2026-2027), et le thème 4 intègre désormais les planches officielles de gestuelle FIBA
  (`public/images/gestuelle/`).
- **6 modules de formation complets** (`/formation/[slug]`) : introduction, objectifs pédagogiques,
  sommaire, chapitres détaillés, encadrés "à retenir", cas pratiques, exercices, questions de réflexion,
  quiz interactif de 20 questions avec correction détaillée, résumé final.
- **Espace arbitre** (`/espace-arbitre`) : chaque arbitre se connecte avec son nom + un code d'accès unique
  (généré par le responsable), et retrouve sa progression, ses scores aux quiz, ses évaluations reçues et
  son certificat de réussite — accessible depuis n'importe quel appareil.
- **Espace responsable** (`/responsable`) : page protégée par mot de passe, avec une vue d'ensemble de tous
  les arbitres du club (progression, scores, évaluations) et un outil pour créer de nouveaux arbitres
  (génération automatique d'un code d'accès à leur transmettre).
- **Fiche d'évaluation par match** (`/evaluation`, réservée au responsable) : calquée sur la fiche
  officielle du club — 24 critères en 4 familles (administratif, contacts/fautes, violations, mécanique
  d'arbitrage), barème Très Bien/Satisfaisant/Insatisfaisant/Non noté, score total, note globale sur 20 et
  mention calculés automatiquement, export PDF, historique et graphique de progression (Recharts). Chaque
  arbitre ne voit que ses propres évaluations dans son espace personnel.
- **Vidéos explicatives dans les modules** : depuis l'espace responsable, ajoutez un lien YouTube ou
  Vimeo à n'importe quel thème — la vidéo s'affiche automatiquement, intégrée, dans le module
  concerné (`/formation/[slug]`), sans avoir besoin de retoucher le code ni de redéployer le site.
- **Images dans un chapitre précis** : depuis l'espace responsable, envoyez directement une photo, un
  schéma ou une capture d'écran (JPEG/PNG/WebP, 4 Mo maximum) depuis votre ordinateur ou votre
  téléphone, en choisissant le thème *et* le chapitre exact — l'image s'affiche automatiquement à cet
  endroit précis du cours, sans retouche de code ni redéploiement. Les fichiers sont stockés dans
  Supabase Storage (bucket `course-images`, gratuit).
- **Publier / masquer chaque module, indépendamment** : depuis l'espace responsable, chaque thème a
  son propre statut Publié/Masqué. Tant qu'un module est masqué, il n'apparaît pas dans la liste
  `/formation` pour les visiteurs et sa page affiche "en préparation" — vous, connecté à l'espace
  responsable, continuez à le voir en entier (avec un bandeau de rappel). Vous pouvez ainsi publier
  les modules déjà relus un par un, au fur et à mesure, sans attendre d'avoir tout corrigé.
- **Quizz obligatoires** (`/quizz`) : indépendants des 6 modules de formation. Créés et gérés depuis
  l'espace responsable (thématique, titre, questions à choix multiples avec explication), chaque quiz
  reste masqué aux arbitres tant qu'il n'est pas publié individuellement — le responsable les prépare et
  les rend visibles un par un, quand il le décide.
- **Page de contact** (`/contact`) avec formulaire validé côté client.
- **Désignations sur la page d'accueil** : depuis l'espace responsable, dépôt du fichier Excel de
  désignations du club (`.xlsx`) — le site extrait automatiquement la dernière feuille du classeur (le
  dernier onglet) et affiche les rencontres (adultes + jeunes) sur la page d'accueil.
- **SEO** : métadonnées par page, `sitemap.xml` et `robots.txt` générés dynamiquement.

## Stack technique

- Next.js 15 (App Router, Server Components + Server Actions)
- TypeScript strict
- Tailwind CSS v4 (tokens de couleur via `@theme inline`)
- Composants UI maison inspirés de shadcn/ui (Radix UI primitives)
- lucide-react (icônes), recharts (graphiques), jsPDF (export PDF)
- **Supabase** (PostgreSQL gratuit) pour la persistance : arbitres, progression, résultats de quiz,
  évaluations (voir `lib/actions.ts` et `lib/supabase.ts`)

## Configuration de la base de données (Supabase — gratuit)

1. Créez un compte sur [supabase.com](https://supabase.com) et un nouveau projet (gratuit, sans carte
   bancaire)
2. Dans l'onglet **SQL Editor** de votre projet Supabase, ouvrez une nouvelle requête, collez le contenu du
   fichier [`supabase/schema.sql`](./supabase/schema.sql) de ce dépôt, et exécutez-la : ça crée les tables
   `referees`, `progress`, `quiz_results` et `evaluations`
3. Dans **Project Settings > API**, récupérez :
   - `Project URL` → variable d'environnement `SUPABASE_URL`
   - `service_role` key (dans "Project API keys", cliquez sur "Reveal") → variable d'environnement
     `SUPABASE_SERVICE_ROLE_KEY` (⚠️ à garder secrète, ne jamais la mettre dans le code ou sur GitHub)
4. Choisissez un mot de passe pour l'espace responsable → variable d'environnement `RESPONSABLE_PASSWORD`
5. Ajoutez ces 3 variables :
   - En local : copiez `.env.example` en `.env.local` et remplissez les valeurs
   - En production (Vercel) : Project Settings > Environment Variables, ajoutez les 3 variables, puis
     redéployez

## Démarrer en local

```bash
npm install
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000).

## Build de production

```bash
npm run build
npm start
```

## Structure du projet

```
app/                     Routes (App Router)
  formation/[slug]/      Page dynamique d'un thème de formation
  evaluation/            Outil d'évaluation des arbitres
  espace-arbitre/        Connexion + suivi de progression par arbitre
  responsable/           Vue d'ensemble du club + création d'arbitres
  contact/               Formulaire de contact
components/
  layout/                Navbar, footer
  home/                  Sections de la page d'accueil
  formation/             Contenu de cours + moteur de quiz
  evaluation/            Formulaire, historique, graphiques
  dashboard/             Connexion et espace personnel arbitre
  responsable/           Connexion, vue d'ensemble, création d'arbitres
  contact/               Formulaire de contact
  ui/                    Composants UI réutilisables (bouton, carte, etc.)
lib/
  types.ts               Types TypeScript partagés
  data/themes/           Contenu pédagogique complet des 6 thèmes
  data/quizzes/          120 questions de quiz (20 par thème)
  data/site-data.ts      Statistiques, témoignages, actualités, FAQ
  supabase.ts            Client Supabase (clé service role, serveur uniquement)
  actions.ts             Server Actions : auth, progression, évaluations, vue responsable
  evaluation-utils.ts     Calculs purs de notation (utilisables serveur + client)
  evaluation.ts           Export PDF de rapport d'évaluation (client)
supabase/
  schema.sql             Script SQL de création des tables (à exécuter une fois)
```

## Prochaines évolutions possibles

- Passer le mot de passe responsable à un vrai système multi-comptes si plusieurs responsables ont besoin
  d'accès différenciés.
- Génération de rapports PDF côté serveur pour un rendu plus riche.
- Notifications email automatiques (nouveau code d'accès, évaluation reçue).

export interface QuizOption {
  id: string;
  text: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
  correctOptionId: string;
  explanation: string;
}

export interface RetainBox {
  title: string;
  content: string;
}

// Encadré "Nouvelle règle" : changement de règlement applicable à partir du 1er octobre 2026.
export interface NewRuleBox {
  article: string;
  motif: string;
  points: string[];
}

// Image illustrative (ex : planches officielles de gestuelle FIBA), stockée dans /public.
export interface ChapterImage {
  src: string;
  caption: string;
}

// Image envoyée par le responsable depuis l'espace responsable (stockée dans Supabase Storage,
// bucket "course-images"), rattachée à un chapitre précis d'un thème. À ne pas confondre avec
// `ChapterImage`, qui sert aux images officielles déjà intégrées au code (planches FIBA).
export interface CourseImage {
  id?: string;
  themeSlug?: string;
  chapterId?: string;
  url: string;
  caption: string;
}

// Vidéo explicative (YouTube ou Vimeo) rattachée à un thème. Gérée depuis l'espace responsable
// (voir components/responsable/video-manager.tsx), stockée dans la table Supabase `theme_videos`.
export interface ThemeVideo {
  id?: string;
  themeSlug?: string;
  url: string; // lien YouTube ou Vimeo classique (watch?v=, youtu.be/, vimeo.com/...)
  title: string;
  description?: string;
}

export interface CaseStudy {
  title: string;
  situation: string;
  analysis: string;
  decision: string;
}

export interface Exercise {
  question: string;
  answer: string;
}

export interface Chapter {
  id: string;
  title: string;
  content: string[]; // paragraphs / html-ish markdown-lite lines
  newRuleBoxes?: NewRuleBox[]; // changements de règles 2026-2027
  images?: ChapterImage[]; // planches / illustrations officielles
  retainBox?: RetainBox;
}

export interface ReflectionQuestion {
  question: string;
  guidance: string;
}

export interface Theme {
  slug: string;
  number: number;
  title: string;
  shortTitle: string;
  color: string;
  icon: string;
  duration: string;
  level: "Débutant" | "Intermédiaire" | "Avancé";
  intro: string;
  objectives: string[];
  summary: string[]; // sommaire items
  chapters: Chapter[];
  caseStudies: CaseStudy[];
  exercises: Exercise[];
  reflectionQuestions: ReflectionQuestion[];
  finalSummary: string[];
  wordCountApprox: number;
}

// Quiz obligatoires "Quizz" : gérés depuis l'espace responsable, indépendants des 6 modules de
// formation, et visibles des arbitres uniquement une fois publiés individuellement.
export interface StandaloneQuiz {
  id: string;
  theme: string;
  title: string;
  description: string;
  published: boolean;
  questions: QuizQuestion[];
  createdAt: string;
}

export interface StandaloneQuizResultRow {
  id: string;
  refereeId: string;
  quizId: string;
  score: number;
  total: number;
  createdAt: string;
}

export interface QuizResult {
  themeSlug: string;
  score: number;
  total: number;
  date: string;
  answers: Record<string, string>;
}

export interface ModuleProgress {
  themeSlug: string;
  chaptersRead: string[];
  completed: boolean;
  bestScore: number | null;
  lastAttempt: string | null;
  attempts: number;
}

// Barème utilisé par la fiche d'évaluation officielle du club : 4 niveaux discrets par critère.
export type CriteriaScoreValue = 0 | 2 | 3 | 4;

// Les 24 critères de la fiche, répartis en 4 familles (A/B/C/D).
export interface EvaluationCriteriaScores {
  // A/ ADMINISTRATIF
  comportementTenue: CriteriaScoreValue;
  controleFeuilleAvant: CriteriaScoreValue;
  controleFeuillePendant: CriteriaScoreValue;
  // B/ JUGEMENT DES CONTACTS RÉGULIERS ET DES FAUTES
  reactiviteFautes: CriteriaScoreValue;
  jugementContactPorteur: CriteriaScoreValue;
  reparationFautes: CriteriaScoreValue;
  jugementActionTir: CriteriaScoreValue;
  // C/ JUGEMENT DES VIOLATIONS
  reactiviteViolations: CriteriaScoreValue;
  jugementMarcherSol: CriteriaScoreValue;
  jugementDribbles: CriteriaScoreValue;
  jugementSortiesBalle: CriteriaScoreValue;
  jugement358Retour: CriteriaScoreValue;
  jugementViolationsLF: CriteriaScoreValue;
  jugementJeuPied: CriteriaScoreValue;
  appreciationEntreDeux: CriteriaScoreValue;
  // D/ MÉCANIQUE D'ARBITRAGE – ATTITUDE – COMMUNICATION
  coupSifflet: CriteriaScoreValue;
  annonceClaire: CriteriaScoreValue;
  gestuelleBase: CriteriaScoreValue;
  controleRemplacements: CriteriaScoreValue;
  mobilitePlacement: CriteriaScoreValue;
  placementTeteQueue: CriteriaScoreValue;
  validationPaniers: CriteriaScoreValue;
  autonomieAssurance: CriteriaScoreValue;
  relationsJoueurs: CriteriaScoreValue;
}

export interface Referee {
  id: string;
  name: string;
  code: string;
  club: string;
  created_at?: string;
}

export interface ProgressRow {
  id: string;
  referee_id: string;
  theme_slug: string;
  chapters_read: string[];
  completed: boolean;
  best_score: number | null;
  attempts: number;
  last_attempt: string | null;
}

export interface QuizResultRow {
  id: string;
  referee_id: string;
  theme_slug: string;
  score: number;
  total: number;
  created_at: string;
}

export interface DesignationMatch {
  categorie: string;
  locaux: string;
  visiteurs: string;
  jour: string;
  heure: string;
  lieu: string;
  arbitre1: string;
  arbitre2: string;
}

export interface DesignationsData {
  weekLabel: string;
  updatedAt: string;
  adultes: DesignationMatch[];
  jeunes: DesignationMatch[];
}

export type EvaluationMention = "Insuffisant" | "Satisfaisant" | "Bien" | "Très Bien";

export interface EvaluationCategoryScore {
  score: number;
  max: number;
}

// Fiche d'évaluation par match (calquée sur la fiche officielle du club).
export interface RefereeEvaluation {
  id: string;
  refereeId: string | null;
  refereeName: string;
  matchDate: string;
  categorie: string;
  equipeA: string;
  equipeB: string;
  scoreFinal: string;
  arbitre1: string;
  arbitre2: string;
  formateur: string;
  lieu: string;
  weekEnd: string;
  scores: EvaluationCriteriaScores;
  scoreTotal: number;
  scoreMax: number;
  noteGlobale: number;
  mention: EvaluationMention;
  categoryScores: {
    administratif: EvaluationCategoryScore;
    contacts: EvaluationCategoryScore;
    violations: EvaluationCategoryScore;
    mecanique: EvaluationCategoryScore;
  };
  bilan: string;
  piste1: string;
  piste2: string;
  piste3: string;
}

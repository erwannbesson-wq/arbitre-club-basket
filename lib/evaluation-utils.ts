import { EvaluationCriteriaScores, EvaluationMention, RefereeEvaluation } from "@/lib/types";

// Fonctions pures (aucune dépendance navigateur) : utilisables côté serveur
// (Server Actions) comme côté client.
//
// Calquées sur la fiche officielle "FICHE D'ÉVALUATION PAR MATCH — FORMATION ARBITRE CLUB —
// AU SCHILTIGHEIM" : 24 critères répartis en 4 familles (A/B/C/D), chacun noté selon le barème
// Très Bien (4 pts) / Satisfaisant (3 pts) / Insatisfaisant (2 pts) / Non noté (0 pt).

export const scoreOptions: { value: 0 | 2 | 3 | 4; label: string }[] = [
  { value: 4, label: "Très Bien" },
  { value: 3, label: "Satisfaisant" },
  { value: 2, label: "Insatisfaisant" },
  { value: 0, label: "Non noté" },
];

export const criteriaLabels: Record<keyof EvaluationCriteriaScores, string> = {
  comportementTenue: "Comportement / tenue",
  controleFeuilleAvant: "Contrôle feuille / licence avant match",
  controleFeuillePendant: "Contrôle feuille pendant / après match",

  reactiviteFautes: "Réactivité aux fautes importantes",
  jugementContactPorteur: "Jugement contact du ou sur le porteur du ballon",
  reparationFautes: "Réparation des fautes",
  jugementActionTir: "Jugement de l'action de tir",

  reactiviteViolations: "Réactivité aux violations importantes",
  jugementMarcherSol: "Jugement du marcher et du joueur au sol",
  jugementDribbles: "Jugement des dribbles et/ou des pertes accidentelles",
  jugementSortiesBalle: "Jugement des sorties de balle",
  jugement358Retour: 'Jugement des 3", 5", 8" et retour en zone',
  jugementViolationsLF: "Jugement des violations sur LF",
  jugementJeuPied: "Jugement du jeu au pied délibéré",
  appreciationEntreDeux: "Appréciation des situations d'entre-deux",

  coupSifflet: "Coup de sifflet ferme, fort et dans l'instant",
  annonceClaire: "Annonce claire et de la voix des infractions",
  gestuelleBase: "Gestuelle de base claire et bien visible",
  controleRemplacements: "Contrôle des remplacements et temps-morts",
  mobilitePlacement: "Mobilité et placement pour bien voir",
  placementTeteQueue: "Placement basique d'arbitre de tête et de queue",
  validationPaniers: "Validation des paniers à 1/2/3 pts et annulation paniers non valides",
  autonomieAssurance: "Autonomie et assurance",
  relationsJoueurs: "Relations avec les joueurs et équipes",
};

export const criteriaGroups = {
  administratif: ["comportementTenue", "controleFeuilleAvant", "controleFeuillePendant"] as const,
  contacts: ["reactiviteFautes", "jugementContactPorteur", "reparationFautes", "jugementActionTir"] as const,
  violations: [
    "reactiviteViolations",
    "jugementMarcherSol",
    "jugementDribbles",
    "jugementSortiesBalle",
    "jugement358Retour",
    "jugementViolationsLF",
    "jugementJeuPied",
    "appreciationEntreDeux",
  ] as const,
  mecanique: [
    "coupSifflet",
    "annonceClaire",
    "gestuelleBase",
    "controleRemplacements",
    "mobilitePlacement",
    "placementTeteQueue",
    "validationPaniers",
    "autonomieAssurance",
    "relationsJoueurs",
  ] as const,
};

export const groupLabels: Record<keyof typeof criteriaGroups, string> = {
  administratif: "A/ Administratif",
  contacts: "B/ Jugement des contacts réguliers et des fautes",
  violations: "C/ Jugement des violations",
  mecanique: "D/ Mécanique d'arbitrage – Attitude – Communication",
};

const MAX_PER_CRITERION = 4;

export function computeCategoryScore(
  scores: EvaluationCriteriaScores,
  keys: readonly (keyof EvaluationCriteriaScores)[]
): { score: number; max: number } {
  const score = keys.reduce((sum, k) => sum + (scores[k] ?? 0), 0);
  return { score, max: keys.length * MAX_PER_CRITERION };
}

export function computeScoreTotal(scores: EvaluationCriteriaScores): { total: number; max: number } {
  const allKeys = Object.keys(scores) as (keyof EvaluationCriteriaScores)[];
  const total = allKeys.reduce((sum, k) => sum + (scores[k] ?? 0), 0);
  return { total, max: allKeys.length * MAX_PER_CRITERION };
}

export function computeNoteGlobale(total: number, max: number): number {
  if (max === 0) return 0;
  return Math.round((total / max) * 20 * 10) / 10; // note sur 20, 1 décimale
}

export function getMentionFromRatio(total: number, max: number): EvaluationMention {
  const ratio = max === 0 ? 0 : total / max;
  if (ratio >= 0.85) return "Très Bien";
  if (ratio >= 0.7) return "Bien";
  if (ratio >= 0.5) return "Satisfaisant";
  return "Insuffisant";
}

// Convertit une ligne brute de la table Supabase "evaluations" (snake_case) vers le type
// RefereeEvaluation (camelCase) utilisé dans l'interface. `refereeName` est fourni séparément
// (jointure applicative avec la table "referees", faite dans les Server Actions).
export interface EvaluationDbRow {
  id: string;
  referee_id: string | null;
  match_date: string;
  categorie: string;
  equipe_a: string;
  equipe_b: string;
  score_final: string;
  arbitre_1: string;
  arbitre_2: string;
  formateur: string;
  lieu: string;
  week_end: string;
  scores: EvaluationCriteriaScores;
  score_total: number;
  score_max: number;
  note_globale: number;
  mention: string;
  bilan: string | null;
  piste_1: string | null;
  piste_2: string | null;
  piste_3: string | null;
}

export function mapDbEvaluation(row: EvaluationDbRow, refereeName = "Arbitre supprimé"): RefereeEvaluation {
  return {
    id: row.id,
    refereeId: row.referee_id,
    refereeName,
    matchDate: row.match_date,
    categorie: row.categorie,
    equipeA: row.equipe_a,
    equipeB: row.equipe_b,
    scoreFinal: row.score_final,
    arbitre1: row.arbitre_1,
    arbitre2: row.arbitre_2,
    formateur: row.formateur,
    lieu: row.lieu,
    weekEnd: row.week_end,
    scores: row.scores,
    scoreTotal: row.score_total,
    scoreMax: row.score_max,
    noteGlobale: row.note_globale,
    mention: row.mention as EvaluationMention,
    categoryScores: {
      administratif: computeCategoryScore(row.scores, criteriaGroups.administratif),
      contacts: computeCategoryScore(row.scores, criteriaGroups.contacts),
      violations: computeCategoryScore(row.scores, criteriaGroups.violations),
      mecanique: computeCategoryScore(row.scores, criteriaGroups.mecanique),
    },
    bilan: row.bilan ?? "",
    piste1: row.piste_1 ?? "",
    piste2: row.piste_2 ?? "",
    piste3: row.piste_3 ?? "",
  };
}

export interface BuildEvaluationInput {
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
  bilan: string;
  piste1: string;
  piste2: string;
  piste3: string;
}

export function buildEvaluation(
  input: BuildEvaluationInput,
  refereeId: string | null,
  refereeName: string
): RefereeEvaluation {
  const { total, max } = computeScoreTotal(input.scores);
  const noteGlobale = computeNoteGlobale(total, max);
  const mention = getMentionFromRatio(total, max);
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    refereeId,
    refereeName,
    ...input,
    scoreTotal: total,
    scoreMax: max,
    noteGlobale,
    mention,
    categoryScores: {
      administratif: computeCategoryScore(input.scores, criteriaGroups.administratif),
      contacts: computeCategoryScore(input.scores, criteriaGroups.contacts),
      violations: computeCategoryScore(input.scores, criteriaGroups.violations),
      mecanique: computeCategoryScore(input.scores, criteriaGroups.mecanique),
    },
  };
}

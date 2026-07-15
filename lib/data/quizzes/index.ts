import { QuizQuestion } from "@/lib/types";
import { quiz1 } from "./quiz1";
import { quiz2 } from "./quiz2";
import { quiz3 } from "./quiz3";
import { quiz4 } from "./quiz4";
import { quiz5 } from "./quiz5";
import { quiz6 } from "./quiz6";

export const quizzesBySlug: Record<string, QuizQuestion[]> = {
  "regles-fondamentales": quiz1,
  "placement-mecanique": quiz2,
  "violations-fautes-sanctions": quiz3,
  "communication-gestuelle": quiz4,
  "gestion-des-matchs": quiz5,
  "ethique-posture": quiz6,
};

export function getQuizBySlug(slug: string): QuizQuestion[] {
  return quizzesBySlug[slug] ?? [];
}

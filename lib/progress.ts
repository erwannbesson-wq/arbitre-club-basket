"use client";

import { ModuleProgress, QuizResult } from "@/lib/types";
import { themes } from "@/lib/data/themes";

const PROGRESS_KEY = "arbitrage-basket:progress";
const QUIZ_RESULTS_KEY = "arbitrage-basket:quiz-results";

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function getAllProgress(): ModuleProgress[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(PROGRESS_KEY);
  const stored = safeParse<ModuleProgress[]>(raw, []);
  // Ensure every theme has an entry
  return themes.map((t) => {
    const existing = stored.find((p) => p.themeSlug === t.slug);
    return (
      existing ?? {
        themeSlug: t.slug,
        chaptersRead: [],
        completed: false,
        bestScore: null,
        lastAttempt: null,
        attempts: 0,
      }
    );
  });
}

export function getProgressForTheme(slug: string): ModuleProgress {
  return getAllProgress().find((p) => p.themeSlug === slug)!;
}

function saveAllProgress(progress: ModuleProgress[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
}

export function markChapterRead(slug: string, chapterId: string) {
  const all = getAllProgress();
  const idx = all.findIndex((p) => p.themeSlug === slug);
  if (idx === -1) return;
  if (!all[idx].chaptersRead.includes(chapterId)) {
    all[idx].chaptersRead.push(chapterId);
  }
  saveAllProgress(all);
}

export function recordQuizResult(result: QuizResult) {
  if (typeof window === "undefined") return;
  const raw = window.localStorage.getItem(QUIZ_RESULTS_KEY);
  const results = safeParse<QuizResult[]>(raw, []);
  results.push(result);
  window.localStorage.setItem(QUIZ_RESULTS_KEY, JSON.stringify(results));

  const all = getAllProgress();
  const idx = all.findIndex((p) => p.themeSlug === result.themeSlug);
  if (idx !== -1) {
    all[idx].attempts += 1;
    all[idx].lastAttempt = result.date;
    const pct = (result.score / result.total) * 100;
    if (all[idx].bestScore === null || pct > all[idx].bestScore) {
      all[idx].bestScore = pct;
    }
    if (pct >= 70) {
      all[idx].completed = true;
    }
    saveAllProgress(all);
  }
}

export function getAllQuizResults(): QuizResult[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(QUIZ_RESULTS_KEY);
  return safeParse<QuizResult[]>(raw, []);
}

export function getQuizResultsForTheme(slug: string): QuizResult[] {
  return getAllQuizResults().filter((r) => r.themeSlug === slug);
}

export function getGlobalProgressPercent(): number {
  const all = getAllProgress();
  const completed = all.filter((p) => p.completed).length;
  return Math.round((completed / all.length) * 100);
}

export function resetAllProgress() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(PROGRESS_KEY);
  window.localStorage.removeItem(QUIZ_RESULTS_KEY);
}

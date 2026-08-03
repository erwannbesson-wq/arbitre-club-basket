"use server";

import { cookies } from "next/headers";
import { getSupabase } from "@/lib/supabase";
import { buildEvaluation, mapDbEvaluation, type EvaluationDbRow, type BuildEvaluationInput } from "@/lib/evaluation-utils";
import { DesignationsData, QuizQuestion, StandaloneQuiz, ThemeVideo, CourseImage } from "@/lib/types";
import { parseDesignationsWorkbook } from "@/lib/designations-parser";

const REFEREE_COOKIE = "arbitrage_referee_id";
const RESPONSABLE_COOKIE = "arbitrage_responsable_ok";
const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // sans caractères ambigus (0/O, 1/I)

function generateCode(length = 6): string {
  let code = "";
  for (let i = 0; i < length; i++) {
    code += CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)];
  }
  return code;
}

// ---------- Authentification arbitre ----------

export async function createReferee(name: string, club: string) {
  const supabase = getSupabase();
  const trimmedName = name.trim();
  if (!trimmedName) return { ok: false as const, error: "Le nom est obligatoire." };

  for (let attempt = 0; attempt < 5; attempt++) {
    const code = generateCode();
    const { data, error } = await supabase
      .from("referees")
      .insert({ name: trimmedName, club: club.trim(), code })
      .select()
      .single();

    if (!error && data) {
      return { ok: true as const, referee: data as { id: string; name: string; code: string; club: string } };
    }
    // 23505 = violation de contrainte unique (code déjà pris) -> on réessaie avec un nouveau code
    if (error && error.code !== "23505") {
      return { ok: false as const, error: error.message };
    }
  }
  return { ok: false as const, error: "Impossible de générer un code unique, réessayez." };
}

export async function deleteReferee(refereeId: string) {
  const authorized = await isResponsable();
  if (!authorized) return { ok: false as const, error: "Non autorisé." };

  const supabase = getSupabase();
  // La suppression de l'arbitre entraîne automatiquement (via les contraintes de la base) la
  // suppression de sa progression et de ses résultats de quiz, et détache ses évaluations
  // passées (conservées, mais sans lien vers un compte).
  const { error } = await supabase.from("referees").delete().eq("id", refereeId);
  if (error) return { ok: false as const, error: error.message };
  return { ok: true as const };
}

export async function loginReferee(name: string, code: string) {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from("referees")
    .select("id, name, code, club")
    .ilike("code", code.trim())
    .maybeSingle();

  if (error || !data) {
    return { ok: false as const, error: "Nom ou code incorrect." };
  }
  if (data.name.trim().toLowerCase() !== name.trim().toLowerCase()) {
    return { ok: false as const, error: "Nom ou code incorrect." };
  }

  const cookieStore = await cookies();
  cookieStore.set(REFEREE_COOKIE, data.id, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 365,
    path: "/",
  });

  return { ok: true as const, referee: data };
}

export async function logoutReferee() {
  const cookieStore = await cookies();
  cookieStore.delete(REFEREE_COOKIE);
}

export async function getCurrentReferee() {
  const cookieStore = await cookies();
  const id = cookieStore.get(REFEREE_COOKIE)?.value;
  if (!id) return null;

  const supabase = getSupabase();
  const { data, error } = await supabase
    .from("referees")
    .select("id, name, code, club, created_at")
    .eq("id", id)
    .maybeSingle();

  if (error || !data) return null;
  return data as { id: string; name: string; code: string; club: string; created_at: string };
}

// ---------- Authentification responsable ----------

export async function loginResponsable(password: string) {
  const expected = process.env.RESPONSABLE_PASSWORD;
  if (!expected) {
    return { ok: false as const, error: "Mot de passe responsable non configuré côté serveur." };
  }
  if (password !== expected) {
    return { ok: false as const, error: "Mot de passe incorrect." };
  }
  const cookieStore = await cookies();
  cookieStore.set(RESPONSABLE_COOKIE, expected, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30,
    path: "/",
  });
  return { ok: true as const };
}

export async function logoutResponsable() {
  const cookieStore = await cookies();
  cookieStore.delete(RESPONSABLE_COOKIE);
}

export async function isResponsable() {
  const cookieStore = await cookies();
  const value = cookieStore.get(RESPONSABLE_COOKIE)?.value;
  const expected = process.env.RESPONSABLE_PASSWORD;
  return Boolean(value && expected && value === expected);
}

// ---------- Progression (chapitres lus, quiz) ----------

export async function markChapterReadDb(themeSlug: string, chapterId: string) {
  const referee = await getCurrentReferee();
  if (!referee) return { ok: false as const, error: "Non connecté." };
  const supabase = getSupabase();

  const { data: existing } = await supabase
    .from("progress")
    .select("id, chapters_read")
    .eq("referee_id", referee.id)
    .eq("theme_slug", themeSlug)
    .maybeSingle();

  const chaptersRead: string[] = existing?.chapters_read ?? [];
  if (!chaptersRead.includes(chapterId)) chaptersRead.push(chapterId);

  await supabase.from("progress").upsert(
    {
      referee_id: referee.id,
      theme_slug: themeSlug,
      chapters_read: chaptersRead,
    },
    { onConflict: "referee_id,theme_slug" }
  );

  return { ok: true as const };
}

export async function getChaptersReadForTheme(themeSlug: string): Promise<string[]> {
  const referee = await getCurrentReferee();
  if (!referee) return [];
  const supabase = getSupabase();
  const { data } = await supabase
    .from("progress")
    .select("chapters_read")
    .eq("referee_id", referee.id)
    .eq("theme_slug", themeSlug)
    .maybeSingle();
  return data?.chapters_read ?? [];
}

export async function recordQuizResultDb(themeSlug: string, score: number, total: number) {
  const referee = await getCurrentReferee();
  if (!referee) return { ok: false as const, error: "Non connecté." };
  const supabase = getSupabase();

  await supabase.from("quiz_results").insert({
    referee_id: referee.id,
    theme_slug: themeSlug,
    score,
    total,
  });

  const { data: existing } = await supabase
    .from("progress")
    .select("id, best_score, attempts, chapters_read")
    .eq("referee_id", referee.id)
    .eq("theme_slug", themeSlug)
    .maybeSingle();

  const pct = (score / total) * 100;
  const bestScore = existing?.best_score != null ? Math.max(existing.best_score, pct) : pct;
  const attempts = (existing?.attempts ?? 0) + 1;

  await supabase.from("progress").upsert(
    {
      referee_id: referee.id,
      theme_slug: themeSlug,
      chapters_read: existing?.chapters_read ?? [],
      best_score: bestScore,
      attempts,
      last_attempt: new Date().toISOString(),
      completed: bestScore >= 70,
    },
    { onConflict: "referee_id,theme_slug" }
  );

  return { ok: true as const };
}

export async function getRefereeSpaceData() {
  const referee = await getCurrentReferee();
  if (!referee) return null;
  const supabase = getSupabase();

  const [{ data: progress }, { data: quizResults }, { data: evaluations }] = await Promise.all([
    supabase.from("progress").select("*").eq("referee_id", referee.id),
    supabase.from("quiz_results").select("*").eq("referee_id", referee.id).order("created_at", { ascending: false }),
    supabase.from("evaluations").select("*").eq("referee_id", referee.id).order("match_date", { ascending: false }),
  ]);

  return {
    referee,
    progress: progress ?? [],
    quizResults: quizResults ?? [],
    evaluations: (evaluations ?? []).map((e) => mapDbEvaluation(e as EvaluationDbRow, referee.name)),
  };
}

// ---------- Évaluations ----------

export async function getAllReferees() {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from("referees")
    .select("id, name, club")
    .order("name", { ascending: true });
  if (error || !data) return [];
  return data as { id: string; name: string; club: string }[];
}

export interface SaveEvaluationInput extends BuildEvaluationInput {
  refereeId: string;
}

export async function saveEvaluationDb(input: SaveEvaluationInput) {
  // Seul le responsable peut enregistrer une évaluation.
  const authorized = await isResponsable();
  if (!authorized) return { ok: false as const, error: "Non autorisé." };

  const supabase = getSupabase();

  const { data: referee, error: refereeError } = await supabase
    .from("referees")
    .select("id, name")
    .eq("id", input.refereeId)
    .maybeSingle();

  if (refereeError || !referee) {
    return { ok: false as const, error: "Arbitre introuvable." };
  }

  const built = buildEvaluation(input, referee.id, referee.name);

  const { error } = await supabase.from("evaluations").insert({
    referee_id: referee.id,
    match_date: input.matchDate,
    categorie: input.categorie,
    equipe_a: input.equipeA,
    equipe_b: input.equipeB,
    score_final: input.scoreFinal,
    arbitre_1: input.arbitre1,
    arbitre_2: input.arbitre2,
    formateur: input.formateur,
    lieu: input.lieu,
    week_end: input.weekEnd,
    scores: input.scores,
    score_total: built.scoreTotal,
    score_max: built.scoreMax,
    note_globale: built.noteGlobale,
    mention: built.mention,
    bilan: input.bilan,
    piste_1: input.piste1,
    piste_2: input.piste2,
    piste_3: input.piste3,
  });

  if (error) return { ok: false as const, error: error.message };
  return { ok: true as const, evaluation: built };
}

export async function getAllEvaluationsDb() {
  const authorized = await isResponsable();
  if (!authorized) return [];
  const supabase = getSupabase();
  const [{ data, error }, { data: referees }] = await Promise.all([
    supabase.from("evaluations").select("*").order("match_date", { ascending: false }),
    supabase.from("referees").select("id, name"),
  ]);
  if (error || !data) return [];
  const nameById = new Map((referees ?? []).map((r) => [r.id, r.name]));
  return data.map((e) =>
    mapDbEvaluation(e as EvaluationDbRow, nameById.get((e as EvaluationDbRow).referee_id ?? "") ?? "Arbitre supprimé")
  );
}

export async function deleteEvaluationDb(id: string) {
  const authorized = await isResponsable();
  if (!authorized) return;
  const supabase = getSupabase();
  await supabase.from("evaluations").delete().eq("id", id);
}

// ---------- Désignations (fichier Excel du club) ----------

export async function uploadDesignations(formData: FormData) {
  const authorized = await isResponsable();
  if (!authorized) return { ok: false as const, error: "Non autorisé." };

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return { ok: false as const, error: "Aucun fichier reçu." };
  }
  if (!file.name.toLowerCase().endsWith(".xlsx") && !file.name.toLowerCase().endsWith(".xls")) {
    return { ok: false as const, error: "Le fichier doit être un fichier Excel (.xlsx)." };
  }

  let parsed;
  try {
    const arrayBuffer = await file.arrayBuffer();
    parsed = parseDesignationsWorkbook(Buffer.from(arrayBuffer));
  } catch {
    return { ok: false as const, error: "Impossible de lire ce fichier Excel. Vérifiez son format." };
  }

  if (parsed.adultes.length === 0 && parsed.jeunes.length === 0) {
    return {
      ok: false as const,
      error: "Aucune rencontre trouvée dans la dernière feuille du fichier. Vérifiez qu'elle est bien remplie.",
    };
  }

  const supabase = getSupabase();
  const { error } = await supabase.from("designations").upsert({
    id: "current",
    week_label: parsed.weekLabel,
    sections: { adultes: parsed.adultes, jeunes: parsed.jeunes },
    updated_at: new Date().toISOString(),
  });

  if (error) return { ok: false as const, error: error.message };
  return {
    ok: true as const,
    weekLabel: parsed.weekLabel,
    countAdultes: parsed.adultes.length,
    countJeunes: parsed.jeunes.length,
  };
}

export async function getCurrentDesignations(): Promise<DesignationsData | null> {
  // Cette fonction est appelée directement depuis la page d'accueil (Server Component) : elle ne
  // doit jamais faire planter le rendu, même si Supabase est mal configuré ou temporairement
  // indisponible. On protège donc l'appel avec un try/catch et on affiche simplement "pas de
  // désignations" plutôt qu'une page d'erreur.
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from("designations")
      .select("*")
      .eq("id", "current")
      .maybeSingle();

    if (error || !data) return null;
    const sections = data.sections as { adultes: DesignationsData["adultes"]; jeunes: DesignationsData["jeunes"] };
    return {
      weekLabel: data.week_label,
      updatedAt: data.updated_at,
      adultes: sections.adultes ?? [],
      jeunes: sections.jeunes ?? [],
    };
  } catch {
    return null;
  }
}

// ---------- Vue responsable ----------

export async function getResponsableOverview() {
  const supabase = getSupabase();

  const [{ data: referees }, { data: progress }, { data: quizResults }, { data: evaluations }] = await Promise.all([
    supabase.from("referees").select("*").order("created_at", { ascending: false }),
    supabase.from("progress").select("*"),
    supabase.from("quiz_results").select("*"),
    supabase.from("evaluations").select("*").order("match_date", { ascending: false }),
  ]);

  const nameById = new Map((referees ?? []).map((r) => [r.id, r.name]));

  return {
    referees: referees ?? [],
    progress: progress ?? [],
    quizResults: quizResults ?? [],
    evaluations: (evaluations ?? []).map((e) =>
      mapDbEvaluation(e as EvaluationDbRow, nameById.get((e as EvaluationDbRow).referee_id ?? "") ?? "Arbitre supprimé")
    ),
  };
}

// ---------- "Quizz" obligatoires (indépendants des modules de formation) ----------

interface StandaloneQuizDbRow {
  id: string;
  theme: string;
  title: string;
  description: string | null;
  published: boolean;
  questions: QuizQuestion[];
  created_at: string;
}

function mapStandaloneQuiz(row: StandaloneQuizDbRow): StandaloneQuiz {
  return {
    id: row.id,
    theme: row.theme,
    title: row.title,
    description: row.description ?? "",
    published: row.published,
    questions: row.questions ?? [],
    createdAt: row.created_at,
  };
}

export interface SaveStandaloneQuizInput {
  theme: string;
  title: string;
  description: string;
  questions: QuizQuestion[];
}

export async function createStandaloneQuiz(input: SaveStandaloneQuizInput) {
  const authorized = await isResponsable();
  if (!authorized) return { ok: false as const, error: "Non autorisé." };
  if (!input.title.trim()) return { ok: false as const, error: "Le titre est obligatoire." };
  if (input.questions.length === 0) return { ok: false as const, error: "Ajoutez au moins une question." };

  const supabase = getSupabase();
  const { error } = await supabase.from("standalone_quizzes").insert({
    theme: input.theme.trim(),
    title: input.title.trim(),
    description: input.description.trim(),
    questions: input.questions,
    published: false,
  });
  if (error) return { ok: false as const, error: error.message };
  return { ok: true as const };
}

export async function updateStandaloneQuiz(quizId: string, input: SaveStandaloneQuizInput) {
  const authorized = await isResponsable();
  if (!authorized) return { ok: false as const, error: "Non autorisé." };
  if (!input.title.trim()) return { ok: false as const, error: "Le titre est obligatoire." };
  if (input.questions.length === 0) return { ok: false as const, error: "Ajoutez au moins une question." };

  const supabase = getSupabase();
  const { error } = await supabase
    .from("standalone_quizzes")
    .update({
      theme: input.theme.trim(),
      title: input.title.trim(),
      description: input.description.trim(),
      questions: input.questions,
    })
    .eq("id", quizId);
  if (error) return { ok: false as const, error: error.message };
  return { ok: true as const };
}

export async function toggleStandaloneQuizPublished(quizId: string, published: boolean) {
  const authorized = await isResponsable();
  if (!authorized) return { ok: false as const, error: "Non autorisé." };
  const supabase = getSupabase();
  const { error } = await supabase.from("standalone_quizzes").update({ published }).eq("id", quizId);
  if (error) return { ok: false as const, error: error.message };
  return { ok: true as const };
}

export async function deleteStandaloneQuiz(quizId: string) {
  const authorized = await isResponsable();
  if (!authorized) return { ok: false as const, error: "Non autorisé." };
  const supabase = getSupabase();
  const { error } = await supabase.from("standalone_quizzes").delete().eq("id", quizId);
  if (error) return { ok: false as const, error: error.message };
  return { ok: true as const };
}

export async function getAllStandaloneQuizzesAdmin(): Promise<StandaloneQuiz[]> {
  const authorized = await isResponsable();
  if (!authorized) return [];
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from("standalone_quizzes")
    .select("*")
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return data.map((row) => mapStandaloneQuiz(row as StandaloneQuizDbRow));
}

export async function getPublishedQuizzes(): Promise<StandaloneQuiz[]> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from("standalone_quizzes")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: true });
  if (error || !data) return [];
  return data.map((row) => mapStandaloneQuiz(row as StandaloneQuizDbRow));
}

export async function getPublishedQuizById(quizId: string): Promise<StandaloneQuiz | null> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from("standalone_quizzes")
    .select("*")
    .eq("id", quizId)
    .eq("published", true)
    .maybeSingle();
  if (error || !data) return null;
  return mapStandaloneQuiz(data as StandaloneQuizDbRow);
}

export async function recordStandaloneQuizResult(quizId: string, score: number, total: number) {
  const referee = await getCurrentReferee();
  if (!referee) return { ok: false as const, error: "Non connecté." };
  const supabase = getSupabase();
  const { error } = await supabase.from("standalone_quiz_results").insert({
    referee_id: referee.id,
    quiz_id: quizId,
    score,
    total,
  });
  if (error) return { ok: false as const, error: error.message };
  return { ok: true as const };
}

export async function getMyStandaloneQuizResults() {
  const referee = await getCurrentReferee();
  if (!referee) return [];
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from("standalone_quiz_results")
    .select("*")
    .eq("referee_id", referee.id)
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return data as { id: string; quiz_id: string; score: number; total: number; created_at: string }[];
}

// ---------- Vidéos explicatives des modules de formation (YouTube / Vimeo) ----------

interface ThemeVideoDbRow {
  id: string;
  theme_slug: string;
  url: string;
  title: string;
  description: string | null;
  created_at: string;
}

function mapThemeVideo(row: ThemeVideoDbRow): ThemeVideo {
  return {
    id: row.id,
    themeSlug: row.theme_slug,
    url: row.url,
    title: row.title,
    description: row.description ?? "",
  };
}

export interface SaveThemeVideoInput {
  themeSlug: string;
  url: string;
  title: string;
  description: string;
}

export async function createThemeVideo(input: SaveThemeVideoInput) {
  const authorized = await isResponsable();
  if (!authorized) return { ok: false as const, error: "Non autorisé." };
  if (!input.themeSlug) return { ok: false as const, error: "Choisissez un thème." };
  if (!input.url.trim()) return { ok: false as const, error: "Le lien de la vidéo est obligatoire." };
  if (!input.title.trim()) return { ok: false as const, error: "Le titre est obligatoire." };

  const supabase = getSupabase();
  const { error } = await supabase.from("theme_videos").insert({
    theme_slug: input.themeSlug,
    url: input.url.trim(),
    title: input.title.trim(),
    description: input.description.trim(),
  });
  if (error) return { ok: false as const, error: error.message };
  return { ok: true as const };
}

export async function deleteThemeVideo(videoId: string) {
  const authorized = await isResponsable();
  if (!authorized) return { ok: false as const, error: "Non autorisé." };
  const supabase = getSupabase();
  const { error } = await supabase.from("theme_videos").delete().eq("id", videoId);
  if (error) return { ok: false as const, error: error.message };
  return { ok: true as const };
}

export async function getAllThemeVideosAdmin(): Promise<ThemeVideo[]> {
  const authorized = await isResponsable();
  if (!authorized) return [];
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from("theme_videos")
    .select("*")
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return data.map((row) => mapThemeVideo(row as ThemeVideoDbRow));
}

export async function getThemeVideos(themeSlug: string): Promise<ThemeVideo[]> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from("theme_videos")
    .select("*")
    .eq("theme_slug", themeSlug)
    .order("created_at", { ascending: true });
  if (error || !data) return [];
  return data.map((row) => mapThemeVideo(row as ThemeVideoDbRow));
}

// ---------- Images envoyées par le responsable, insérées dans un chapitre précis ----------

const COURSE_IMAGES_BUCKET = "course-images";
const MAX_COURSE_IMAGE_BYTES = 4 * 1024 * 1024; // 4 Mo (marge sous la limite Vercel par défaut)

interface CourseImageDbRow {
  id: string;
  theme_slug: string;
  chapter_id: string;
  storage_path: string;
  url: string;
  caption: string | null;
  created_at: string;
}

function mapCourseImage(row: CourseImageDbRow): CourseImage {
  return {
    id: row.id,
    themeSlug: row.theme_slug,
    chapterId: row.chapter_id,
    url: row.url,
    caption: row.caption ?? "",
  };
}

export async function uploadCourseImage(formData: FormData) {
  const authorized = await isResponsable();
  if (!authorized) return { ok: false as const, error: "Non autorisé." };

  const themeSlug = String(formData.get("themeSlug") ?? "");
  const chapterId = String(formData.get("chapterId") ?? "");
  const caption = String(formData.get("caption") ?? "");
  const file = formData.get("file");

  if (!themeSlug || !chapterId) {
    return { ok: false as const, error: "Choisissez un thème et un chapitre." };
  }
  if (!(file instanceof File)) {
    return { ok: false as const, error: "Aucune image reçue." };
  }
  if (!file.type.startsWith("image/")) {
    return { ok: false as const, error: "Le fichier doit être une image (JPEG, PNG, WebP...)." };
  }
  if (file.size > MAX_COURSE_IMAGE_BYTES) {
    return { ok: false as const, error: "L'image est trop lourde (4 Mo maximum). Compressez-la puis réessayez." };
  }

  const supabase = getSupabase();
  const ext = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
  const path = `${themeSlug}/${chapterId}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const arrayBuffer = await file.arrayBuffer();
  const { error: uploadError } = await supabase.storage
    .from(COURSE_IMAGES_BUCKET)
    .upload(path, Buffer.from(arrayBuffer), { contentType: file.type, upsert: false });
  if (uploadError) {
    return {
      ok: false as const,
      error: `Échec de l'envoi (${uploadError.message}). Vérifiez que le bucket "course-images" existe bien dans Supabase Storage.`,
    };
  }

  const { data: publicUrlData } = supabase.storage.from(COURSE_IMAGES_BUCKET).getPublicUrl(path);

  const { error: insertError } = await supabase.from("theme_images").insert({
    theme_slug: themeSlug,
    chapter_id: chapterId,
    storage_path: path,
    url: publicUrlData.publicUrl,
    caption: caption.trim(),
  });
  if (insertError) return { ok: false as const, error: insertError.message };
  return { ok: true as const };
}

export async function deleteCourseImage(imageId: string) {
  const authorized = await isResponsable();
  if (!authorized) return { ok: false as const, error: "Non autorisé." };
  const supabase = getSupabase();

  const { data: row } = await supabase
    .from("theme_images")
    .select("storage_path")
    .eq("id", imageId)
    .maybeSingle();

  const { error } = await supabase.from("theme_images").delete().eq("id", imageId);
  if (error) return { ok: false as const, error: error.message };

  if (row?.storage_path) {
    await supabase.storage.from(COURSE_IMAGES_BUCKET).remove([row.storage_path as string]);
  }
  return { ok: true as const };
}

export async function getAllCourseImagesAdmin(): Promise<CourseImage[]> {
  try {
    const authorized = await isResponsable();
    if (!authorized) return [];
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from("theme_images")
      .select("*")
      .order("created_at", { ascending: false });
    if (error || !data) return [];
    return data.map((row) => mapCourseImage(row as CourseImageDbRow));
  } catch {
    return [];
  }
}

export async function getCourseImagesForTheme(themeSlug: string): Promise<CourseImage[]> {
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from("theme_images")
      .select("*")
      .eq("theme_slug", themeSlug)
      .order("created_at", { ascending: true });
    if (error || !data) return [];
    return data.map((row) => mapCourseImage(row as CourseImageDbRow));
  } catch {
    return [];
  }
}

// ---------- Visibilité de la formation, module par module ----------
// Permet au responsable de continuer à modifier le contenu module par module sans que les
// visiteurs ne voient une version en cours de finalisation : tant qu'un thème n'est pas publié,
// /formation (liste) le masque de la liste et /formation/[slug] affiche une page "en préparation"
// à tout le monde SAUF au responsable connecté (qui voit un aperçu complet avec un bandeau).
// Chaque thème a son propre état, géré indépendamment depuis l'espace responsable.
interface ThemeVisibilityDbRow {
  theme_slug: string;
  published: boolean;
}

export async function getAllThemeVisibility(): Promise<Record<string, boolean>> {
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase.from("theme_visibility").select("theme_slug, published");
    // Si la table n'existe pas encore (migration SQL pas encore exécutée) ou en cas d'erreur,
    // on ne bloque personne : tous les modules restent visibles comme avant cette fonctionnalité.
    if (error || !data) return {};
    const map: Record<string, boolean> = {};
    for (const row of data as ThemeVisibilityDbRow[]) {
      map[row.theme_slug] = Boolean(row.published);
    }
    return map;
  } catch {
    return {};
  }
}

export async function isThemePublished(themeSlug: string): Promise<boolean> {
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from("theme_visibility")
      .select("published")
      .eq("theme_slug", themeSlug)
      .maybeSingle();
    // Pas de ligne pour ce thème ou table absente -> visible par défaut (comportement d'origine).
    if (error || !data) return true;
    return Boolean(data.published);
  } catch {
    return true;
  }
}

export async function setThemePublished(themeSlug: string, published: boolean) {
  const authorized = await isResponsable();
  if (!authorized) return { ok: false as const, error: "Non autorisé." };
  const supabase = getSupabase();
  const { error } = await supabase
    .from("theme_visibility")
    .upsert({ theme_slug: themeSlug, published, updated_at: new Date().toISOString() });
  if (error) return { ok: false as const, error: error.message };
  return { ok: true as const };
}

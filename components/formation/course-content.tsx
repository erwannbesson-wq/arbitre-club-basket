"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { CheckCircle2, Circle, Lightbulb, ListChecks, HelpCircle, Sparkles, PlayCircle } from "lucide-react";
import { Theme, ThemeVideo, CourseImage } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { markChapterReadDb, getChaptersReadForTheme, getThemeVideos, getCourseImagesForTheme } from "@/lib/actions";
import { cn } from "@/lib/utils";
import { getVideoEmbedUrl } from "@/lib/video-embed";

export function CourseContent({ theme }: { theme: Theme }) {
  const [readChapters, setReadChapters] = useState<string[]>([]);
  const [videos, setVideos] = useState<ThemeVideo[]>([]);
  const [courseImages, setCourseImages] = useState<CourseImage[]>([]);

  useEffect(() => {
    getChaptersReadForTheme(theme.slug)
      .then(setReadChapters)
      .catch(() => setReadChapters([]));
    getThemeVideos(theme.slug)
      .then(setVideos)
      .catch(() => setVideos([]));
    getCourseImagesForTheme(theme.slug)
      .then(setCourseImages)
      .catch(() => setCourseImages([]));
  }, [theme.slug]);

  function toggleRead(chapterId: string) {
    setReadChapters((prev) => (prev.includes(chapterId) ? prev : [...prev, chapterId]));
    markChapterReadDb(theme.slug, chapterId).catch(() => {});
  }

  return (
    <div className="space-y-16">
      {/* Objectifs */}
      <section id="objectifs">
        <h2 className="text-2xl font-black text-secondary mb-4 flex items-center gap-2">
          <ListChecks className="h-6 w-6 text-primary" /> Objectifs pédagogiques
        </h2>
        <ul className="grid sm:grid-cols-2 gap-3">
          {theme.objectives.map((o) => (
            <li key={o} className="flex items-start gap-2 rounded-xl bg-surface p-4 text-sm text-secondary">
              <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
              {o}
            </li>
          ))}
        </ul>
      </section>

      {/* Vidéos explicatives */}
      {videos.length > 0 && (
        <section id="videos">
          <h2 className="text-2xl font-black text-secondary mb-4 flex items-center gap-2">
            <PlayCircle className="h-6 w-6 text-primary" /> Vidéos explicatives
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {videos.map((v, i) => {
              const embedUrl = getVideoEmbedUrl(v.url);
              return (
                <div key={i} className="rounded-2xl border border-border overflow-hidden bg-white">
                  {embedUrl ? (
                    <div className="aspect-video">
                      <iframe
                        src={embedUrl}
                        title={v.title}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  ) : (
                    <div className="aspect-video flex items-center justify-center bg-surface text-sm text-slate-500 p-4 text-center">
                      Lien vidéo non reconnu : vérifiez l&apos;URL YouTube ou Vimeo.
                    </div>
                  )}
                  <div className="p-4">
                    <p className="font-semibold text-secondary text-sm">{v.title}</p>
                    {v.description && <p className="text-xs text-slate-500 mt-1">{v.description}</p>}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Sommaire */}
      <section id="sommaire">
        <h2 className="text-2xl font-black text-secondary mb-4">Sommaire du module</h2>
        <ol className="space-y-2">
          {theme.summary.map((s) => (
            <li key={s} className="text-slate-600 text-sm">
              {s}
            </li>
          ))}
        </ol>
      </section>

      {/* Chapitres */}
      <section id="chapitres" className="space-y-10">
        <h2 className="text-2xl font-black text-secondary">Chapitres</h2>
        {theme.chapters.map((chapter) => {
          const isRead = readChapters.includes(chapter.id);
          const chapterCourseImages = courseImages.filter((img) => img.chapterId === chapter.id);
          return (
            <div key={chapter.id} className="prose-course rounded-2xl border border-border p-6 md:p-8">
              <div className="flex items-start justify-between gap-4 mb-2">
                <h3 className="!mt-0">{chapter.title}</h3>
                <button
                  onClick={() => toggleRead(chapter.id)}
                  className={cn(
                    "flex items-center gap-1.5 shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition-colors",
                    isRead ? "bg-green-100 text-green-800" : "bg-surface text-slate-500 hover:bg-orange-50"
                  )}
                >
                  {isRead ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Circle className="h-3.5 w-3.5" />}
                  {isRead ? "Chapitre lu" : "Marquer comme lu"}
                </button>
              </div>
              {chapter.content.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {chapter.newRuleBoxes && chapter.newRuleBoxes.length > 0 && (
                <div className="not-prose space-y-4 mt-4">
                  {chapter.newRuleBoxes.map((nr, i) => (
                    <div key={i} className="rounded-xl border-l-4 border-blue-600 bg-blue-50 p-4">
                      <div className="flex items-center gap-2 mb-1">
                        <Sparkles className="h-4 w-4 text-blue-700 shrink-0" />
                        <p className="font-bold text-blue-800 text-sm">
                          Nouvelle règle — applicable à partir du 1er octobre 2026 ({nr.article})
                        </p>
                      </div>
                      <p className="text-xs italic text-slate-500 mb-2">{nr.motif}</p>
                      <ul className="space-y-1.5">
                        {nr.points.map((pt, j) => (
                          <li key={j} className="text-sm text-slate-700 flex gap-2">
                            <span className="text-blue-600 shrink-0">•</span>
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
              {chapter.images && chapter.images.length > 0 && (
                <div className="not-prose grid sm:grid-cols-2 gap-4 mt-4">
                  {chapter.images.map((img, i) => (
                    <figure key={i} className="rounded-xl border border-border overflow-hidden bg-white">
                      <Image
                        src={img.src}
                        alt={img.caption}
                        width={800}
                        height={1130}
                        className="w-full h-auto"
                      />
                      <figcaption className="text-xs text-slate-500 p-3 border-t border-border">
                        {img.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}
              {chapterCourseImages.length > 0 && (
                <div className="not-prose grid sm:grid-cols-2 gap-4 mt-4">
                  {chapterCourseImages.map((img) => (
                    <figure key={img.id} className="rounded-xl border border-border overflow-hidden bg-white">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={img.url} alt={img.caption || "Image du cours"} className="w-full h-auto" />
                      {img.caption && (
                        <figcaption className="text-xs text-slate-500 p-3 border-t border-border">
                          {img.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              )}
              {chapter.retainBox && (
                <div className="not-prose rounded-xl border-l-4 border-primary bg-orange-50 p-4 mt-4 flex gap-3">
                  <Lightbulb className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-primary-dark text-sm mb-1">{chapter.retainBox.title}</p>
                    <p className="text-sm text-slate-700">{chapter.retainBox.content}</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* Cas pratiques */}
      <section id="cas-pratiques">
        <h2 className="text-2xl font-black text-secondary mb-6">Cas pratiques</h2>
        <div className="grid md:grid-cols-1 gap-6">
          {theme.caseStudies.map((cs) => (
            <Card key={cs.title}>
              <CardContent className="p-6">
                <h3 className="font-bold text-secondary mb-3">{cs.title}</h3>
                <p className="text-sm text-slate-600 mb-3">
                  <span className="font-semibold text-secondary">Situation : </span>
                  {cs.situation}
                </p>
                <p className="text-sm text-slate-600 mb-3">
                  <span className="font-semibold text-secondary">Analyse : </span>
                  {cs.analysis}
                </p>
                <p className="text-sm text-primary-dark bg-orange-50 rounded-lg p-3">
                  <span className="font-semibold">Décision de l'arbitre : </span>
                  {cs.decision}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Exercices */}
      <section id="exercices">
        <h2 className="text-2xl font-black text-secondary mb-6 flex items-center gap-2">
          <HelpCircle className="h-6 w-6 text-primary" /> Exercices d'application
        </h2>
        <div className="space-y-4">
          {theme.exercises.map((ex, i) => (
            <details key={i} className="rounded-xl border border-border p-4 group">
              <summary className="cursor-pointer font-semibold text-secondary text-sm list-none flex items-center justify-between">
                {ex.question}
                <span className="text-primary text-xs font-bold ml-4 shrink-0">Voir la réponse</span>
              </summary>
              <p className="text-sm text-slate-600 mt-3 pt-3 border-t border-border">{ex.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Questions de réflexion */}
      <section id="reflexion">
        <h2 className="text-2xl font-black text-secondary mb-6">Questions de réflexion</h2>
        <div className="space-y-4">
          {theme.reflectionQuestions.map((rq, i) => (
            <div key={i} className="rounded-xl bg-secondary text-white p-5">
              <p className="font-semibold mb-2">{rq.question}</p>
              <p className="text-sm text-slate-300">{rq.guidance}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Résumé final */}
      <section id="resume" className="rounded-2xl bg-orange-50 p-6 md:p-8">
        <h2 className="text-2xl font-black text-secondary mb-4">Résumé final</h2>
        <ul className="space-y-2">
          {theme.finalSummary.map((s, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
              <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
              {s}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

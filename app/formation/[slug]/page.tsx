import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import * as Icons from "lucide-react";
import { Clock, ArrowLeft, ArrowRight } from "lucide-react";
import { themes, getThemeBySlug } from "@/lib/data/themes";
import { getQuizBySlug } from "@/lib/data/quizzes";
import { CourseContent } from "@/components/formation/course-content";
import { QuizEngine } from "@/components/formation/quiz-engine";
import { Badge } from "@/components/ui/badge";
import { getFormationPublished, isResponsable } from "@/lib/actions";
import { FormationComingSoon } from "@/components/formation/formation-coming-soon";
import { FormationPreviewBanner } from "@/components/formation/formation-preview-banner";

// Rendu dynamique côté serveur à chaque requête (et non plus pré-généré au build) : c'est
// nécessaire pour vérifier à chaque visite si la formation est publiée ou encore masquée
// (voir lib/actions.ts -> getFormationPublished), sans avoir besoin de redéployer le site
// quand le responsable publie ou masque le contenu.
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const theme = getThemeBySlug(slug);
  if (!theme) return {};
  return {
    title: `${theme.title} — Thème ${theme.number}`,
    description: theme.intro.slice(0, 155),
  };
}

export default async function ThemePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const theme = getThemeBySlug(slug);
  if (!theme) notFound();

  const [published, admin] = await Promise.all([getFormationPublished(), isResponsable()]);
  if (!published && !admin) {
    return <FormationComingSoon />;
  }

  const quiz = getQuizBySlug(theme.slug);
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[theme.icon] ?? Icons.BookOpen;
  const idx = themes.findIndex((t) => t.slug === theme.slug);
  const prevTheme = themes[idx - 1];
  const nextTheme = themes[idx + 1];

  return (
    <div>
      {!published && admin && <FormationPreviewBanner />}
      <div className={`bg-gradient-to-br ${theme.color} text-white`}>
        <div className="container-page py-14">
          <Link href="/formation" className="inline-flex items-center gap-1 text-sm text-white/80 hover:text-white mb-6">
            <ArrowLeft className="h-4 w-4" /> Tous les modules
          </Link>
          <div className="flex items-start gap-4">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/15">
              <Icon className="h-8 w-8" />
            </span>
            <div>
              <p className="text-sm font-bold text-white/80 mb-1">THÈME {theme.number}</p>
              <h1 className="text-3xl md:text-4xl font-black mb-3">{theme.title}</h1>
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="outline" className="border-white/40 text-white">{theme.level}</Badge>
                <span className="flex items-center gap-1 text-sm text-white/80">
                  <Clock className="h-4 w-4" /> {theme.duration}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-page py-14">
        <div className="max-w-3xl mb-14">
          <h2 className="text-2xl font-black text-secondary mb-4">Introduction</h2>
          <p className="text-slate-600 leading-relaxed text-[15px]">{theme.intro}</p>
        </div>

        <CourseContent theme={theme} />

        <div className="mt-16 max-w-3xl">
          <h2 className="text-2xl font-black text-secondary mb-6">Quiz du module</h2>
          <QuizEngine themeSlug={theme.slug} questions={quiz} />
        </div>

        <div className="mt-16 flex flex-col sm:flex-row items-stretch gap-4">
          {prevTheme ? (
            <Link
              href={`/formation/${prevTheme.slug}`}
              className="flex-1 rounded-xl border border-border p-4 hover:border-primary transition-colors"
            >
              <p className="text-xs text-slate-500 mb-1">Thème précédent</p>
              <p className="font-semibold text-secondary flex items-center gap-1">
                <ArrowLeft className="h-4 w-4" /> {prevTheme.shortTitle}
              </p>
            </Link>
          ) : (
            <div className="flex-1" />
          )}
          {nextTheme ? (
            <Link
              href={`/formation/${nextTheme.slug}`}
              className="flex-1 rounded-xl border border-border p-4 text-right hover:border-primary transition-colors"
            >
              <p className="text-xs text-slate-500 mb-1">Thème suivant</p>
              <p className="font-semibold text-secondary flex items-center justify-end gap-1">
                {nextTheme.shortTitle} <ArrowRight className="h-4 w-4" />
              </p>
            </Link>
          ) : (
            <Link
              href="/espace-arbitre"
              className="flex-1 rounded-xl bg-primary text-white p-4 text-right hover:bg-primary-dark transition-colors"
            >
              <p className="text-xs text-white/80 mb-1">Formation terminée</p>
              <p className="font-semibold flex items-center justify-end gap-1">
                Voir mon tableau de bord <ArrowRight className="h-4 w-4" />
              </p>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

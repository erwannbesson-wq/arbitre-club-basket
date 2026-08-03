import type { Metadata } from "next";
import Link from "next/link";
import * as Icons from "lucide-react";
import { ArrowRight, Clock } from "lucide-react";
import { themes } from "@/lib/data/themes";
import { Badge } from "@/components/ui/badge";
import { getAllThemeVisibility, isResponsable } from "@/lib/actions";
import { FormationComingSoon } from "@/components/formation/formation-coming-soon";

export const metadata: Metadata = {
  title: "Formation à l'arbitrage — 6 modules complets",
  description:
    "Découvrez les 6 modules de formation à l'arbitrage du basket-ball : règles fondamentales, placement, violations et fautes, communication, gestion des matchs, éthique.",
};

export const dynamic = "force-dynamic";

export default async function FormationPage() {
  const [visibility, admin] = await Promise.all([getAllThemeVisibility(), isResponsable()]);
  // Pas de ligne pour un thème (ou table pas encore créée) -> visible par défaut.
  const isPublished = (slug: string) => visibility[slug] ?? true;
  const visibleThemes = admin ? themes : themes.filter((t) => isPublished(t.slug));

  if (!admin && visibleThemes.length === 0) {
    return <FormationComingSoon />;
  }

  return (
    <div className="container-page py-16">
      <div className="max-w-2xl mb-14">
        <span className="text-primary font-bold text-sm uppercase tracking-wide">Formation</span>
        <h1 className="text-4xl font-black text-secondary mt-2 mb-4">Les 6 modules de formation</h1>
        <p className="text-slate-600 leading-relaxed">
          Chaque module constitue un véritable cours : introduction, objectifs pédagogiques, chapitres
          détaillés, cas pratiques, exercices, quiz interactif de 20 questions et résumé final. Suivez le
          parcours dans l'ordre ou choisissez le thème qui vous intéresse.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {visibleThemes.map((t) => {
          const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[t.icon] ?? Icons.BookOpen;
          const published = isPublished(t.slug);
          return (
            <Link
              key={t.slug}
              href={`/formation/${t.slug}`}
              className="group rounded-2xl border border-border p-6 hover:shadow-xl transition-all flex gap-5"
            >
              <span
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${t.color} text-white`}
              >
                <Icon className="h-7 w-7" />
              </span>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <p className="text-xs font-bold text-primary">THÈME {t.number}</p>
                  <Badge variant="outline">{t.level}</Badge>
                  {admin && !published && <Badge variant="warning">Masqué</Badge>}
                </div>
                <h2 className="font-bold text-secondary text-lg mb-2 group-hover:text-primary transition-colors">
                  {t.title}
                </h2>
                <p className="text-sm text-slate-600 mb-3 line-clamp-2">{t.intro}</p>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {t.duration}
                  </span>
                  <span className="flex items-center gap-1 font-semibold text-primary">
                    Commencer <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

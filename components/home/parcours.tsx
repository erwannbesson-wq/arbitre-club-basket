import Link from "next/link";
import * as Icons from "lucide-react";
import { ArrowRight } from "lucide-react";
import { themes } from "@/lib/data/themes";
import { Badge } from "@/components/ui/badge";

export function Parcours() {
  return (
    <section className="py-20 bg-surface">
      <div className="container-page">
        <div className="max-w-2xl mb-14">
          <span className="text-primary font-bold text-sm uppercase tracking-wide">Parcours de formation</span>
          <h2 className="text-3xl md:text-4xl font-black text-secondary mt-2 mb-4">
            6 thèmes, du terrain à l'éthique de l'arbitre
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Un parcours progressif conçu pour couvrir l'intégralité des compétences d'un arbitre de club :
            règles, placement, sanctions, communication, gestion de match et posture éthique.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {themes.map((t) => {
            const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[t.icon] ?? Icons.BookOpen;
            return (
              <Link
                key={t.slug}
                href={`/formation/${t.slug}`}
                className="group rounded-2xl bg-white border border-border p-6 hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${t.color} text-white`}>
                    <Icon className="h-6 w-6" />
                  </span>
                  <Badge variant="outline">{t.level}</Badge>
                </div>
                <p className="text-xs font-bold text-primary mb-1">THÈME {t.number}</p>
                <h3 className="font-bold text-secondary text-lg mb-2 group-hover:text-primary transition-colors">
                  {t.title}
                </h3>
                <p className="text-sm text-slate-600 mb-4 line-clamp-2">{t.intro}</p>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{t.duration}</span>
                  <span className="flex items-center gap-1 font-semibold text-primary">
                    Découvrir <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

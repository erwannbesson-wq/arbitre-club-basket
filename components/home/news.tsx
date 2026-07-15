import { news } from "@/lib/data/site-data";
import { Badge } from "@/components/ui/badge";
import { CalendarDays } from "lucide-react";

export function News() {
  return (
    <section className="py-20 bg-white">
      <div className="container-page">
        <div className="max-w-2xl mb-14">
          <span className="text-primary font-bold text-sm uppercase tracking-wide">Actualités</span>
          <h2 className="text-3xl md:text-4xl font-black text-secondary mt-2">
            Les dernières nouvelles du club et de l'arbitrage
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {news.map((n) => (
            <article key={n.title} className="rounded-2xl border border-border p-6 hover:shadow-lg transition-shadow">
              <Badge variant="surface" className="mb-4">{n.category}</Badge>
              <h3 className="font-bold text-secondary mb-2 leading-snug">{n.title}</h3>
              <p className="text-sm text-slate-600 mb-4 leading-relaxed">{n.excerpt}</p>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <CalendarDays className="h-3.5 w-3.5" />
                {new Date(n.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

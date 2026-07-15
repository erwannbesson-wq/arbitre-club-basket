import { testimonials } from "@/lib/data/site-data";
import { Quote } from "lucide-react";

export function Testimonials() {
  return (
    <section className="py-20 bg-surface">
      <div className="container-page">
        <div className="max-w-2xl mb-14">
          <span className="text-primary font-bold text-sm uppercase tracking-wide">Témoignages</span>
          <h2 className="text-3xl md:text-4xl font-black text-secondary mt-2">
            Ce que disent les arbitres du club
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="rounded-2xl bg-white border border-border p-6">
              <Quote className="h-8 w-8 text-primary-light mb-4" />
              <p className="text-secondary leading-relaxed mb-6">« {t.quote} »</p>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-secondary text-sm">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role} — {t.club}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

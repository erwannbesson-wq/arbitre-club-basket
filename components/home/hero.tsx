import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-secondary text-white">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, white 1px, transparent 1px), radial-gradient(circle at 80% 60%, white 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-primary/30 blur-3xl" />
      <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />

      <div className="container-page relative py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-primary-light mb-6">
            Plateforme pédagogique officielle du club
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-6">
            Formez des arbitres <span className="text-primary">rigoureux</span>, confiants et respectés
          </h1>
          <p className="text-lg text-slate-200 leading-relaxed mb-8 max-w-xl">
            Une vraie plateforme de formation à l'arbitrage du basket-ball : cours complets, cas pratiques,
            quiz interactifs et outil d'évaluation professionnel, pensée pour les arbitres de club, du
            débutant au confirmé.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild size="lg">
              <Link href="/formation">
                Commencer la formation <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/40 text-white hover:bg-white hover:text-secondary">
              <Link href="/evaluation">
                <PlayCircle className="h-4 w-4" /> Découvrir l'évaluation
              </Link>
            </Button>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-2xl bg-white/5 border border-white/10 p-6 backdrop-blur">
            <div className="grid grid-cols-2 gap-4">
              {[
                { n: "01", t: "Règles fondamentales" },
                { n: "02", t: "Placement & mécanique" },
                { n: "03", t: "Violations & fautes" },
                { n: "04", t: "Communication" },
                { n: "05", t: "Gestion des matchs" },
                { n: "06", t: "Éthique & posture" },
              ].map((item) => (
                <div key={item.n} className="rounded-xl bg-white/10 p-4 hover:bg-white/20 transition-colors">
                  <span className="text-primary font-black text-2xl">{item.n}</span>
                  <p className="text-sm mt-1 font-semibold">{item.t}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

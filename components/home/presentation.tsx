import { BookOpenCheck, ClipboardCheck, LineChart, Users2 } from "lucide-react";

const features = [
  {
    icon: BookOpenCheck,
    title: "Des cours complets, pas des fiches résumées",
    text: "Chaque thème couvre plusieurs heures de contenu : chapitres détaillés, cas pratiques réels, encadrés à retenir et exercices de réflexion.",
  },
  {
    icon: ClipboardCheck,
    title: "Quiz interactifs avec correction détaillée",
    text: "120 questions réparties sur 6 modules, avec correction pédagogique immédiate et score final pour valider vos acquis.",
  },
  {
    icon: LineChart,
    title: "Suivi de progression et certificat",
    text: "Un tableau de bord personnel affiche vos modules terminés, vos scores, et délivre un certificat de réussite.",
  },
  {
    icon: Users2,
    title: "Un outil d'évaluation professionnel",
    text: "12 critères notés de 1 à 10, note globale automatique, rapport PDF exportable et historique de progression.",
  },
];

export function Presentation() {
  return (
    <section className="py-20 bg-white">
      <div className="container-page">
        <div className="max-w-2xl mb-14">
          <span className="text-primary font-bold text-sm uppercase tracking-wide">La plateforme</span>
          <h2 className="text-3xl md:text-4xl font-black text-secondary mt-2 mb-4">
            Une véritable plateforme pédagogique, pas une vitrine
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Conçue avec des arbitres et formateurs de club, ArbitreClub Basket réunit en un seul endroit tout
            ce dont un arbitre a besoin pour se former, s'entraîner et progresser, du premier sifflet en
            école d'arbitrage jusqu'aux compétitions régionales.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl border border-border p-6 hover:shadow-lg transition-shadow">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-primary mb-4">
                <f.icon className="h-6 w-6" />
              </span>
              <h3 className="font-bold text-secondary mb-2">{f.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

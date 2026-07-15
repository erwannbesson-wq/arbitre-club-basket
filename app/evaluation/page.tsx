import type { Metadata } from "next";
import { EvaluationClient } from "@/components/evaluation/evaluation-client";
import { ResponsableLoginForm } from "@/components/responsable/responsable-login-form";
import { isResponsable, getAllReferees } from "@/lib/actions";

export const metadata: Metadata = {
  title: "Évaluation des arbitres",
  description:
    "Fiche d'évaluation par match : 24 critères en 4 familles (administratif, contacts/fautes, violations, mécanique d'arbitrage), score total et note globale automatiques, export PDF.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function EvaluationPage() {
  const authorized = await isResponsable();
  const referees = authorized ? await getAllReferees() : [];

  return (
    <div className="container-page py-16">
      <div className="max-w-2xl mb-12">
        <span className="text-primary font-bold text-sm uppercase tracking-wide">Évaluation</span>
        <h1 className="text-4xl font-black text-secondary mt-2 mb-4">Fiche d&apos;évaluation par match</h1>
        <p className="text-slate-600 leading-relaxed">
          Réservé au responsable du club. La fiche officielle du club : 24 critères répartis en 4 familles
          (administratif, jugement des contacts et fautes, jugement des violations, mécanique d&apos;arbitrage
          — attitude — communication), notés Très Bien / Satisfaisant / Insatisfaisant / Non noté. Le score
          total, la note globale et la mention sont calculés automatiquement, et chaque arbitre retrouve
          uniquement ses propres évaluations dans son espace personnel.
        </p>
      </div>

      {authorized ? <EvaluationClient referees={referees} /> : <ResponsableLoginForm />}
    </div>
  );
}

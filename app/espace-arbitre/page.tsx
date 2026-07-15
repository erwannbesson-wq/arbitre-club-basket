import type { Metadata } from "next";
import { getRefereeSpaceData } from "@/lib/actions";
import { RefereeLoginForm } from "@/components/dashboard/referee-login-form";
import { RefereeSpace } from "@/components/dashboard/referee-space";

export const metadata: Metadata = {
  title: "Mon espace arbitre",
  description: "Suivez votre progression de formation, vos scores aux quiz et votre certificat de réussite.",
};

export const dynamic = "force-dynamic";

export default async function EspaceArbitrePage() {
  const data = await getRefereeSpaceData();

  return (
    <div className="container-page py-16">
      <div className="max-w-2xl mb-10">
        <span className="text-primary font-bold text-sm uppercase tracking-wide">Mon espace</span>
        <h1 className="text-4xl font-black text-secondary mt-2 mb-4">Espace arbitre</h1>
        <p className="text-slate-600 leading-relaxed">
          Retrouvez votre progression sur les 6 modules de formation, vos scores aux quiz, vos évaluations
          reçues, et votre certificat de réussite — accessible depuis n'importe quel appareil.
        </p>
      </div>

      {data ? <RefereeSpace data={data} /> : <RefereeLoginForm />}
    </div>
  );
}

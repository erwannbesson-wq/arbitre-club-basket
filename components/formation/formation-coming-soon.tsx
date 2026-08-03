import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FormationComingSoon() {
  return (
    <div className="container-page py-24">
      <div className="max-w-xl mx-auto text-center">
        <span className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-primary">
          <GraduationCap className="h-8 w-8" />
        </span>
        <h1 className="text-3xl font-black text-secondary mb-4">Formation en préparation</h1>
        <p className="text-slate-600 leading-relaxed mb-8">
          Le contenu de la formation est en cours de finalisation par le club. Revenez très
          prochainement pour découvrir les modules.
        </p>
        <Button asChild variant="outline">
          <Link href="/">Retour à l&apos;accueil</Link>
        </Button>
      </div>
    </div>
  );
}

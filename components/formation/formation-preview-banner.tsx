import Link from "next/link";
import { EyeOff } from "lucide-react";

export function FormationPreviewBanner() {
  return (
    <div className="bg-secondary text-white no-print">
      <div className="container-page py-3 flex flex-wrap items-center justify-center gap-2 text-sm text-center">
        <EyeOff className="h-4 w-4 shrink-0" />
        <span>
          Aperçu responsable : cette formation n&apos;est pas encore visible par les autres visiteurs.
        </span>
        <Link href="/responsable" className="font-semibold underline underline-offset-2 hover:text-orange-200">
          Publier depuis l&apos;espace responsable
        </Link>
      </div>
    </div>
  );
}

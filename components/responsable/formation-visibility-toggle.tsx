"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, GraduationCap } from "lucide-react";
import { setFormationPublished } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function FormationVisibilityToggle({ initialPublished }: { initialPublished: boolean }) {
  const router = useRouter();
  const [published, setPublished] = useState(initialPublished);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function toggle() {
    const next = !published;
    if (next && !window.confirm("Rendre la formation visible par tous les visiteurs du site, dès maintenant ?")) {
      return;
    }
    if (!next && !window.confirm("Masquer la formation à tous les visiteurs (vous seul continuerez à la voir en aperçu) ?")) {
      return;
    }
    setError(null);
    startTransition(async () => {
      const result = await setFormationPublished(next);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setPublished(next);
      router.refresh();
    });
  }

  return (
    <Card>
      <CardContent className="p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-primary">
            <GraduationCap className="h-5 w-5" />
          </span>
          <div>
            <p className="font-bold text-secondary">Visibilité de la formation</p>
            <p className="text-sm text-slate-600">
              {published
                ? "Les 6 modules sont visibles par tous les visiteurs du site."
                : "Les visiteurs voient une page \"en préparation\" — vous seul voyez le contenu complet, en aperçu."}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant={published ? "success" : "warning"}>
            {published ? "Publiée" : "Masquée"}
          </Badge>
          <Button onClick={toggle} disabled={isPending} variant={published ? "outline" : "default"}>
            {published ? (
              <>
                <EyeOff className="h-4 w-4" /> Masquer
              </>
            ) : (
              <>
                <Eye className="h-4 w-4" /> Publier
              </>
            )}
          </Button>
        </div>
        {error && <p className="text-sm text-danger w-full">{error}</p>}
      </CardContent>
    </Card>
  );
}

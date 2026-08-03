"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, GraduationCap } from "lucide-react";
import { themes } from "@/lib/data/themes";
import { setThemePublished } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function ModuleVisibilityManager({ initialVisibility }: { initialVisibility: Record<string, boolean> }) {
  const router = useRouter();
  const [visibility, setVisibility] = useState<Record<string, boolean>>(initialVisibility);
  const [pendingSlug, setPendingSlug] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function toggle(slug: string, title: string) {
    const current = visibility[slug] ?? true;
    const next = !current;
    if (next && !window.confirm(`Rendre le module "${title}" visible par tous les visiteurs du site, dès maintenant ?`)) {
      return;
    }
    if (!next && !window.confirm(`Masquer le module "${title}" à tous les visiteurs (vous seul continuerez à le voir en aperçu) ?`)) {
      return;
    }
    setError(null);
    setPendingSlug(slug);
    startTransition(async () => {
      const result = await setThemePublished(slug, next);
      setPendingSlug(null);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setVisibility((prev) => ({ ...prev, [slug]: next }));
      router.refresh();
    });
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center gap-2 mb-2">
          <GraduationCap className="h-5 w-5 text-primary" />
          <h3 className="font-bold text-secondary">Visibilité des modules de formation</h3>
        </div>
        <p className="text-sm text-slate-600 mb-4">
          Publiez chaque module indépendamment, une fois que vous avez terminé de le relire et
          corriger. Tant qu'un module est masqué, seul vous le voyez (en aperçu) ; les autres
          visiteurs ne le trouvent pas dans la liste des formations.
        </p>
        <div className="space-y-2">
          {themes.map((t) => {
            const published = visibility[t.slug] ?? true;
            const busy = isPending && pendingSlug === t.slug;
            return (
              <div
                key={t.slug}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border p-4"
              >
                <div>
                  <p className="font-semibold text-secondary text-sm">
                    Thème {t.number} — {t.shortTitle}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={published ? "success" : "warning"}>
                    {published ? "Publié" : "Masqué"}
                  </Badge>
                  <Button
                    size="sm"
                    onClick={() => toggle(t.slug, t.shortTitle)}
                    disabled={busy}
                    variant={published ? "outline" : "default"}
                  >
                    {published ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" /> Masquer
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" /> Publier
                      </>
                    )}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
        {error && <p className="text-sm text-danger mt-3">{error}</p>}
      </CardContent>
    </Card>
  );
}

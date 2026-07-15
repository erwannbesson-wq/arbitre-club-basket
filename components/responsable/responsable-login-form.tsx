"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { loginResponsable } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

export function ResponsableLoginForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      const result = await loginResponsable(password);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      router.refresh();
    });
  }

  return (
    <Card className="max-w-md mx-auto">
      <CardContent className="p-8">
        <div className="text-center mb-6">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-white mx-auto mb-4">
            <ShieldCheck className="h-6 w-6" />
          </span>
          <h2 className="text-xl font-bold text-secondary mb-2">Espace responsable</h2>
          <p className="text-sm text-slate-600">
            Réservé aux responsables arbitrage du club. Saisissez le mot de passe pour accéder à la vue
            d'ensemble.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="responsable-password">Mot de passe</Label>
            <Input
              id="responsable-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="mt-1"
            />
          </div>
          {error && <p className="text-sm text-danger">{error}</p>}
          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? "Connexion..." : "Accéder à la vue d'ensemble"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

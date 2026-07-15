"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { LogIn, KeyRound } from "lucide-react";
import { loginReferee } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

export function RefereeLoginForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      const result = await loginReferee(name, code);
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
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-primary mx-auto mb-4">
            <KeyRound className="h-6 w-6" />
          </span>
          <h2 className="text-xl font-bold text-secondary mb-2">Mon espace arbitre</h2>
          <p className="text-sm text-slate-600">
            Connectez-vous avec votre nom complet et le code d'accès qui vous a été remis par votre
            responsable arbitrage.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="referee-name">Nom complet</Label>
            <Input
              id="referee-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Prénom Nom"
              required
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="referee-code">Code d'accès</Label>
            <Input
              id="referee-code"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="Ex : ARB482"
              required
              className="mt-1 uppercase"
            />
          </div>
          {error && <p className="text-sm text-danger">{error}</p>}
          <Button type="submit" className="w-full" disabled={isPending}>
            <LogIn className="h-4 w-4" /> {isPending ? "Connexion..." : "Me connecter"}
          </Button>
        </form>

        <p className="text-xs text-slate-400 text-center mt-6">
          Pas encore de code d'accès ? Demandez-le à votre responsable arbitrage du club.
        </p>
      </CardContent>
    </Card>
  );
}

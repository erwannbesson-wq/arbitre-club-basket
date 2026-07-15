"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { UserPlus, Copy, Check } from "lucide-react";
import { createReferee } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

export function CreateRefereeForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [club, setClub] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [created, setCreated] = useState<{ name: string; code: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      const result = await createReferee(name, club);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setCreated({ name: result.referee.name, code: result.referee.code });
      setName("");
      setClub("");
      router.refresh();
    });
  }

  function copyCode() {
    if (!created) return;
    navigator.clipboard.writeText(created.code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <UserPlus className="h-5 w-5 text-primary" />
          <h3 className="font-bold text-secondary">Ajouter un arbitre</h3>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 items-end">
          <div className="flex-1 w-full">
            <Label htmlFor="new-referee-name">Nom complet</Label>
            <Input
              id="new-referee-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Prénom Nom"
              required
              className="mt-1"
            />
          </div>
          <div className="flex-1 w-full">
            <Label htmlFor="new-referee-club">Club (optionnel)</Label>
            <Input
              id="new-referee-club"
              value={club}
              onChange={(e) => setClub(e.target.value)}
              placeholder="Nom du club"
              className="mt-1"
            />
          </div>
          <Button type="submit" disabled={isPending} className="w-full sm:w-auto">
            {isPending ? "Création..." : "Créer"}
          </Button>
        </form>

        {error && <p className="text-sm text-danger mt-3">{error}</p>}

        {created && (
          <div className="mt-4 rounded-xl bg-orange-50 p-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-slate-600">
                Code d'accès pour <span className="font-semibold text-secondary">{created.name}</span> :
              </p>
              <p className="text-2xl font-black text-primary tracking-widest">{created.code}</p>
            </div>
            <Button type="button" variant="outline" size="sm" onClick={copyCode}>
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copié" : "Copier"}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

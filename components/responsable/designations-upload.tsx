"use client";

import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { UploadCloud, CheckCircle2 } from "lucide-react";
import { uploadDesignations } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function DesignationsUpload() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    setFileName(file?.name ?? null);
    setError(null);
    setSuccess(null);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const file = inputRef.current?.files?.[0];
    if (!file) {
      setError("Sélectionnez un fichier Excel (.xlsx) d'abord.");
      return;
    }
    setError(null);
    setSuccess(null);
    const formData = new FormData();
    formData.append("file", file);

    startTransition(async () => {
      const result = await uploadDesignations(formData);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setSuccess(
        `"${result.weekLabel}" mis en ligne : ${result.countAdultes} rencontre(s) adultes, ${result.countJeunes} rencontre(s) jeunes.`
      );
      if (inputRef.current) inputRef.current.value = "";
      setFileName(null);
      router.refresh();
    });
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center gap-2 mb-2">
          <UploadCloud className="h-5 w-5 text-primary" />
          <h3 className="font-bold text-secondary">Désignations (page d&apos;accueil)</h3>
        </div>
        <p className="text-sm text-slate-600 mb-4">
          Déposez votre fichier Excel de désignations à jour : le site affiche automatiquement sur la page
          d&apos;accueil le contenu de la <strong>dernière feuille</strong> du classeur (le dernier onglet, tout
          à droite). Renouvelez cette opération chaque semaine.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
          <label className="flex-1 w-full">
            <input
              ref={inputRef}
              type="file"
              accept=".xlsx,.xls"
              onChange={handleFileChange}
              className="block w-full text-sm text-slate-600 file:mr-4 file:rounded-lg file:border-0 file:bg-orange-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-primary hover:file:bg-orange-100"
            />
          </label>
          <Button type="submit" disabled={isPending} className="w-full sm:w-auto shrink-0">
            {isPending ? "Import en cours..." : "Mettre à jour le site"}
          </Button>
        </form>

        {fileName && !success && <p className="text-xs text-slate-500 mt-2">Fichier sélectionné : {fileName}</p>}
        {error && <p className="text-sm text-danger mt-3">{error}</p>}
        {success && (
          <p className="text-sm text-success mt-3 flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4" /> {success}
          </p>
        )}
      </CardContent>
    </Card>
  );
}

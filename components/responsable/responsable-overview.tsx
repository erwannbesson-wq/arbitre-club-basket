"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { LogOut, KeyRound, Trash2 } from "lucide-react";
import { themes } from "@/lib/data/themes";
import { Referee, ProgressRow, QuizResultRow, RefereeEvaluation, StandaloneQuiz, ThemeVideo, CourseImage } from "@/lib/types";
import { logoutResponsable, deleteReferee } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CreateRefereeForm } from "./create-referee-form";
import { DesignationsUpload } from "./designations-upload";
import { QuizzManager } from "./quizz-manager";
import { VideoManager } from "./video-manager";
import { ImageManager } from "./image-manager";
import { ModuleVisibilityManager } from "./module-visibility-manager";

export interface ResponsableData {
  referees: Referee[];
  progress: ProgressRow[];
  quizResults: QuizResultRow[];
  evaluations: RefereeEvaluation[];
}

export function ResponsableOverview({
  data,
  quizzes,
  videos,
  images,
  themeVisibility,
}: {
  data: ResponsableData;
  quizzes: StandaloneQuiz[];
  videos: ThemeVideo[];
  images: CourseImage[];
  themeVisibility: Record<string, boolean>;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const { referees, progress, quizResults, evaluations } = data;

  function handleLogout() {
    startTransition(async () => {
      await logoutResponsable();
      router.refresh();
    });
  }

  function handleDelete(referee: Referee) {
    if (!window.confirm(`Supprimer définitivement le compte de ${referee.name} ? Cette action est irréversible.`)) {
      return;
    }
    setDeletingId(referee.id);
    startTransition(async () => {
      const result = await deleteReferee(referee.id);
      setDeletingId(null);
      if (!result.ok) {
        alert(`Erreur lors de la suppression : ${result.error}`);
        return;
      }
      router.refresh();
    });
  }

  const clubCompletedAvg =
    referees.length > 0
      ? Math.round(
          referees.reduce((sum, r) => {
            const completed = progress.filter((p) => p.referee_id === r.id && p.completed).length;
            return sum + (completed / themes.length) * 100;
          }, 0) / referees.length
        )
      : 0;

  return (
    <div className="space-y-10">
      <div className="flex items-center justify-between no-print">
        <Badge variant="secondary">Vue responsable</Badge>
        <Button variant="outline" size="sm" onClick={handleLogout} disabled={isPending}>
          <LogOut className="h-4 w-4" /> Se déconnecter
        </Button>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Arbitres inscrits</p>
            <p className="text-3xl font-black text-secondary">{referees.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Progression moyenne du club</p>
            <p className="text-3xl font-black text-secondary">{clubCompletedAvg}%</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Évaluations réalisées</p>
            <p className="text-3xl font-black text-secondary">{evaluations.length}</p>
          </CardContent>
        </Card>
      </div>

      <ModuleVisibilityManager initialVisibility={themeVisibility} />

      <DesignationsUpload />

      <QuizzManager quizzes={quizzes} />

      <VideoManager videos={videos} />

      <ImageManager images={images} />

      <CreateRefereeForm />

      <div>
        <h2 className="text-xl font-black text-secondary mb-4">Liste des arbitres</h2>
        {referees.length === 0 ? (
          <p className="text-slate-500 text-sm rounded-xl border border-dashed border-border p-6 text-center">
            Aucun arbitre créé pour le moment. Utilisez le formulaire ci-dessus pour en ajouter un.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-surface text-left text-xs uppercase text-slate-500">
                  <th className="p-4">Arbitre</th>
                  <th className="p-4">Code</th>
                  <th className="p-4">Modules validés</th>
                  <th className="p-4">Score moyen quiz</th>
                  <th className="p-4">Dernière évaluation</th>
                  <th className="p-4"></th>
                </tr>
              </thead>
              <tbody>
                {referees.map((r) => {
                  const refProgress = progress.filter((p) => p.referee_id === r.id);
                  const refQuiz = quizResults.filter((q) => q.referee_id === r.id);
                  const completed = refProgress.filter((p) => p.completed).length;
                  const avgScore = refQuiz.length
                    ? Math.round(refQuiz.reduce((a, q) => a + (q.score / q.total) * 100, 0) / refQuiz.length)
                    : null;
                  const lastEval = evaluations.find((e) => e.refereeId === r.id);
                  return (
                    <tr key={r.id} className="border-t border-border">
                      <td className="p-4">
                        <p className="font-semibold text-secondary">{r.name}</p>
                        {r.club && <p className="text-xs text-slate-500">{r.club}</p>}
                      </td>
                      <td className="p-4">
                        <span className="flex items-center gap-1 font-mono text-xs text-slate-500">
                          <KeyRound className="h-3 w-3" /> {r.code}
                        </span>
                      </td>
                      <td className="p-4">
                        {completed}/{themes.length}
                      </td>
                      <td className="p-4">{avgScore !== null ? `${avgScore}%` : "—"}</td>
                      <td className="p-4">
                        {lastEval ? (
                          <Badge variant="surface">{lastEval.noteGlobale}/20</Badge>
                        ) : (
                          <span className="text-slate-400">—</span>
                        )}
                      </td>
                      <td className="p-4 text-right">
                        <Button
                          size="sm"
                          variant="ghost"
                          disabled={isPending && deletingId === r.id}
                          onClick={() => handleDelete(r)}
                        >
                          <Trash2 className="h-3.5 w-3.5 text-danger" />
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {evaluations.length > 0 && (
        <div>
          <h2 className="text-xl font-black text-secondary mb-4">Historique des évaluations</h2>
          <div className="space-y-3">
            {evaluations.map((e) => (
              <div key={e.id} className="rounded-xl border border-border p-4 flex flex-wrap items-center gap-4">
                <div className="flex-1 min-w-[200px]">
                  <p className="font-semibold text-secondary text-sm">
                    {e.refereeName} {e.categorie && `— ${e.categorie}`}
                  </p>
                  <p className="text-xs text-slate-500">
                    {new Date(e.matchDate).toLocaleDateString("fr-FR")}
                    {e.equipeA && e.equipeB && ` — ${e.equipeA} vs ${e.equipeB}`}
                    {e.formateur && ` — Formateur : ${e.formateur}`}
                  </p>
                </div>
                <Badge variant="surface">
                  {e.scoreTotal}/{e.scoreMax} — {e.noteGlobale}/20
                </Badge>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as Icons from "lucide-react";
import { Award, ChevronDown, Download, FileDown, LogOut, Trophy, KeyRound } from "lucide-react";
import { themes } from "@/lib/data/themes";
import { Referee, ProgressRow, QuizResultRow, RefereeEvaluation } from "@/lib/types";
import { logoutReferee } from "@/lib/actions";
import { criteriaGroups, criteriaLabels, groupLabels, exportEvaluationPdf } from "@/lib/evaluation";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export interface RefereeSpaceData {
  referee: Referee;
  progress: ProgressRow[];
  quizResults: QuizResultRow[];
  evaluations: RefereeEvaluation[];
}

export function RefereeSpace({ data }: { data: RefereeSpaceData }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const { referee, progress, quizResults, evaluations } = data;

  const completedCount = progress.filter((p) => p.completed).length;
  const globalPct = themes.length ? Math.round((completedCount / themes.length) * 100) : 0;
  const averageScore = quizResults.length
    ? Math.round(quizResults.reduce((a, r) => a + (r.score / r.total) * 100, 0) / quizResults.length)
    : 0;
  const allCompleted = completedCount === themes.length;

  function handleLogout() {
    startTransition(async () => {
      await logoutReferee();
      router.refresh();
    });
  }

  function printCertificate() {
    window.print();
  }

  return (
    <div className="space-y-12">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 no-print">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white font-bold">
            {referee.name.charAt(0).toUpperCase()}
          </span>
          <div>
            <p className="font-bold text-secondary">{referee.name}</p>
            <p className="text-xs text-slate-500 flex items-center gap-1">
              <KeyRound className="h-3 w-3" /> Code : {referee.code} {referee.club && `— ${referee.club}`}
            </p>
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={handleLogout} disabled={isPending}>
          <LogOut className="h-4 w-4" /> Se déconnecter
        </Button>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Modules terminés</p>
            <p className="text-3xl font-black text-secondary">
              {completedCount}/{themes.length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Score moyen aux quiz</p>
            <p className="text-3xl font-black text-secondary">{averageScore}%</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Tentatives de quiz</p>
            <p className="text-3xl font-black text-secondary">{quizResults.length}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-3">
            <p className="font-bold text-secondary">Progression globale</p>
            <p className="font-bold text-primary">{globalPct}%</p>
          </div>
          <Progress value={globalPct} />
        </CardContent>
      </Card>

      <div>
        <h2 className="text-xl font-black text-secondary mb-4">Détail par module</h2>
        <div className="space-y-3">
          {themes.map((t) => {
            const p = progress.find((pr) => pr.theme_slug === t.slug);
            const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[t.icon] ?? Icons.BookOpen;
            return (
              <div key={t.slug} className="flex items-center gap-4 rounded-xl border border-border p-4">
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${t.color} text-white`}>
                  <Icon className="h-5 w-5" />
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-secondary text-sm truncate">
                    Thème {t.number} — {t.shortTitle}
                  </p>
                  <p className="text-xs text-slate-500">
                    {p?.attempts ?? 0} tentative(s) — meilleur score :{" "}
                    {p?.best_score != null ? `${Math.round(p.best_score)}%` : "—"}
                  </p>
                </div>
                {p?.completed ? (
                  <span className="text-xs font-bold text-success shrink-0">Validé</span>
                ) : (
                  <span className="text-xs font-semibold text-slate-400 shrink-0">Non validé</span>
                )}
                <Link href={`/formation/${t.slug}`} className="text-xs font-semibold text-primary hover:underline shrink-0">
                  {p?.completed ? "Réviser" : "Continuer"}
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      {evaluations.length > 0 && (
        <div>
          <h2 className="text-xl font-black text-secondary mb-4">Mes évaluations reçues</h2>
          <div className="space-y-3">
            {evaluations.map((e) => {
              const isOpen = expandedId === e.id;
              return (
                <div key={e.id} className="rounded-xl border border-border overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : e.id)}
                    className="w-full flex flex-wrap items-center gap-4 p-4 text-left hover:bg-surface transition-colors"
                  >
                    <div className="flex-1 min-w-[180px]">
                      <p className="font-semibold text-secondary text-sm">
                        {new Date(e.matchDate).toLocaleDateString("fr-FR")}
                        {e.categorie && ` — ${e.categorie}`}
                        {e.equipeA && e.equipeB && ` — ${e.equipeA} vs ${e.equipeB}`}
                      </p>
                      <p className="text-xs text-slate-500">Formateur : {e.formateur || "—"}</p>
                    </div>
                    <Badge variant="surface">
                      {e.scoreTotal}/{e.scoreMax} — {e.noteGlobale}/20
                    </Badge>
                    <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </button>

                  {isOpen && (
                    <div className="border-t border-border p-4 space-y-5 bg-surface/50">
                      <p className="text-sm font-semibold text-secondary">Mention : {e.mention}</p>

                      <div className="grid sm:grid-cols-4 gap-3">
                        {(Object.keys(groupLabels) as (keyof typeof groupLabels)[]).map((group) => (
                          <div key={group} className="rounded-lg bg-white border border-border p-3 text-center">
                            <p className="text-xs font-semibold text-slate-500 uppercase mb-1">{groupLabels[group].split("/")[0]}</p>
                            <p className="text-xl font-black text-secondary">
                              {e.categoryScores[group].score}/{e.categoryScores[group].max}
                            </p>
                          </div>
                        ))}
                      </div>

                      {(Object.keys(criteriaGroups) as (keyof typeof criteriaGroups)[]).map((group) => (
                        <div key={group}>
                          <p className="text-xs font-bold text-slate-500 uppercase mb-2">{groupLabels[group]}</p>
                          <div className="space-y-1.5">
                            {criteriaGroups[group].map((key) => (
                              <div key={key} className="flex items-center justify-between text-sm">
                                <span className="text-slate-600">{criteriaLabels[key]}</span>
                                <span className="font-semibold text-secondary">{e.scores[key]}/4</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}

                      {e.bilan && (
                        <div>
                          <p className="text-xs font-bold text-slate-500 uppercase mb-1">Bilan / commentaires</p>
                          <p className="text-sm text-slate-600 whitespace-pre-wrap">{e.bilan}</p>
                        </div>
                      )}

                      {(e.piste1 || e.piste2 || e.piste3) && (
                        <div>
                          <p className="text-xs font-bold text-slate-500 uppercase mb-1">Points prioritaires à travailler</p>
                          <ul className="text-sm text-slate-600 list-disc list-inside space-y-0.5">
                            {e.piste1 && <li>{e.piste1}</li>}
                            {e.piste2 && <li>{e.piste2}</li>}
                            {e.piste3 && <li>{e.piste3}</li>}
                          </ul>
                        </div>
                      )}

                      <Button size="sm" variant="outline" onClick={() => exportEvaluationPdf(e)}>
                        <FileDown className="h-3.5 w-3.5" /> Télécharger le PDF
                      </Button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div id="certificate" className="rounded-2xl border-4 border-primary p-10 text-center bg-white">
        <Award className="h-12 w-12 text-primary mx-auto mb-4" />
        <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">Certificat de réussite</p>
        <h2 className="text-2xl font-black text-secondary mb-6">ArbitreClub Basket</h2>
        <p className="text-lg text-secondary mb-2 font-bold">{referee.name}</p>
        <p className="text-slate-600 mb-6">
          {allCompleted
            ? "a validé l'intégralité des 6 modules de formation à l'arbitrage du basket-ball."
            : `a validé ${completedCount} module(s) sur ${themes.length} de la formation à l'arbitrage du basket-ball.`}
        </p>
        <p className="text-xs text-slate-400 mb-6">
          Délivré le {new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
        </p>
        <Button onClick={printCertificate} className="no-print">
          <Download className="h-4 w-4" /> Exporter / Imprimer le certificat
        </Button>
        {allCompleted && (
          <p className="flex items-center justify-center gap-2 text-success font-semibold mt-4">
            <Trophy className="h-5 w-5" /> Formation complète !
          </p>
        )}
      </div>
    </div>
  );
}

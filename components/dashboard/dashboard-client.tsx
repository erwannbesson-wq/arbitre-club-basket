"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import * as Icons from "lucide-react";
import { Award, BarChart3, CheckCircle2, Circle, Download, RotateCcw, Trophy } from "lucide-react";
import { themes } from "@/lib/data/themes";
import { ModuleProgress, QuizResult } from "@/lib/types";
import { getAllProgress, getAllQuizResults, resetAllProgress } from "@/lib/progress";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function DashboardClient() {
  const [progress, setProgress] = useState<ModuleProgress[]>([]);
  const [results, setResults] = useState<QuizResult[]>([]);
  const [name, setName] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setProgress(getAllProgress());
    setResults(getAllQuizResults());
    setName(localStorage.getItem("arbitrage-basket:name") ?? "");
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem("arbitrage-basket:name", name);
  }, [name, loaded]);

  const completedCount = progress.filter((p) => p.completed).length;
  const globalPct = progress.length ? Math.round((completedCount / progress.length) * 100) : 0;
  const averageScore = results.length
    ? Math.round((results.reduce((a, r) => a + (r.score / r.total) * 100, 0) / results.length))
    : 0;

  function handleReset() {
    if (confirm("Réinitialiser toute votre progression et l'historique des quiz ?")) {
      resetAllProgress();
      setProgress(getAllProgress());
      setResults([]);
    }
  }

  function printCertificate() {
    window.print();
  }

  if (!loaded) return null;

  const allCompleted = completedCount === themes.length;

  return (
    <div className="space-y-12">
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
            <p className="text-3xl font-black text-secondary">{results.length}</p>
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
            const p = progress.find((pr) => pr.themeSlug === t.slug);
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
                    {p?.bestScore !== null && p?.bestScore !== undefined ? `${Math.round(p.bestScore)}%` : "—"}
                  </p>
                </div>
                {p?.completed ? (
                  <span className="flex items-center gap-1 text-xs font-bold text-success shrink-0">
                    <CheckCircle2 className="h-4 w-4" /> Validé
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-xs font-semibold text-slate-400 shrink-0">
                    <Circle className="h-4 w-4" /> Non validé
                  </span>
                )}
                <Link
                  href={`/formation/${t.slug}`}
                  className="text-xs font-semibold text-primary hover:underline shrink-0"
                >
                  {p?.completed ? "Réviser" : "Continuer"}
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      <Card className="bg-secondary text-white border-none no-print">
        <CardContent className="p-6 flex flex-col sm:flex-row items-center gap-4 justify-between">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            <p className="text-sm text-slate-300">
              Vos données de progression sont stockées localement sur cet appareil.
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={handleReset} className="border-white/30 text-white hover:bg-white hover:text-secondary">
            <RotateCcw className="h-4 w-4" /> Réinitialiser
          </Button>
        </CardContent>
      </Card>

      {/* Certificat */}
      <div id="certificate" className="rounded-2xl border-4 border-primary p-10 text-center bg-white">
        <Award className="h-12 w-12 text-primary mx-auto mb-4" />
        <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">Certificat de réussite</p>
        <h2 className="text-2xl font-black text-secondary mb-6">ArbitreClub Basket</h2>

        <div className="max-w-xs mx-auto mb-6 no-print">
          <Label htmlFor="cert-name">Nom de l'arbitre</Label>
          <Input id="cert-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Votre nom complet" className="mt-1" />
        </div>

        <p className="text-lg text-secondary mb-2">
          {name ? <span className="font-bold">{name}</span> : "Nom de l'arbitre"}
        </p>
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

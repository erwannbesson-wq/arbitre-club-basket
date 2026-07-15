"use client";

import { useEffect, useState } from "react";
import { FileDown, Trash2, TrendingUp } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { RefereeEvaluation } from "@/lib/types";
import { exportEvaluationPdf } from "@/lib/evaluation";
import { getAllEvaluationsDb, deleteEvaluationDb } from "@/lib/actions";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function EvaluationHistory({ refreshKey }: { refreshKey: number }) {
  const [evaluations, setEvaluations] = useState<RefereeEvaluation[]>([]);

  useEffect(() => {
    getAllEvaluationsDb().then(setEvaluations);
  }, [refreshKey]);

  async function handleDelete(id: string) {
    await deleteEvaluationDb(id);
    setEvaluations(await getAllEvaluationsDb());
  }

  if (evaluations.length === 0) {
    return (
      <div className="text-center py-12 text-slate-500 rounded-2xl border border-dashed border-border">
        Aucune évaluation enregistrée pour le moment. Complétez le formulaire ci-dessus pour commencer.
      </div>
    );
  }

  const chartData = [...evaluations]
    .sort((a, b) => new Date(a.matchDate).getTime() - new Date(b.matchDate).getTime())
    .map((e, i) => ({
      name: `#${i + 1} — ${new Date(e.matchDate).toLocaleDateString("fr-FR")}`,
      Administratif: e.categoryScores.administratif.score,
      Contacts: e.categoryScores.contacts.score,
      Violations: e.categoryScores.violations.score,
      Mécanique: e.categoryScores.mecanique.score,
      "Note /20": e.noteGlobale,
    }));

  return (
    <div className="space-y-8">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="h-5 w-5 text-primary" />
            <h3 className="font-bold text-secondary">Graphique de progression</h3>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="Note /20" stroke="#f97316" strokeWidth={3} />
                <Line type="monotone" dataKey="Administratif" stroke="#0b1f3a" strokeWidth={2} />
                <Line type="monotone" dataKey="Contacts" stroke="#16a34a" strokeWidth={2} />
                <Line type="monotone" dataKey="Violations" stroke="#dc2626" strokeWidth={2} />
                <Line type="monotone" dataKey="Mécanique" stroke="#eab308" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div>
        <h3 className="font-bold text-secondary mb-4">Historique des évaluations ({evaluations.length})</h3>
        <div className="space-y-3">
          {[...evaluations].reverse().map((e) => (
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
              <span className="text-xs text-slate-500 hidden md:inline">{e.mention}</span>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => exportEvaluationPdf(e)}>
                  <FileDown className="h-3.5 w-3.5" /> PDF
                </Button>
                <Button size="sm" variant="ghost" onClick={() => handleDelete(e.id)}>
                  <Trash2 className="h-3.5 w-3.5 text-danger" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

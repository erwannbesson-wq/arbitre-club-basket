"use client";

import { useState } from "react";
import { Save, RotateCcw } from "lucide-react";
import { EvaluationCriteriaScores, CriteriaScoreValue } from "@/lib/types";
import {
  computeCategoryScore,
  computeScoreTotal,
  computeNoteGlobale,
  getMentionFromRatio,
  criteriaGroups,
  criteriaLabels,
  groupLabels,
  scoreOptions,
} from "@/lib/evaluation";
import { saveEvaluationDb } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SelectNative } from "@/components/ui/select-native";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const defaultScores: EvaluationCriteriaScores = {
  comportementTenue: 0,
  controleFeuilleAvant: 0,
  controleFeuillePendant: 0,
  reactiviteFautes: 0,
  jugementContactPorteur: 0,
  reparationFautes: 0,
  jugementActionTir: 0,
  reactiviteViolations: 0,
  jugementMarcherSol: 0,
  jugementDribbles: 0,
  jugementSortiesBalle: 0,
  jugement358Retour: 0,
  jugementViolationsLF: 0,
  jugementJeuPied: 0,
  appreciationEntreDeux: 0,
  coupSifflet: 0,
  annonceClaire: 0,
  gestuelleBase: 0,
  controleRemplacements: 0,
  mobilitePlacement: 0,
  placementTeteQueue: 0,
  validationPaniers: 0,
  autonomieAssurance: 0,
  relationsJoueurs: 0,
};

interface RefereeOption {
  id: string;
  name: string;
  club: string;
}

export function EvaluationForm({
  referees,
  onSaved,
}: {
  referees: RefereeOption[];
  onSaved?: () => void;
}) {
  const [refereeId, setRefereeId] = useState(referees[0]?.id ?? "");
  const [matchDate, setMatchDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [categorie, setCategorie] = useState("");
  const [equipeA, setEquipeA] = useState("");
  const [equipeB, setEquipeB] = useState("");
  const [scoreFinal, setScoreFinal] = useState("");
  const [arbitre1, setArbitre1] = useState("");
  const [arbitre2, setArbitre2] = useState("");
  const [formateur, setFormateur] = useState("");
  const [lieu, setLieu] = useState("");
  const [weekEnd, setWeekEnd] = useState("");
  const [bilan, setBilan] = useState("");
  const [piste1, setPiste1] = useState("");
  const [piste2, setPiste2] = useState("");
  const [piste3, setPiste3] = useState("");
  const [scores, setScores] = useState<EvaluationCriteriaScores>(defaultScores);
  const [saved, setSaved] = useState(false);

  const { total, max } = computeScoreTotal(scores);
  const noteGlobale = computeNoteGlobale(total, max);
  const mention = getMentionFromRatio(total, max);

  function updateScore(key: keyof EvaluationCriteriaScores, value: CriteriaScoreValue) {
    setScores((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  }

  function reset() {
    setCategorie("");
    setEquipeA("");
    setEquipeB("");
    setScoreFinal("");
    setArbitre1("");
    setArbitre2("");
    setFormateur("");
    setLieu("");
    setWeekEnd("");
    setBilan("");
    setPiste1("");
    setPiste2("");
    setPiste3("");
    setScores(defaultScores);
    setSaved(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!refereeId) {
      alert("Sélectionnez un arbitre.");
      return;
    }
    const result = await saveEvaluationDb({
      refereeId,
      matchDate,
      categorie,
      equipeA,
      equipeB,
      scoreFinal,
      arbitre1,
      arbitre2,
      formateur,
      lieu,
      weekEnd,
      scores,
      bilan,
      piste1,
      piste2,
      piste3,
    });
    if (!result.ok) {
      alert(`Erreur lors de l'enregistrement : ${result.error}`);
      return;
    }
    setSaved(true);
    onSaved?.();
  }

  if (referees.length === 0) {
    return (
      <Card>
        <CardContent className="p-6 text-center text-slate-600">
          Aucun arbitre n&apos;est encore enregistré. Créez d&apos;abord un compte arbitre depuis{" "}
          <a href="/responsable" className="text-primary font-semibold underline">
            l&apos;espace responsable
          </a>{" "}
          avant de pouvoir l&apos;évaluer.
        </CardContent>
      </Card>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      <Card>
        <CardContent className="p-6">
          <h3 className="font-bold text-secondary mb-4">Informations du match</h3>
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <Label htmlFor="referee">Arbitre évalué</Label>
              <SelectNative id="referee" value={refereeId} onChange={(e) => setRefereeId(e.target.value)} className="mt-1">
                {referees.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                    {r.club ? ` — ${r.club}` : ""}
                  </option>
                ))}
              </SelectNative>
            </div>
            <div>
              <Label htmlFor="matchDate">Date du match</Label>
              <Input id="matchDate" type="date" required value={matchDate} onChange={(e) => setMatchDate(e.target.value)} className="mt-1" />
            </div>
            <div>
              <Label htmlFor="categorie">Catégorie</Label>
              <Input id="categorie" value={categorie} onChange={(e) => setCategorie(e.target.value)} placeholder="SM2, U15M2..." className="mt-1" />
            </div>
            <div>
              <Label htmlFor="scoreFinal">Score final</Label>
              <Input id="scoreFinal" value={scoreFinal} onChange={(e) => setScoreFinal(e.target.value)} placeholder="65 - 58" className="mt-1" />
            </div>
            <div>
              <Label htmlFor="equipeA">Équipe A</Label>
              <Input id="equipeA" value={equipeA} onChange={(e) => setEquipeA(e.target.value)} placeholder="AU SCHILTIGHEIM" className="mt-1" />
            </div>
            <div>
              <Label htmlFor="equipeB">Équipe B</Label>
              <Input id="equipeB" value={equipeB} onChange={(e) => setEquipeB(e.target.value)} className="mt-1" />
            </div>
            <div>
              <Label htmlFor="arbitre1">1er arbitre</Label>
              <Input id="arbitre1" value={arbitre1} onChange={(e) => setArbitre1(e.target.value)} className="mt-1" />
            </div>
            <div>
              <Label htmlFor="arbitre2">2e arbitre</Label>
              <Input id="arbitre2" value={arbitre2} onChange={(e) => setArbitre2(e.target.value)} className="mt-1" />
            </div>
            <div>
              <Label htmlFor="formateur">Formateur</Label>
              <Input id="formateur" value={formateur} onChange={(e) => setFormateur(e.target.value)} className="mt-1" />
            </div>
            <div>
              <Label htmlFor="lieu">Lieu</Label>
              <Input id="lieu" value={lieu} onChange={(e) => setLieu(e.target.value)} placeholder="AU SCHILTIGHEIM" className="mt-1" />
            </div>
            <div>
              <Label htmlFor="weekEnd">Week-end</Label>
              <Input id="weekEnd" value={weekEnd} onChange={(e) => setWeekEnd(e.target.value)} placeholder="Du 21 au 22 mars 2026" className="mt-1" />
            </div>
          </div>
        </CardContent>
      </Card>

      {(Object.keys(criteriaGroups) as (keyof typeof criteriaGroups)[]).map((group) => {
        const cat = computeCategoryScore(scores, criteriaGroups[group]);
        return (
          <Card key={group}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-secondary">{groupLabels[group]}</h3>
                <Badge variant="surface">
                  {cat.score}/{cat.max}
                </Badge>
              </div>
              <div className="space-y-4">
                {criteriaGroups[group].map((key) => (
                  <div key={key} className="border-b border-border pb-4 last:border-0 last:pb-0">
                    <p className="text-sm text-slate-700 mb-2">{criteriaLabels[key]}</p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {scoreOptions.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => updateScore(key, opt.value)}
                          className={`rounded-lg border px-2 py-2 text-xs font-semibold transition-colors ${
                            scores[key] === opt.value
                              ? "border-primary bg-orange-50 text-primary"
                              : "border-border text-slate-500 hover:border-slate-300"
                          }`}
                        >
                          {opt.label}
                          <span className="block text-[10px] font-normal text-slate-400">{opt.value} pts</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        );
      })}

      <Card>
        <CardContent className="p-6 space-y-4">
          <div>
            <Label htmlFor="bilan">Bilan / commentaires / pistes de travail</Label>
            <Textarea
              id="bilan"
              value={bilan}
              onChange={(e) => setBilan(e.target.value)}
              placeholder="Observations générales sur la prestation..."
              className="mt-1"
              rows={4}
            />
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="piste1">Piste 1</Label>
              <Input id="piste1" value={piste1} onChange={(e) => setPiste1(e.target.value)} className="mt-1" />
            </div>
            <div>
              <Label htmlFor="piste2">Piste 2</Label>
              <Input id="piste2" value={piste2} onChange={(e) => setPiste2(e.target.value)} className="mt-1" />
            </div>
            <div>
              <Label htmlFor="piste3">Piste 3</Label>
              <Input id="piste3" value={piste3} onChange={(e) => setPiste3(e.target.value)} className="mt-1" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-secondary text-white border-none">
        <CardContent className="p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-300">Score total / note globale calculés automatiquement</p>
            <p className="text-3xl font-black text-primary">
              {total}/{max} <span className="text-lg text-white">— {noteGlobale}/20</span>
            </p>
            <p className="text-sm text-slate-300 mt-1">Mention : {mention}</p>
          </div>
          <div className="flex gap-3">
            <Button type="button" variant="outline" onClick={reset} className="border-white/30 text-white hover:bg-white hover:text-secondary">
              <RotateCcw className="h-4 w-4" /> Réinitialiser
            </Button>
            <Button type="submit">
              <Save className="h-4 w-4" /> Enregistrer l&apos;évaluation
            </Button>
          </div>
        </CardContent>
      </Card>

      {saved && (
        <p className="text-center text-success font-semibold text-sm">
          Évaluation enregistrée. Retrouvez-la dans l&apos;historique ci-dessous.
        </p>
      )}
    </form>
  );
}

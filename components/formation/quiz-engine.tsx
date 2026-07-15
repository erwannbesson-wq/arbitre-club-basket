"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, XCircle, RotateCcw, Trophy } from "lucide-react";
import { QuizQuestion } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { recordQuizResultDb } from "@/lib/actions";
import { cn } from "@/lib/utils";

export function QuizEngine({ themeSlug, questions }: { themeSlug: string; questions: QuizQuestion[] }) {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [started, setStarted] = useState(false);

  const total = questions.length;
  const q = questions[current];

  const score = useMemo(() => {
    return questions.reduce((acc, question) => {
      return acc + (answers[question.id] === question.correctOptionId ? 1 : 0);
    }, 0);
  }, [answers, questions]);

  function selectAnswer(optionId: string) {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [q.id]: optionId }));
  }

  function next() {
    if (current < total - 1) setCurrent((c) => c + 1);
  }
  function prev() {
    if (current > 0) setCurrent((c) => c - 1);
  }

  function finish() {
    setSubmitted(true);
    // Enregistré uniquement si l'arbitre est connecté sur "Mon espace" ; sinon la
    // Server Action retourne simplement { ok: false } et le score reste affiché ici.
    recordQuizResultDb(themeSlug, score, total).catch(() => {});
  }

  function restart() {
    setAnswers({});
    setSubmitted(false);
    setCurrent(0);
    setStarted(false);
  }

  if (!started) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-8 text-center">
        <Trophy className="h-10 w-10 text-primary mx-auto mb-4" />
        <h3 className="text-xl font-bold text-secondary mb-2">Quiz du module — {total} questions</h3>
        <p className="text-slate-600 mb-6 max-w-md mx-auto">
          Validez vos acquis avec ce quiz interactif. Un score de 70% ou plus valide le module dans votre
          espace arbitre (connectez-vous sur "Mon espace" pour enregistrer votre progression). Une
          correction détaillée est proposée pour chaque question.
        </p>
        <Button onClick={() => setStarted(true)} size="lg">
          Démarrer le quiz
        </Button>
      </div>
    );
  }

  if (submitted) {
    const pct = Math.round((score / total) * 100);
    return (
      <div className="rounded-2xl border border-border bg-white p-8">
        <div className="text-center mb-8">
          <p className="text-sm font-semibold text-primary uppercase tracking-wide mb-2">Résultat du quiz</p>
          <p className="text-5xl font-black text-secondary mb-2">
            {score}/{total}
          </p>
          <Badge variant={pct >= 70 ? "success" : "warning"}>
            {pct}% — {pct >= 70 ? "Module validé" : "À retravailler"}
          </Badge>
        </div>

        <div className="space-y-5">
          {questions.map((question, i) => {
            const userAnswer = answers[question.id];
            const isCorrect = userAnswer === question.correctOptionId;
            return (
              <div key={question.id} className="rounded-xl border border-border p-4">
                <div className="flex items-start gap-3 mb-2">
                  {isCorrect ? (
                    <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="h-5 w-5 text-danger shrink-0 mt-0.5" />
                  )}
                  <p className="font-semibold text-secondary text-sm">
                    {i + 1}. {question.question}
                  </p>
                </div>
                <p className="text-sm text-slate-600 pl-8">
                  Bonne réponse :{" "}
                  <span className="font-semibold text-secondary">
                    {question.options.find((o) => o.id === question.correctOptionId)?.text}
                  </span>
                </p>
                <p className="text-sm text-slate-500 pl-8 mt-1 italic">{question.explanation}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex justify-center">
          <Button onClick={restart} variant="outline">
            <RotateCcw className="h-4 w-4" /> Refaire le quiz
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-white p-8">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-semibold text-slate-500">
          Question {current + 1} / {total}
        </span>
        <span className="text-sm font-semibold text-primary">
          {Object.keys(answers).length} / {total} répondues
        </span>
      </div>
      <Progress value={((current + 1) / total) * 100} className="mb-8" />

      <h3 className="text-lg font-bold text-secondary mb-6">{q.question}</h3>

      <div className="space-y-3 mb-8">
        {q.options.map((option) => {
          const selected = answers[q.id] === option.id;
          return (
            <button
              key={option.id}
              onClick={() => selectAnswer(option.id)}
              className={cn(
                "w-full text-left rounded-xl border-2 px-4 py-3 text-sm font-medium transition-colors",
                selected
                  ? "border-primary bg-orange-50 text-primary-dark"
                  : "border-border hover:border-primary-light text-secondary"
              )}
            >
              {option.text}
            </button>
          );
        })}
      </div>

      <div className="flex justify-between">
        <Button variant="outline" onClick={prev} disabled={current === 0}>
          Précédent
        </Button>
        {current < total - 1 ? (
          <Button onClick={next} disabled={!answers[q.id]}>
            Suivant
          </Button>
        ) : (
          <Button onClick={finish} disabled={Object.keys(answers).length < total}>
            Voir mes résultats
          </Button>
        )}
      </div>
    </div>
  );
}

"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ClipboardList, Eye, EyeOff, Pencil, Plus, Trash2 } from "lucide-react";
import { StandaloneQuiz } from "@/lib/types";
import {
  createStandaloneQuiz,
  updateStandaloneQuiz,
  toggleStandaloneQuizPublished,
  deleteStandaloneQuiz,
} from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const OPTION_IDS = ["a", "b", "c", "d"] as const;

interface DraftQuestion {
  key: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

function emptyQuestion(): DraftQuestion {
  return {
    key: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    question: "",
    options: ["", "", "", ""],
    correctIndex: 0,
    explanation: "",
  };
}

export function QuizzManager({ quizzes }: { quizzes: StandaloneQuiz[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [showForm, setShowForm] = useState(false);
  const [editingQuizId, setEditingQuizId] = useState<string | null>(null);
  const [theme, setTheme] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [questions, setQuestions] = useState<DraftQuestion[]>([emptyQuestion()]);
  const [error, setError] = useState<string | null>(null);
  const [pendingActionId, setPendingActionId] = useState<string | null>(null);

  function addQuestion() {
    setQuestions((prev) => [...prev, emptyQuestion()]);
  }

  function removeQuestion(key: string) {
    setQuestions((prev) => (prev.length > 1 ? prev.filter((q) => q.key !== key) : prev));
  }

  function updateQuestion(key: string, patch: Partial<DraftQuestion>) {
    setQuestions((prev) => prev.map((q) => (q.key === key ? { ...q, ...patch } : q)));
  }

  function updateOption(key: string, index: number, value: string) {
    setQuestions((prev) =>
      prev.map((q) => {
        if (q.key !== key) return q;
        const options = [...q.options] as [string, string, string, string];
        options[index] = value;
        return { ...q, options };
      })
    );
  }

  function resetForm() {
    setTheme("");
    setTitle("");
    setDescription("");
    setQuestions([emptyQuestion()]);
    setError(null);
    setEditingQuizId(null);
  }

  function openCreateForm() {
    resetForm();
    setShowForm(true);
  }

  function closeForm() {
    resetForm();
    setShowForm(false);
  }

  function openEditForm(quiz: StandaloneQuiz) {
    setEditingQuizId(quiz.id);
    setTheme(quiz.theme);
    setTitle(quiz.title);
    setDescription(quiz.description);
    setQuestions(
      quiz.questions.length > 0
        ? quiz.questions.map((q) => {
            const optionTexts = OPTION_IDS.map(
              (id) => q.options.find((o) => o.id === id)?.text ?? ""
            ) as [string, string, string, string];
            const correctIndex = Math.max(0, OPTION_IDS.indexOf(q.correctOptionId as (typeof OPTION_IDS)[number]));
            return {
              key: q.id,
              question: q.question,
              options: optionTexts,
              correctIndex: correctIndex as 0 | 1 | 2 | 3,
              explanation: q.explanation,
            };
          })
        : [emptyQuestion()]
    );
    setError(null);
    setShowForm(true);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!title.trim()) {
      setError("Le titre est obligatoire.");
      return;
    }
    for (const q of questions) {
      if (!q.question.trim() || q.options.some((o) => !o.trim())) {
        setError("Chaque question doit avoir un énoncé et 4 réponses complètes.");
        return;
      }
    }

    const payload = questions.map((q, i) => ({
      id: `q${i + 1}-${q.key}`,
      question: q.question.trim(),
      options: OPTION_IDS.map((id, idx) => ({ id, text: q.options[idx].trim() })),
      correctOptionId: OPTION_IDS[q.correctIndex],
      explanation: q.explanation.trim(),
    }));

    startTransition(async () => {
      const result = editingQuizId
        ? await updateStandaloneQuiz(editingQuizId, { theme, title, description, questions: payload })
        : await createStandaloneQuiz({ theme, title, description, questions: payload });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      resetForm();
      setShowForm(false);
      router.refresh();
    });
  }

  function handleTogglePublish(quiz: StandaloneQuiz) {
    setPendingActionId(quiz.id);
    startTransition(async () => {
      await toggleStandaloneQuizPublished(quiz.id, !quiz.published);
      setPendingActionId(null);
      router.refresh();
    });
  }

  function handleDelete(quiz: StandaloneQuiz) {
    if (!window.confirm(`Supprimer définitivement le quiz "${quiz.title}" ?`)) return;
    setPendingActionId(quiz.id);
    startTransition(async () => {
      await deleteStandaloneQuiz(quiz.id);
      setPendingActionId(null);
      router.refresh();
    });
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <ClipboardList className="h-5 w-5 text-primary" />
            <h3 className="font-bold text-secondary">Quizz obligatoires</h3>
          </div>
          <Button type="button" size="sm" variant={showForm ? "outline" : "default"} onClick={() => (showForm ? closeForm() : openCreateForm())}>
            {showForm ? "Annuler" : (
              <>
                <Plus className="h-4 w-4" /> Nouveau quiz
              </>
            )}
          </Button>
        </div>
        <p className="text-sm text-slate-600 mb-4">
          Un quiz créé ici reste masqué aux arbitres jusqu&apos;à ce que vous cliquiez sur &quot;Publier&quot;.
          Vous pouvez ainsi les préparer à l&apos;avance et les rendre visibles un par un, quand vous le
          décidez. Vous pouvez aussi modifier un quiz après coup, qu&apos;il soit publié ou non.
        </p>

        {showForm && (
          <form onSubmit={handleSubmit} className="space-y-5 rounded-xl border border-border p-5 mb-6 bg-surface">
            {editingQuizId && (
              <p className="text-xs font-semibold text-primary uppercase tracking-wide">Modification du quiz</p>
            )}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="quiz-theme">Thématique</Label>
                <Input id="quiz-theme" value={theme} onChange={(e) => setTheme(e.target.value)} placeholder="Ex : Règles fondamentales" className="mt-1" />
              </div>
              <div>
                <Label htmlFor="quiz-title">Titre du quiz</Label>
                <Input id="quiz-title" value={title} onChange={(e) => setTitle(e.target.value)} required className="mt-1" />
              </div>
            </div>
            <div>
              <Label htmlFor="quiz-description">Description (optionnelle)</Label>
              <Textarea id="quiz-description" value={description} onChange={(e) => setDescription(e.target.value)} className="mt-1" rows={2} />
            </div>

            <div className="space-y-4">
              {questions.map((q, i) => (
                <div key={q.key} className="rounded-lg border border-border p-4 bg-white space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-secondary">Question {i + 1}</p>
                    {questions.length > 1 && (
                      <Button type="button" size="sm" variant="ghost" onClick={() => removeQuestion(q.key)}>
                        <Trash2 className="h-3.5 w-3.5 text-danger" />
                      </Button>
                    )}
                  </div>
                  <div>
                    <Label htmlFor={`q-${q.key}`}>Énoncé</Label>
                    <Textarea
                      id={`q-${q.key}`}
                      value={q.question}
                      onChange={(e) => updateQuestion(q.key, { question: e.target.value })}
                      rows={2}
                      className="mt-1"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {q.options.map((opt, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <input
                          type="radio"
                          name={`correct-${q.key}`}
                          checked={q.correctIndex === idx}
                          onChange={() => updateQuestion(q.key, { correctIndex: idx as 0 | 1 | 2 | 3 })}
                          className="shrink-0"
                          aria-label={`Réponse ${OPTION_IDS[idx].toUpperCase()} correcte`}
                        />
                        <Input
                          value={opt}
                          onChange={(e) => updateOption(q.key, idx, e.target.value)}
                          placeholder={`Réponse ${OPTION_IDS[idx].toUpperCase()}`}
                        />
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-slate-400">Cochez le rond devant la bonne réponse.</p>
                  <div>
                    <Label htmlFor={`exp-${q.key}`}>Explication (affichée après la réponse)</Label>
                    <Textarea
                      id={`exp-${q.key}`}
                      value={q.explanation}
                      onChange={(e) => updateQuestion(q.key, { explanation: e.target.value })}
                      rows={2}
                      className="mt-1"
                    />
                  </div>
                </div>
              ))}
            </div>

            <Button type="button" variant="outline" size="sm" onClick={addQuestion}>
              <Plus className="h-4 w-4" /> Ajouter une question
            </Button>

            {error && <p className="text-sm text-danger">{error}</p>}

            <div className="flex justify-end">
              <Button type="submit" disabled={isPending}>
                {isPending
                  ? "Enregistrement..."
                  : editingQuizId
                  ? "Enregistrer les modifications"
                  : "Créer le quiz (masqué par défaut)"}
              </Button>
            </div>
          </form>
        )}

        {quizzes.length === 0 ? (
          <p className="text-slate-500 text-sm rounded-xl border border-dashed border-border p-6 text-center">
            Aucun quiz créé pour le moment.
          </p>
        ) : (
          <div className="space-y-3">
            {quizzes.map((quiz) => (
              <div key={quiz.id} className="rounded-xl border border-border p-4 flex flex-wrap items-center gap-4">
                <div className="flex-1 min-w-[200px]">
                  <p className="font-semibold text-secondary text-sm">
                    {quiz.title} {quiz.theme && <span className="text-slate-400 font-normal">— {quiz.theme}</span>}
                  </p>
                  <p className="text-xs text-slate-500">{quiz.questions.length} question(s)</p>
                </div>
                <Badge variant={quiz.published ? "success" : "warning"}>
                  {quiz.published ? "Publié" : "Masqué"}
                </Badge>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={isPending}
                    onClick={() => openEditForm(quiz)}
                  >
                    <Pencil className="h-3.5 w-3.5" /> Modifier
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={isPending && pendingActionId === quiz.id}
                    onClick={() => handleTogglePublish(quiz)}
                  >
                    {quiz.published ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" /> Masquer
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" /> Publier
                      </>
                    )}
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    disabled={isPending && pendingActionId === quiz.id}
                    onClick={() => handleDelete(quiz)}
                  >
                    <Trash2 className="h-3.5 w-3.5 text-danger" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ClipboardCheck, CheckCircle2 } from "lucide-react";
import { getCurrentReferee, getPublishedQuizzes, getMyStandaloneQuizResults } from "@/lib/actions";
import { RefereeLoginForm } from "@/components/dashboard/referee-login-form";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Quizz",
  description: "Quizz obligatoires du club, à réaliser thème par thème.",
};

export const dynamic = "force-dynamic";

export default async function QuizzPage() {
  const referee = await getCurrentReferee();

  return (
    <div className="container-page py-16">
      <div className="max-w-2xl mb-10">
        <span className="text-primary font-bold text-sm uppercase tracking-wide">Quizz</span>
        <h1 className="text-4xl font-black text-secondary mt-2 mb-4">Quizz obligatoires</h1>
        <p className="text-slate-600 leading-relaxed">
          Les quizz mis en ligne par le club, à réaliser par thématique. De nouveaux quizz sont ajoutés
          progressivement.
        </p>
      </div>

      {!referee ? <RefereeLoginForm /> : <QuizzList />}
    </div>
  );
}

async function QuizzList() {
  const [quizzes, results] = await Promise.all([getPublishedQuizzes(), getMyStandaloneQuizResults()]);

  if (quizzes.length === 0) {
    return (
      <p className="text-slate-500 text-sm rounded-xl border border-dashed border-border p-8 text-center">
        Aucun quiz disponible pour le moment. Revenez bientôt !
      </p>
    );
  }

  const byTheme = new Map<string, typeof quizzes>();
  for (const quiz of quizzes) {
    const key = quiz.theme || "Général";
    byTheme.set(key, [...(byTheme.get(key) ?? []), quiz]);
  }

  return (
    <div className="space-y-10">
      {[...byTheme.entries()].map(([theme, themeQuizzes]) => (
        <div key={theme}>
          <h2 className="text-xl font-black text-secondary mb-4">{theme}</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {themeQuizzes.map((quiz) => {
              const bestResult = results
                .filter((r) => r.quiz_id === quiz.id)
                .sort((a, b) => b.score / b.total - a.score / a.total)[0];
              const done = Boolean(bestResult);
              return (
                <Link key={quiz.id} href={`/quizz/${quiz.id}`}>
                  <Card className="h-full hover:border-primary transition-colors">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <ClipboardCheck className="h-6 w-6 text-primary shrink-0" />
                        {done && (
                          <Badge variant="success" className="shrink-0">
                            <CheckCircle2 className="h-3 w-3" /> Fait
                          </Badge>
                        )}
                      </div>
                      <h3 className="font-bold text-secondary mb-1">{quiz.title}</h3>
                      {quiz.description && <p className="text-sm text-slate-500 mb-2">{quiz.description}</p>}
                      <p className="text-xs text-slate-400">
                        {quiz.questions.length} question{quiz.questions.length > 1 ? "s" : ""}
                        {done && bestResult && ` — Meilleur score : ${Math.round((bestResult.score / bestResult.total) * 100)}%`}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

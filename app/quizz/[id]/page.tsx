import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getCurrentReferee, getPublishedQuizById } from "@/lib/actions";
import { RefereeLoginForm } from "@/components/dashboard/referee-login-form";
import { QuizPlayer } from "@/components/quizz/quiz-player";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const quiz = await getPublishedQuizById(id);
  return { title: quiz ? quiz.title : "Quiz" };
}

export default async function QuizzDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const referee = await getCurrentReferee();
  const quiz = await getPublishedQuizById(id);

  if (!quiz) notFound();

  return (
    <div className="container-page py-16">
      <div className="max-w-2xl mb-10">
        <Link href="/quizz" className="inline-flex items-center gap-1 text-sm text-primary hover:underline mb-4">
          <ArrowLeft className="h-4 w-4" /> Tous les quizz
        </Link>
        <span className="text-primary font-bold text-sm uppercase tracking-wide">{quiz.theme || "Quiz"}</span>
        <h1 className="text-4xl font-black text-secondary mt-2 mb-4">{quiz.title}</h1>
        {quiz.description && <p className="text-slate-600 leading-relaxed">{quiz.description}</p>}
      </div>

      {!referee ? <RefereeLoginForm /> : <QuizPlayer quizId={quiz.id} questions={quiz.questions} />}
    </div>
  );
}

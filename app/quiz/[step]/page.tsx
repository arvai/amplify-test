import { redirect } from "next/navigation";
import QuizQuestion from "@/components/QuizQuestion";
import { QUESTIONS } from "@/lib/quiz-data";

export const instant = false;

type QuizStepPageProps = {
  params: Promise<{ step: string }>;
  searchParams: Promise<{ score?: string }>;
};

export default async function QuizStepPage({
  params,
  searchParams,
}: QuizStepPageProps) {
  const { step: stepParam } = await params;
  const { score: scoreParam } = await searchParams;

  const step = Number(stepParam);
  if (!Number.isInteger(step) || step < 1 || step > QUESTIONS.length) {
    redirect("/quiz/1");
  }

  const parsedScore = Number(scoreParam ?? 0);
  const currentScore =
    Number.isInteger(parsedScore) && parsedScore >= 0 ? parsedScore : 0;

  const question = QUESTIONS[step - 1];
  const progress = ((step - 1) / QUESTIONS.length) * 100;

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 p-4 font-sans text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <main className="w-full max-w-lg rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight">Villám Kvíz</h1>
          <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
            {step} / {QUESTIONS.length}
          </span>
        </div>

        <div className="mb-6 h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
          <div
            className="h-full rounded-full bg-blue-600 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <QuizQuestion
          question={question}
          step={step}
          total={QUESTIONS.length}
          currentScore={currentScore}
        />
      </main>
    </div>
  );
}

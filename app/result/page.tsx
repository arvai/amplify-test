import Link from "next/link";
import { QUESTIONS } from "@/lib/quiz-data";

export const instant = false;

type ResultPageProps = {
  searchParams: Promise<{ score?: string; total?: string }>;
};

export default async function ResultPage({ searchParams }: ResultPageProps) {
  const { score: scoreParam, total: totalParam } = await searchParams;

  const total = Number(totalParam) || QUESTIONS.length;
  const parsedScore = Number(scoreParam ?? 0);
  const score =
    Number.isInteger(parsedScore) && parsedScore >= 0
      ? Math.min(parsedScore, total)
      : 0;

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 p-4 font-sans text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <main className="w-full max-w-lg rounded-2xl border border-zinc-200 bg-white p-6 text-center shadow-sm sm:p-8 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-6 h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
          <div className="h-full w-full rounded-full bg-blue-600" />
        </div>

        <p className="mb-2 text-sm font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Végeredmény
        </p>
        <p className="mb-3 text-4xl font-bold">
          {score} / {total}
        </p>
        <p className="mb-8 text-zinc-600 dark:text-zinc-400">
          {score === total
            ? "Tökéletes! Minden válaszod helyes volt."
            : score >= 3
              ? "Szép munka! Jó eredményt értél el."
              : "Érdemes még egy kört futni vele!"}
        </p>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/quiz/1"
            className="w-full rounded-xl bg-blue-600 px-5 py-3 font-medium text-white transition-colors hover:bg-blue-700"
          >
            Újrakezdés
          </Link>
          <Link
            href="/"
            className="w-full rounded-xl border border-zinc-200 px-5 py-3 font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Főoldal
          </Link>
        </div>
      </main>
    </div>
  );
}

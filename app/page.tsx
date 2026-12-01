import Link from "next/link";
import { QUESTIONS } from "@/lib/quiz-data";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 p-4 font-sans text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <main className="w-full max-w-lg rounded-2xl border border-zinc-200 bg-white p-6 text-center shadow-sm sm:p-8 dark:border-zinc-800 dark:bg-zinc-900">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          Next.js SSR Demo
        </p>
        <h1 className="mb-3 text-3xl font-bold tracking-tight">Villám Kvíz</h1>
        <p className="mb-8 text-sm text-zinc-600 dark:text-zinc-400">
          {QUESTIONS.length} rövid kérdés webfejlesztésből. Minden kérdés külön
          URL-en, szerveroldali rendereléssel (SSR) töltődik be.
        </p>
        <Link
          href="/quiz/1"
          className="inline-block w-full rounded-xl bg-blue-600 px-5 py-3 font-medium text-white transition-colors hover:bg-blue-700"
        >
          Kvíz indítása
        </Link>
      </main>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import type { Question } from "@/lib/quiz-data";

type QuizQuestionProps = {
  question: Question;
  step: number;
  total: number;
  currentScore: number;
};

export default function QuizQuestion({
  question,
  step,
  total,
  currentScore,
}: QuizQuestionProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const hasAnswered = selectedIndex !== null;
  const isCorrectAnswer = selectedIndex === question.correctIndex;
  const nextScore = currentScore + (isCorrectAnswer ? 1 : 0);

  const nextHref =
    step < total
      ? `/quiz/${step + 1}?score=${nextScore}`
      : `/result?score=${nextScore}&total=${total}`;

  return (
    <div>
      <h2 className="mb-5 text-lg font-semibold leading-snug">
        {question.question}
      </h2>

      <div className="flex flex-col gap-3">
        {question.options.map((option, idx) => {
          const isSelected = selectedIndex === idx;
          const isCorrect = idx === question.correctIndex;

          let buttonStyle =
            "border-zinc-200 bg-white hover:border-blue-400 hover:bg-blue-50/50 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-blue-500 dark:hover:bg-blue-950/30";

          if (hasAnswered) {
            if (isCorrect) {
              buttonStyle =
                "border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/40 dark:text-emerald-200";
            } else if (isSelected) {
              buttonStyle =
                "border-red-500 bg-red-50 text-red-900 dark:border-red-500 dark:bg-red-950/40 dark:text-red-200";
            } else {
              buttonStyle =
                "border-zinc-200 bg-zinc-50 text-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-500";
            }
          }

          return (
            <button
              key={option}
              onClick={() => !hasAnswered && setSelectedIndex(idx)}
              disabled={hasAnswered}
              className={`w-full rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${
                hasAnswered ? "cursor-default" : "cursor-pointer"
              } ${buttonStyle}`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {hasAnswered && (
        <Link
          href={nextHref}
          className="mt-6 block w-full rounded-xl bg-zinc-900 px-5 py-3 text-center font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          {step < total ? "Következő kérdés" : "Eredmény megtekintése"}
        </Link>
      )}
    </div>
  );
}

"use client";

import { useState } from "react";

type Question = {
  question: string;
  options: string[];
  correctIndex: number;
};

const QUESTIONS: Question[] = [
  {
    question: "Melyik nyelv alapjaira épül a TypeScript?",
    options: ["Python", "JavaScript", "Java", "C#"],
    correctIndex: 1,
  },
  {
    question: "Melyik cég fejleszti a Next.js keretrendszert?",
    options: ["Meta", "Google", "Vercel", "Microsoft"],
    correctIndex: 2,
  },
  {
    question: "Mit jelent a CSS rövidítés?",
    options: [
      "Cascading Style Sheets",
      "Computer Style System",
      "Creative Styling Syntax",
      "Coded Sheet Structure",
    ],
    correctIndex: 0,
  },
  {
    question: "Melyik HTTP státuszkód jelenti azt, hogy 'Not Found'?",
    options: ["200", "301", "404", "500"],
    correctIndex: 2,
  },
  {
    question: "Melyik parancs indítja el a Next.js fejlesztői szervert?",
    options: ["npm run build", "npm run dev", "npm test", "npm init"],
    correctIndex: 1,
  },
];

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = QUESTIONS[currentIndex];
  const hasAnswered = selectedIndex !== null;

  function handleSelect(index: number) {
    if (hasAnswered) return;
    setSelectedIndex(index);
    if (index === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  }

  function handleNext() {
    if (currentIndex + 1 < QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedIndex(null);
    } else {
      setIsFinished(true);
    }
  }

  function handleRestart() {
    setCurrentIndex(0);
    setSelectedIndex(null);
    setScore(0);
    setIsFinished(false);
  }

  const progress = ((currentIndex + (isFinished ? 1 : 0)) / QUESTIONS.length) * 100;

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 p-4 font-sans text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <main className="w-full max-w-lg rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight">Villám Kvíz</h1>
          {!isFinished && (
            <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
              {currentIndex + 1} / {QUESTIONS.length}
            </span>
          )}
        </div>

        <div className="mb-6 h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
          <div
            className="h-full rounded-full bg-blue-600 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {isFinished ? (
          <div className="py-4 text-center">
            <p className="mb-2 text-sm font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Végeredmény
            </p>
            <p className="mb-3 text-4xl font-bold">
              {score} / {QUESTIONS.length}
            </p>
            <p className="mb-8 text-zinc-600 dark:text-zinc-400">
              {score === QUESTIONS.length
                ? "Tökéletes! Minden válaszod helyes volt."
                : score >= 3
                  ? "Szép munka! Jó eredményt értél el."
                  : "Érdemes még egy kört futni vele!"}
            </p>
            <button
              onClick={handleRestart}
              className="w-full cursor-pointer rounded-xl bg-blue-600 px-5 py-3 font-medium text-white transition-colors hover:bg-blue-700"
            >
              Újrakezdés
            </button>
          </div>
        ) : (
          <div>
            <h2 className="mb-5 text-lg font-semibold leading-snug">
              {currentQuestion.question}
            </h2>

            <div className="flex flex-col gap-3">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = selectedIndex === idx;
                const isCorrect = idx === currentQuestion.correctIndex;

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
                    onClick={() => handleSelect(idx)}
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
              <button
                onClick={handleNext}
                className="mt-6 w-full cursor-pointer rounded-xl bg-zinc-900 px-5 py-3 font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                {currentIndex + 1 < QUESTIONS.length
                  ? "Következő kérdés"
                  : "Eredmény megtekintése"}
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

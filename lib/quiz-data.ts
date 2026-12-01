export type Question = {
  question: string;
  options: string[];
  correctIndex: number;
};

export const QUESTIONS: Question[] = [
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

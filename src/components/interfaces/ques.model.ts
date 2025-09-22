export type Question = {
  category: string;
  difficulty: string;
  type: "multiple" | "boolean";
  question: string;
  correct: string;
  choices: string[];
};

export type Props = {
  category: number;
  amount?: number;
  difficulty?: "easy" | "medium" | "hard";
  type?: "boolean" | "multiple";
};


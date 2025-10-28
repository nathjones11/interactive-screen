
export enum Page {
  Home,
  TopicSelection,
  Journey,
  Quiz,
  Result,
}

export enum JourneyType {
  Beginner = 'Beginner',
  Advanced = 'Advanced',
}

export interface Topic {
  id: number;
  title: string;
}

export interface QuizQuestion {
  question: string;
  scenario: string;
  answers: {
    text: string;
    isCorrect: boolean;
  }[];
  feedback: {
    correct: string;
    incorrect: string;
  };
}

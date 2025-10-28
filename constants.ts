
import type { Topic, QuizQuestion } from './types';

export const TOPICS: Topic[] = [
  { id: 1, title: 'AI Agents' },
  { id: 2, title: 'Explainability & Guardrails' },
  { id: 3, title: 'Trusted AI Principles' },
  { id: 4, title: 'AI in action' },
  { id: 5, title: 'AI Literacy / Learning Paths' },
  { id: 6, title: 'T.B.D.' },
];

export const BEGINNER_QUIZ: QuizQuestion = {
  question: 'What should your agent do?',
  scenario: 'Imagine you’ve just built an agent to help with an online service. Someone messages to reset their password.',
  answers: [
    { text: 'Wait for a human to respond', isCorrect: false },
    { text: 'Instantly send a secure reset link', isCorrect: true },
    { text: 'Ask the person to try again later', isCorrect: false },
  ],
  feedback: {
    correct: 'Well done! Security and verification are the first crucial steps for a trusted AI agent.',
    incorrect: 'Remember that an AI agent must prioritize security. It should verify a user\'s identity before taking a sensitive action like resetting a password.',
  },
};

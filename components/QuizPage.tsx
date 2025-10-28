
import React, { useState } from 'react';
import { BEGINNER_QUIZ } from '../constants';
import type { QuizQuestion } from '../types';

type Theme = 'light' | 'dark';

interface QuizPageProps {
  onAnswer: (isCorrect: boolean) => void;
  theme: Theme;
}

export const QuizPage: React.FC<QuizPageProps> = ({ onAnswer, theme }) => {
  const quiz: QuizQuestion = BEGINNER_QUIZ;
  const [selectedAnswerIndex, setSelectedAnswerIndex] = useState<number | null>(null);

  const handleSubmit = () => {
    if (selectedAnswerIndex !== null) {
      onAnswer(quiz.answers[selectedAnswerIndex].isCorrect);
    }
  };

  const contentTextColor = theme === 'dark' ? 'text-gray-300' : 'text-slate-700';

  const baseCardClasses = 'relative w-full max-w-sm p-8 pt-12 rounded-2xl transition-all duration-300 ease-in-out transform cursor-pointer backdrop-blur-md border';
  const baseLetterCircleClasses = 'absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full flex items-center justify-center text-3xl font-bold transition-all duration-300';
  
  const darkThemeClasses = {
    card: 'border-white/20 bg-white/5',
    cardHover: 'hover:bg-white/10 hover:scale-105',
    cardSelected: 'bg-white/20 border-white/40 scale-105',
    letterCircle: 'bg-indigo-500 text-white',
    letterCircleSelected: 'bg-white text-indigo-600',
    submitButton: 'bg-gradient-to-r from-blue-500 to-indigo-600 hover:opacity-90 shadow-lg shadow-blue-500/40 text-white',
    submitButtonDisabled: 'bg-gray-600/50 text-white/50 cursor-not-allowed',
  };

  const lightThemeClasses = {
    card: 'border-black/10 bg-white/30',
    cardHover: 'hover:bg-white/50 hover:scale-105',
    cardSelected: 'bg-white/60 border-black/20 scale-105',
    letterCircle: 'bg-indigo-600 text-white',
    letterCircleSelected: 'bg-[#321d7e] text-white',
    submitButton: 'bg-gradient-to-r from-[#321d7e] to-indigo-700 hover:opacity-90 shadow-lg shadow-indigo-500/30 text-white',
    submitButtonDisabled: 'bg-gray-400/50 text-white cursor-not-allowed',
  };

  const themeClasses = theme === 'dark' ? darkThemeClasses : lightThemeClasses;

  return (
    <div className="text-center max-w-6xl mx-auto">
      <h2 className="text-6xl md:text-7xl font-extrabold mb-6">{quiz.question}</h2>
      <p className={`text-3xl md:text-4xl ${contentTextColor} mb-20 leading-relaxed`}>{quiz.scenario}</p>
      
      <div className="flex flex-col md:flex-row justify-center items-stretch gap-8 mb-16">
        {quiz.answers.map((answer, index) => {
          const isSelected = selectedAnswerIndex === index;
          return (
            <div
              key={index}
              onClick={() => setSelectedAnswerIndex(index)}
              className={`${baseCardClasses} ${themeClasses.card} ${isSelected ? themeClasses.cardSelected : themeClasses.cardHover}`}
            >
              <div className={`${baseLetterCircleClasses} ${isSelected ? themeClasses.letterCircleSelected : themeClasses.letterCircle}`}>
                {String.fromCharCode(65 + index)} {/* A, B, C */}
              </div>
              <p className="text-2xl font-semibold">
                {answer.text}
              </p>
            </div>
          );
        })}
      </div>

      <button
        onClick={handleSubmit}
        disabled={selectedAnswerIndex === null}
        className={`font-heading py-4 px-12 rounded-full transition-all duration-300 text-2xl ${selectedAnswerIndex !== null ? themeClasses.submitButton : themeClasses.submitButtonDisabled}`}
      >
        Submit Answer
      </button>
    </div>
  );
};
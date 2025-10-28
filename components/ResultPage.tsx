
import React from 'react';
import { BEGINNER_QUIZ } from '../constants';
import { LargeButton } from './common/LargeButton';
import { CheckCircleIcon, XCircleIcon } from './common/Icons';

type Theme = 'light' | 'dark';

interface ResultPageProps {
  isCorrect: boolean;
  onNextJourney: () => void;
  theme: Theme;
}

export const ResultPage: React.FC<ResultPageProps> = ({ isCorrect, onNextJourney, theme }) => {
  const title = isCorrect ? "Exactly!" : "Close, but not quite...";
  const feedback = isCorrect ? BEGINNER_QUIZ.feedback.correct : BEGINNER_QUIZ.feedback.incorrect;
  const Icon = isCorrect ? CheckCircleIcon : XCircleIcon;
  
  const iconColor = isCorrect 
    ? (theme === 'dark' ? 'text-green-400' : 'text-green-500') 
    : (theme === 'dark' ? 'text-red-400' : 'text-red-500');
    
  const contentTextColor = theme === 'dark' ? 'text-gray-300' : 'text-slate-700';
  
  return (
    <div className="text-center max-w-5xl mx-auto">
      <div className="flex justify-center mb-8">
        <Icon className={`w-32 h-32 ${iconColor}`} />
      </div>
      <h2 className="text-6xl md:text-8xl font-extrabold mb-6">{title}</h2>
      <p className={`text-3xl md:text-4xl ${contentTextColor} mb-16 leading-relaxed`}>{feedback}</p>
      <div className="max-w-md mx-auto">
        <LargeButton onClick={onNextJourney} theme={theme}>
          Choose Another Topic
        </LargeButton>
      </div>
    </div>
  );
};

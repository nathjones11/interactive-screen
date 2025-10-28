
import React, { useState } from 'react';
import type { Topic } from '../types';

type Theme = 'light' | 'dark';

interface JourneyContentPageProps {
  topic: Topic;
  onNavigateToQuiz: () => void;
  theme: Theme;
}

// Updated journey steps to be more conversational and fit the new design
const journeySteps = [
  {
    title: "AI in Action",
    content: "Picture this: You're locked out of your account and need a password reset. Instead of waiting for help, you send a message to an AI agent and bam!<br/><br/>It's got you covered in no time.",
  },
  {
    title: "What can it do?",
    content: "AI helps with daily tasks, so you can focus on what's most important. From simple lookups to complex problem-solving, agents act as your intelligent assistants.<br/><br/>They learn, adapt, and can even predict what you'll need next.",
  },
  {
    title: "Why it's smart",
    content: "AI agents are powered by Generative AI and Large Language Models (LLMs). It’s this mix that makes them powerful.<br/><br/>But remember, without relevant, trusted data, they’re nothing.",
  }
];

export const JourneyContentPage: React.FC<JourneyContentPageProps> = ({ topic, onNavigateToQuiz, theme }) => {
  const [step, setStep] = useState(0);

  const currentStep = journeySteps[step];
  const isLastStep = step === journeySteps.length - 1;
  const progress = ((step + 1) / journeySteps.length) * 100;

  const handleNext = () => {
    if (isLastStep) {
      onNavigateToQuiz();
    } else {
      setStep(s => s + 1);
    }
  };

  const contentTextColor = theme === 'dark' ? 'text-gray-300' : 'text-slate-700';
  
  const primaryButtonClasses = {
    dark: 'bg-gradient-to-r from-blue-500 to-indigo-600 hover:opacity-90 shadow-lg shadow-blue-500/40 text-white',
    light: 'bg-gradient-to-r from-[#321d7e] to-indigo-700 hover:opacity-90 shadow-lg shadow-indigo-500/30 text-white',
  };
  
  const secondaryButtonClasses = {
    dark: 'bg-transparent border border-white/40 text-white/80 hover:bg-white/10',
    light: 'bg-transparent border border-[#321d7e]/40 text-[#321d7e] hover:bg-[#321d7e]/10',
  };

  return (
    <div className="min-h-screen w-full flex flex-col justify-between p-8 sm:p-12 md:p-16 animate-fade-in-up">
      {/* Main Content */}
      <div className="flex-grow flex flex-col justify-center">
        <div className="max-w-4xl">
          <h2 className="text-6xl md:text-7xl font-extrabold mb-8 text-left">{currentStep.title}</h2>
          <p 
            className={`text-2xl md:text-3xl ${contentTextColor} leading-relaxed text-left`}
            dangerouslySetInnerHTML={{ __html: currentStep.content }}
          />
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="w-full">
        {/* Progress Bar */}
        <div className="relative w-full h-1 bg-white/20 rounded-full mb-6">
          <div 
            className="absolute top-0 left-0 h-1 bg-white rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
           <div 
            className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full transition-all duration-500 ease-out"
            style={{ left: `calc(${progress}% - 8px)` }}
          ></div>
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-end gap-6">
          <p className={`text-lg font-medium ${theme === 'dark' ? 'text-white/70' : 'text-slate-600'}`}>
            Want to see what that looks like in action?
          </p>
          <button 
            onClick={handleNext}
            className={`font-heading py-3 px-6 rounded-full transition-all duration-300 text-lg ${secondaryButtonClasses[theme]}`}
          >
            Skip This Step
          </button>
          <button 
            onClick={handleNext}
            className={`font-heading py-3 px-8 rounded-full transition-all duration-300 text-lg ${primaryButtonClasses[theme]}`}
          >
            {isLastStep ? 'Take the Quiz' : 'Lets Go! →'}
          </button>
        </div>
      </div>
    </div>
  );
};
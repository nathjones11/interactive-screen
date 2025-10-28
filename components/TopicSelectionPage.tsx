
import React from 'react';
import type { JourneyType, Topic } from '../types';
import { TOPICS } from '../constants';

type Theme = 'light' | 'dark';

interface TopicSelectionPageProps {
  journeyType: JourneyType;
  onTopicSelect: (topic: Topic) => void;
  theme: Theme;
}

export const TopicSelectionPage: React.FC<TopicSelectionPageProps> = ({ journeyType, onTopicSelect, theme }) => {
  const descriptionColor = theme === 'dark' ? 'text-gray-300' : 'text-slate-700';

  const baseButtonClasses = 'w-full text-left p-6 rounded-2xl transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-indigo-400';
  
  const darkThemeClasses = {
    enabled: 'bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20',
    disabled: 'bg-white/5 cursor-not-allowed',
    textEnabled: 'text-white',
    textDisabled: 'text-white/30',
  };
  
  const lightThemeClasses = {
    enabled: 'bg-white/30 backdrop-blur-md border border-black/10 hover:bg-white/50',
    disabled: 'bg-black/5 cursor-not-allowed',
    textEnabled: 'text-[#321d7e]',
    textDisabled: 'text-[#321d7e]/50',
  };

  const themeClasses = theme === 'dark' ? darkThemeClasses : lightThemeClasses;

  return (
    <div className="text-left">
      <h2 className="text-6xl md:text-7xl font-extrabold mb-6">Explore a Topic</h2>
      <p className={`text-2xl md:text-3xl ${descriptionColor} max-w-4xl mx-auto mb-16`}>
        Discover how AI is shaping the world around us. Choose a topic and explore the basics or dive deeper to discover more.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {TOPICS.map((topic) => {
          const isTBD = topic.title === 'T.B.D.';
          return (
            <button 
              key={topic.id} 
              onClick={() => onTopicSelect(topic)} 
              disabled={isTBD}
              className={`${baseButtonClasses} ${isTBD ? themeClasses.disabled : themeClasses.enabled}`}
            >
              <span className={`text-2xl font-heading ${isTBD ? themeClasses.textDisabled : themeClasses.textEnabled}`}>
                {topic.title}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
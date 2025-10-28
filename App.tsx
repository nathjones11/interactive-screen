import React, { useState, useCallback } from 'react';
import { Page, JourneyType } from './types';
import type { Topic } from './types';
import { HomePage } from './components/HomePage';
import { TopicSelectionPage } from './components/TopicSelectionPage';
import { JourneyContentPage } from './components/JourneyContentPage';
import { QuizPage } from './components/QuizPage';
import { ResultPage } from './components/ResultPage';
import { PageWrapper } from './components/common/PageWrapper';
import { HomeIcon, BackArrowIcon } from './components/common/Icons';

type Theme = 'light' | 'dark';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const [journeyType, setJourneyType] = useState<JourneyType | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [quizResult, setQuizResult] = useState<boolean | null>(null);

  const theme: Theme = journeyType === JourneyType.Beginner ? 'light' : 'dark';

  const goToHome = useCallback(() => {
    setCurrentPage(Page.Home);
    setJourneyType(null);
    setSelectedTopic(null);
    setQuizResult(null);
  }, []);

  const goBack = useCallback(() => {
    switch (currentPage) {
      case Page.TopicSelection:
        goToHome();
        break;
      case Page.Journey:
        setCurrentPage(Page.TopicSelection);
        break;
      case Page.Quiz:
        setCurrentPage(Page.Journey);
        break;
      case Page.Result:
        setCurrentPage(Page.Quiz);
        break;
      default:
        break;
    }
  }, [currentPage, goToHome]);

  const handleJourneySelect = useCallback((journey: JourneyType) => {
    setJourneyType(journey);
    setCurrentPage(Page.TopicSelection);
  }, []);

  const handleTopicSelect = useCallback((topic: Topic) => {
    setSelectedTopic(topic);
    setCurrentPage(Page.Journey);
  }, []);

  const handleNavigateToQuiz = useCallback(() => {
    setCurrentPage(Page.Quiz);
  }, []);
  
  const handleAnswer = useCallback((isCorrect: boolean) => {
    setQuizResult(isCorrect);
    setCurrentPage(Page.Result);
  }, []);

  const handleNextJourney = useCallback(() => {
    if (journeyType) {
        setSelectedTopic(null);
        setQuizResult(null);
        setCurrentPage(Page.TopicSelection);
    } else {
        goToHome();
    }
  }, [journeyType, goToHome]);

  const renderContent = () => {
    switch (currentPage) {
      case Page.Home:
        return <HomePage onJourneySelect={handleJourneySelect} />;
      case Page.TopicSelection:
        if (!journeyType) {
          goToHome();
          return null;
        }
        return <PageWrapper><TopicSelectionPage journeyType={journeyType} onTopicSelect={handleTopicSelect} theme={theme} /></PageWrapper>;
      case Page.Journey:
        if (!selectedTopic) {
          goToHome();
          return null;
        }
        return <JourneyContentPage topic={selectedTopic} onNavigateToQuiz={handleNavigateToQuiz} theme={theme} />;
      case Page.Quiz:
        return <PageWrapper><QuizPage onAnswer={handleAnswer} theme={theme} /></PageWrapper>;
      case Page.Result:
        if (quizResult === null) {
          goToHome();
          return null;
        }
        return <PageWrapper><ResultPage isCorrect={quizResult} onNextJourney={handleNextJourney} theme={theme} /></PageWrapper>;
      default:
        return <HomePage onJourneySelect={handleJourneySelect} />;
    }
  };

  const lightThemeStyle: React.CSSProperties = {
    ['--_gradient-blend-mode' as any]: 'normal',
    ['--_gradient-blur' as any]: '0px',
    background: 'radial-gradient(at 10% 86%, #b3e8fe 0px, transparent 50%), radial-gradient(at 89% 95%, #4938FF 0px, transparent 50%), radial-gradient(at 82% 37%, #9fc4fc 0px, transparent 50%) #f4f4f4',
    mixBlendMode: 'var(--_gradient-blend-mode)' as any,
  };

  const advancedThemeStyle: React.CSSProperties = {
    ['--_gradient-blend-mode' as any]: 'normal',
    ['--_gradient-blur' as any]: '0px',
    background: 'radial-gradient(at 10% 86%, #b3e8fe 0px, transparent 50%), radial-gradient(at 89% 95%, #4938FF 0px, transparent 50%), radial-gradient(at 82% 37%, #9fc4fc 0px, transparent 50%), radial-gradient(at 81.4% 72.3%, #8f69cd 0px, transparent 50%) #321d7e',
    mixBlendMode: 'var(--_gradient-blend-mode)' as any,
  };

  const mainClasses = "min-h-screen w-full relative overflow-hidden transition-colors duration-500";
  const darkThemeClasses = "text-white";
  const lightThemeClasses = "text-[#321d7e]";

  const getThemeStyle = () => {
    if (currentPage === Page.Home) return {};
    if (theme === 'light') return lightThemeStyle;
    return advancedThemeStyle;
  }

  return (
    <main
      className={`${mainClasses} ${theme === 'light' ? lightThemeClasses : darkThemeClasses}`}
      style={getThemeStyle()}
    >
      <header className="fixed top-0 left-0 w-full p-8 z-50">
        <img src="/salesforce-logo.png" alt="Salesforce Logo" className="h-10" />
      </header>

      <nav className="fixed top-1/2 left-8 -translate-y-1/2 z-50">
        <div className={`flex flex-col gap-4 p-3 rounded-full shadow-lg backdrop-blur-md transition-colors duration-500 ${theme === 'dark' ? 'bg-black/20' : 'bg-white/20'}`}>
          <button
            onClick={goToHome}
            className={`p-3 rounded-full transition-colors ${theme === 'dark' ? 'text-white hover:bg-white/20' : 'text-[#321d7e] hover:bg-black/10'}`}
            aria-label="Go to Home"
          >
            <HomeIcon className="w-8 h-8" />
          </button>
          <button
            onClick={goBack}
            disabled={currentPage === Page.Home}
            className={`p-3 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${theme === 'dark' ? 'text-white hover:bg-white/20' : 'text-[#321d7e] hover:bg-black/10'}`}
            aria-label="Go Back"
          >
            <BackArrowIcon className="w-8 h-8" />
          </button>
        </div>
      </nav>

      {renderContent()}
    </main>
  );
}

export default App;

import React from 'react';
import { JourneyType } from '../types';

export const HomePage: React.FC<{ onJourneySelect: (journey: JourneyType) => void; }> = ({ onJourneySelect }) => {
  const backgroundStyle: React.CSSProperties = {
    // CSS custom properties are set this way in React style objects
    ['--_gradient-blend-mode' as any]: 'normal',
    ['--_gradient-blur' as any]: '0px',
    background: 'radial-gradient(at 99.1% 0.4%, #b3e8fe 0px, transparent 50%), radial-gradient(at 50% 95%, #4938FF 0px, transparent 50%), radial-gradient(at 99.3% 46.9%, #9fc4fc 0px, transparent 50%), radial-gradient(at 16.3% 76.4%, #0F226A 0px, transparent 50%), radial-gradient(at 72% 92%, #0F226A 0px, transparent 50%), radial-gradient(at 53% 1%, #e622d9 0px, transparent 50%), radial-gradient(at 5% 47%, #8A29C5 0px, transparent 50%) #000000',
    // Fix: Cast to `any` to allow using a CSS variable for mixBlendMode, which is not strictly typed in React.CSSProperties.
    mixBlendMode: 'var(--_gradient-blend-mode)' as any,
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden p-8">
      
      {/* Background Visuals */}
      <div 
        className="absolute top-0 left-0 w-full h-full z-0"
        style={backgroundStyle}
      ></div>
      
      <div className="container mx-auto z-10 mt-16 lg:mt-0">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          
          {/* Left Content */}
          <div className="lg:w-1/2 text-center lg:text-left">
              <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight">
                  Welcome to the <br/> world of <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 via-teal-500 to-pink-400">AI Agents</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed">
                  Explore the basics or dive deeper to discover how AI Agents work and why they matter.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <button 
                      onClick={() => onJourneySelect(JourneyType.Beginner)}
                      className="font-heading bg-transparent border-2 border-white/50 text-white py-3 px-8 rounded-lg hover:bg-white/10 transition-all duration-300 text-xl"
                  >
                      Explore the Basics
                  </button>
                  <button 
                      onClick={() => onJourneySelect(JourneyType.Advanced)}
                      className="font-heading bg-transparent border-2 border-white/50 text-white py-3 px-8 rounded-lg hover:bg-white/10 transition-all duration-300 text-xl"
                  >
                      Discover More
                  </button>
              </div>
          </div>

          {/* Right Content - Spheres */}
          <div className="lg:w-1/2 flex justify-center lg:justify-end">
            <div className="relative w-[450px] h-[450px] hidden lg:block">
              {/* Dotted Lines */}
              <svg className="absolute w-full h-full opacity-40 -rotate-12" viewBox="0 0 500 500">
                  <path d="M 100 400 C 200 300, 250 150, 400 100" stroke="white" strokeWidth="2" fill="none" strokeDasharray="5,5" />
              </svg>

              {/* Spheres */}
              <div className="absolute w-44 h-44 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-center p-4 shadow-2xl animate-fade-in-up" style={{ bottom: '20px', left: '0px', animationDelay: '0.6s' }}>
                  <span className="text-lg font-semibold">What AI Agents Are</span>
              </div>
              <div className="absolute w-44 h-44 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-center p-4 shadow-2xl animate-fade-in-up" style={{ top: '120px', left: '150px', animationDelay: '0.3s' }}>
                  <span className="text-lg font-semibold">What they can do</span>
              </div>
              <div className="absolute w-44 h-44 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-center p-4 shadow-2xl animate-fade-in-up" style={{ top: '0px', right: '0px', animationDelay: '0s' }}>
                  <span className="text-lg font-semibold">What makes them smart</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
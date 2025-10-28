
import React from 'react';

interface PageWrapperProps {
  children: React.ReactNode;
}

export const PageWrapper: React.FC<PageWrapperProps> = ({ children }) => {
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 sm:p-8 md:p-12 overflow-y-auto">
      <div className="animate-fade-in-up w-full max-w-7xl mx-auto">
        {children}
      </div>
    </div>
  );
};

// Add fade-in animation to tailwind config if possible, or define in a style tag.
// For simplicity here, we'll assume a CSS animation `fade-in-up` is defined.
// In a real project, this would be in a global CSS file or configured in tailwind.config.js
const style = document.createElement('style');
style.innerHTML = `
  @keyframes fade-in-up {
    0% {
      opacity: 0;
      transform: translateY(20px);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }
  .animate-fade-in-up {
    animation: fade-in-up 0.7s ease-out forwards;
  }
`;
document.head.appendChild(style);

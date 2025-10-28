
import React from 'react';

type Theme = 'light' | 'dark';

interface LargeButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary';
  theme?: Theme;
}

export const LargeButton: React.FC<LargeButtonProps> = ({ onClick, children, className = '', variant = 'primary', theme = 'dark' }) => {
  const baseClasses = 'w-full text-center font-heading rounded-xl shadow-lg transform transition-all duration-300 ease-in-out focus:outline-none focus:ring-4';
  const sizeClasses = 'text-3xl md:text-4xl lg:text-5xl py-8 px-12';
  
  const variantClasses = {
    primary: {
      dark: 'bg-indigo-600 text-white hover:bg-indigo-500 active:scale-95 shadow-indigo-500/50 focus:ring-indigo-400',
      light: 'bg-[#321d7e] text-white hover:bg-indigo-800 active:scale-95 shadow-indigo-500/30 focus:ring-indigo-500',
    },
    secondary: {
      dark: 'bg-gray-700 text-white hover:bg-gray-600 active:scale-95 shadow-gray-700/50 focus:ring-gray-500',
      light: 'bg-white/50 text-[#321d7e] hover:bg-white/80 active:scale-95 shadow-gray-500/20 focus:ring-indigo-300 border border-black/10',
    },
  };

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${sizeClasses} ${variantClasses[variant][theme]} ${className}`}
    >
      {children}
    </button>
  );
};
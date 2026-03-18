import React from 'react';

interface HeaderProps {
  showLatin: boolean;
  setShowLatin: (v: boolean) => void;
  showTranslation: boolean;
  setShowTranslation: (v: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  showLatin,
  setShowLatin,
  showTranslation,
  setShowTranslation,
}) => {
  return (
    <header className="fixed top-0 left-0 w-full bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md z-40 border-b border-zinc-100 dark:border-zinc-800">
      <div className="max-w-md mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-lg font-bold text-emerald-800 dark:text-emerald-500">
          Panduan Doa
        </h1>
        
        <div className="flex gap-2">
          <button
            onClick={() => setShowLatin(!showLatin)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              showLatin
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400'
            }`}
          >
            Latin
          </button>
          <button
            onClick={() => setShowTranslation(!showTranslation)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              showTranslation
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400'
            }`}
          >
            Arti
          </button>
        </div>
      </div>
    </header>
  );
};

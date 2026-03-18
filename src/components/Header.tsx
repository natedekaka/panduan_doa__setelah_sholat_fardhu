import React from 'react';

export type ThemeName = 'default' | 'royal' | 'midnight' | 'earth';

interface HeaderProps {
  showLatin: boolean;
  setShowLatin: (v: boolean) => void;
  showTranslation: boolean;
  setShowTranslation: (v: boolean) => void;
  viewMode: 'guided' | 'list';
  setViewMode: (v: 'guided' | 'list') => void;
  currentTheme: ThemeName;
  onThemeChange: (theme: ThemeName) => void;
}

export const Header: React.FC<HeaderProps> = ({
  showLatin,
  setShowLatin,
  showTranslation,
  setShowTranslation,
  viewMode,
  setViewMode,
  currentTheme,
  onThemeChange,
}) => {
  const themes: { name: ThemeName; color: string }[] = [
    { name: 'default', color: '#059669' },
    { name: 'royal', color: '#2563eb' },
    { name: 'midnight', color: '#7c3aed' },
    { name: 'earth', color: '#b45309' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl z-50 border-b border-zinc-100 dark:border-zinc-800 shadow-sm transition-colors duration-500">
      <div className="max-w-xl mx-auto px-6 py-4 flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <div 
            className="flex flex-col cursor-pointer" 
            onClick={() => setViewMode('guided')}
          >
            <h1 className="text-xl font-black text-primary tracking-tight">
              NateDoa
            </h1>
            <span className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">
              Setelah Sholat
            </span>
          </div>
          
          <div className="flex gap-2 items-center">
            {/* Theme Picker Mini */}
            <div className="flex gap-1.5 mr-2">
              {themes.map((t) => (
                <button
                  key={t.name}
                  onClick={() => onThemeChange(t.name)}
                  className={`w-4 h-4 rounded-full border-2 transition-all ${
                    currentTheme === t.name ? 'border-zinc-400 scale-125' : 'border-transparent opacity-50'
                  }`}
                  style={{ backgroundColor: t.color }}
                  title={`Ganti Tema: ${t.name}`}
                />
              ))}
            </div>

            <button
              onClick={() => setViewMode(viewMode === 'guided' ? 'list' : 'guided')}
              className={`p-2 rounded-xl transition-all ${
                viewMode === 'list' 
                  ? 'bg-primary text-white shadow-lg' 
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
              }`}
            >
              <ListIcon />
            </button>
            
            <div className="w-[1px] h-6 bg-zinc-200 dark:bg-zinc-800 mx-1" />

            <button
              onClick={() => setShowLatin(!showLatin)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all ${
                showLatin
                  ? 'bg-primary-light text-primary dark:bg-primary/20'
                  : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-800'
              }`}
            >
              Latin
            </button>
            <button
              onClick={() => setShowTranslation(!showTranslation)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all ${
                showTranslation
                  ? 'bg-primary-light text-primary dark:bg-primary/20'
                  : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-800'
              }`}
            >
              Arti
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

const ListIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="8" y1="6" x2="21" y2="6"></line>
    <line x1="8" y1="12" x2="21" y2="12"></line>
    <line x1="8" y1="18" x2="21" y2="18"></line>
    <line x1="3" y1="6" x2="3.01" y2="6"></line>
    <line x1="3" y1="12" x2="3.01" y2="12"></line>
    <line x1="3" y1="18" x2="3.01" y2="18"></line>
  </svg>
);

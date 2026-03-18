import { useState, useMemo, useEffect } from 'react';
import { zikrData } from './data/zikr';
import { ZikrCard } from './components/ZikrCard';
import { Navigation } from './components/Navigation';
import { Header } from './components/Header';
import type { ThemeName } from './components/Header';

type ViewMode = 'cover' | 'guided' | 'list';

function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('cover');
  const [currentStep, setCurrentStep] = useState(0);
  const [counts, setCounts] = useState<{ [key: number]: number }>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [theme, setTheme] = useState<ThemeName>('default');
  
  // Settings
  const [showLatin, setShowLatin] = useState(true);
  const [showTranslation, setShowTranslation] = useState(true);

  // Apply theme to body
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const filteredZikr = useMemo(() => {
    return zikrData.filter(item => 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.translation.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const currentZikr = zikrData[currentStep];
  const currentCount = counts[currentStep] || 0;

  const handleNext = () => {
    if (currentStep < zikrData.length - 1) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setViewMode('list');
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleTap = (index: number) => {
    const targetZikr = zikrData[index];
    const targetCount = counts[index] || 0;
    
    if (targetCount < targetZikr.count) {
      setCounts(prev => ({ ...prev, [index]: targetCount + 1 }));
      if (navigator.vibrate) navigator.vibrate(10);
    }
  };

  if (viewMode === 'cover') {
    return (
      <div className="min-h-screen bg-islamic flex flex-col items-center justify-center p-8 text-center overflow-hidden transition-colors duration-700">
        <div className="absolute top-8 right-8 flex gap-2">
           {(['default', 'royal', 'midnight', 'earth'] as ThemeName[]).map(t => (
             <button 
               key={t}
               onClick={() => setTheme(t)}
               className={`w-6 h-6 rounded-full border-2 border-white/20 transition-all ${theme === t ? 'scale-125 border-white' : 'opacity-40'}`}
               style={{ backgroundColor: t === 'default' ? '#059669' : t === 'royal' ? '#2563eb' : t === 'midnight' ? '#7c3aed' : '#b45309' }}
             />
           ))}
        </div>

        <div className="animate-float mb-12">
           <div className="w-32 h-32 md:w-48 md:h-48 rounded-[3rem] bg-white shadow-2xl flex items-center justify-center border-4 border-white/20 rotate-12 transition-all">
              <span className="text-6xl md:text-8xl -rotate-12">🌙</span>
           </div>
        </div>

        <div className="animate-scale-in flex flex-col items-center max-w-sm">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tighter">
            NateDoa
          </h1>
          <p className="text-white/70 text-sm md:text-base font-medium leading-relaxed mb-12">
            Panduan lengkap zikir dan doa pilihan setelah sholat fardhu sesuai sunnah & tradisi.
          </p>

          <div className="flex flex-col w-full gap-4">
            <button 
              onClick={() => setViewMode('guided')}
              className="w-full bg-white text-primary-dark py-5 rounded-3xl font-black text-lg shadow-2xl active:scale-95 transition-all"
            >
              Mulai Zikir
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className="w-full bg-black/20 backdrop-blur-md text-white py-5 rounded-3xl font-bold text-base border border-white/10 active:scale-95 transition-all"
            >
              Daftar Doa
            </button>
          </div>
        </div>

        <div className="absolute bottom-8 text-white/30 text-[10px] uppercase font-bold tracking-[0.3em]">
          Edisi 2026 • Versi 1.6
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans pb-32 pt-32 transition-colors duration-500">
      <Header 
        showLatin={showLatin} 
        setShowLatin={setShowLatin}
        showTranslation={showTranslation}
        setShowTranslation={setShowTranslation}
        viewMode={viewMode}
        setViewMode={(m) => setViewMode(m as any)}
        currentTheme={theme}
        onThemeChange={setTheme}
      />

      <main className="container mx-auto px-4 max-w-xl">
        {viewMode === 'guided' ? (
          <div className="animate-fade-in">
            <ZikrCard
              key={currentStep}
              title={currentZikr.title}
              arabic={currentZikr.arabic}
              latin={currentZikr.latin}
              translation={currentZikr.translation}
              targetCount={currentZikr.count}
              currentCount={currentCount}
              onTap={() => handleTap(currentStep)}
              showLatin={showLatin}
              showTranslation={showTranslation}
            />
          </div>
        ) : (
          <div className="space-y-6 animate-fade-in">
            <div className="relative group">
              <input
                type="text"
                placeholder="Cari doa atau dzikir..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-5 py-4 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 focus:ring-2 focus:ring-primary outline-none transition-all shadow-sm"
              />
              <div className="absolute right-4 top-4 text-zinc-400">🔍</div>
            </div>

            <div className="grid gap-4">
              {filteredZikr.map((item) => {
                const originalIndex = zikrData.findIndex(z => z.id === item.id);
                const isCompleted = (counts[originalIndex] || 0) >= item.count;
                
                return (
                  <div 
                    key={item.id}
                    onClick={() => {
                      setCurrentStep(originalIndex);
                      setViewMode('guided');
                    }}
                    className="p-5 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-100 dark:border-zinc-800 shadow-sm hover:shadow-md hover:border-primary/30 transition-all cursor-pointer group"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-zinc-800 dark:text-zinc-200 group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                      {isCompleted && <span className="text-primary text-sm font-bold">✓</span>}
                    </div>
                    <p className="text-xs text-zinc-500 line-clamp-1 italic">{item.latin}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {viewMode === 'guided' && (
        <Navigation
          onNext={handleNext}
          onPrev={handlePrev}
          canNext={currentStep < zikrData.length - 1}
          canPrev={currentStep > 0}
          currentStep={currentStep}
          totalSteps={zikrData.length}
          onJump={() => setViewMode('list')}
        />
      )}
    </div>
  );
}

export default App;

import { useState, useEffect } from 'react';
import { zikrData } from './data/zikr';
import { ZikrCard } from './components/ZikrCard';
import { Navigation } from './components/Navigation';
import { Header } from './components/Header';

function App() {
  const [currentStep, setCurrentStep] = useState(0);
  // Store the count for each step. Key is the step index.
  const [counts, setCounts] = useState<{ [key: number]: number }>({});
  
  // Settings
  const [showLatin, setShowLatin] = useState(true);
  const [showTranslation, setShowTranslation] = useState(true);

  const currentZikr = zikrData[currentStep];
  const currentCount = counts[currentStep] || 0;

  const handleNext = () => {
    if (currentStep < zikrData.length - 1) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleTap = () => {
    if (currentCount < currentZikr.count) {
      const newCount = currentCount + 1;
      setCounts(prev => ({ ...prev, [currentStep]: newCount }));
      
      // Haptic feedback if available
      if (navigator.vibrate) {
        navigator.vibrate(10);
      }
    }
  };

  // Reset count if we revisit? No, keep it. 
  // But maybe we want to reset if we reload. (React state resets on reload).

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        if (currentCount >= currentZikr.count) {
             handleNext();
        } else {
             handleTap();
        }
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentStep, currentCount, currentZikr]);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 font-sans pb-24 pt-20">
      <Header 
        showLatin={showLatin} 
        setShowLatin={setShowLatin}
        showTranslation={showTranslation}
        setShowTranslation={setShowTranslation}
      />

      <main className="container mx-auto px-4 max-w-md">
        <ZikrCard
          key={currentStep} // Force re-render animation
          title={currentZikr.title}
          arabic={currentZikr.arabic}
          latin={currentZikr.latin}
          translation={currentZikr.translation}
          targetCount={currentZikr.count}
          currentCount={currentCount}
          onTap={handleTap}
          showLatin={showLatin}
          showTranslation={showTranslation}
        />
      </main>

      <Navigation
        onNext={handleNext}
        onPrev={handlePrev}
        canNext={currentStep < zikrData.length - 1}
        canPrev={currentStep > 0}
        currentStep={currentStep}
        totalSteps={zikrData.length}
      />
    </div>
  );
}

export default App;

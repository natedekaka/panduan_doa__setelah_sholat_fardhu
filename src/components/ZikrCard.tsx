import React from 'react';

interface ZikrCardProps {
  title: string;
  arabic: string;
  latin: string;
  translation: string;
  targetCount: number;
  currentCount: number;
  onTap: () => void;
  showLatin: boolean;
  showTranslation: boolean;
}

export const ZikrCard: React.FC<ZikrCardProps> = ({
  title,
  arabic,
  latin,
  translation,
  targetCount,
  currentCount,
  onTap,
  showLatin,
  showTranslation,
}) => {
  const isComplete = currentCount >= targetCount;
  const progress = Math.min((currentCount / targetCount) * 100, 100);

  return (
    <div 
      onClick={onTap}
      className="relative w-full max-w-xl mx-auto bg-white dark:bg-zinc-900 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)] overflow-hidden cursor-pointer select-none touch-manipulation transition-all active:scale-[0.99] border border-zinc-100 dark:border-zinc-800"
    >
      <div className="absolute top-0 left-0 w-full h-2 bg-zinc-50 dark:bg-zinc-950/50">
        <div 
          className="h-full bg-primary transition-all duration-500 ease-out shadow-[0_0_10px_rgba(var(--primary),0.3)]"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="p-8 md:p-12 flex flex-col gap-10">
        <div className="flex justify-between items-center">
          <div className="flex flex-col gap-1">
            <h2 className="text-xs font-black text-primary uppercase tracking-[0.2em]">
              {title}
            </h2>
            <div className="h-1 w-8 bg-primary opacity-20 rounded-full" />
          </div>
          
          <div className={`px-5 py-2 rounded-2xl text-sm font-black transition-all ${
            isComplete 
              ? 'bg-primary text-white shadow-lg' 
              : 'bg-zinc-50 text-zinc-400 dark:bg-zinc-800 dark:text-zinc-500 border border-zinc-100 dark:border-zinc-700'
          }`}>
            {currentCount} <span className="mx-1 opacity-30">/</span> {targetCount}
          </div>
        </div>

        <div className="text-right py-4">
          <p className="font-['Amiri'] text-5xl md:text-6xl leading-[1.7] text-zinc-900 dark:text-zinc-50 tracking-normal" dir="rtl">
            {arabic}
          </p>
        </div>

        <div className="space-y-6">
          {showLatin && (
            <div className="relative pl-6 border-l-4 border-primary/20">
              <p className="text-lg md:text-xl text-zinc-700 dark:text-zinc-300 font-medium leading-relaxed italic antialiased">
                {latin}
              </p>
            </div>
          )}
          
          {showTranslation && (
            <div className="pt-8 border-t border-zinc-100 dark:border-zinc-800/50">
              <p className="text-sm md:text-base text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium">
                {translation}
              </p>
            </div>
          )}
        </div>
      </div>

      {targetCount > 1 && !isComplete && (
        <div className="absolute bottom-6 right-10 flex items-center gap-3 opacity-30 animate-pulse">
           <span className="text-[10px] font-black uppercase tracking-widest text-primary">
             Ketuk untuk menghitung
           </span>
           <div className="w-2 h-2 rounded-full bg-primary" />
        </div>
      )}

      {isComplete && targetCount > 1 && (
        <div className="absolute inset-0 bg-primary/5 backdrop-blur-[2px] pointer-events-none flex items-center justify-center">
            <div className="bg-white/90 dark:bg-zinc-900/90 px-6 py-2 rounded-full shadow-xl border border-primary/20 flex items-center gap-2">
                <span className="text-primary font-bold">✓</span>
                <span className="text-xs font-black uppercase tracking-widest text-zinc-600 dark:text-zinc-300">Selesai</span>
            </div>
        </div>
      )}
    </div>
  );
};

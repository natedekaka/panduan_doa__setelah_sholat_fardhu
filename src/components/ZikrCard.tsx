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
      className="relative w-full max-w-md mx-auto bg-white dark:bg-zinc-800 rounded-3xl shadow-xl overflow-hidden cursor-pointer select-none touch-manipulation transition-transform active:scale-98 border border-zinc-100 dark:border-zinc-700"
    >
      {/* Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-1.5 bg-zinc-100 dark:bg-zinc-700">
        <div 
          className="h-full bg-emerald-600 transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="p-6 md:p-8 flex flex-col gap-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h2 className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
            {title}
          </h2>
          <div className={`px-3 py-1 rounded-full text-xs font-bold ${
            isComplete 
              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300' 
              : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-700 dark:text-zinc-300'
          }`}>
            {currentCount} / {targetCount}
          </div>
        </div>

        {/* Arabic Text */}
        <div className="text-right">
          <p className="font-['Amiri'] text-4xl md:text-5xl leading-[1.8] text-zinc-800 dark:text-zinc-100" dir="rtl">
            {arabic}
          </p>
        </div>

        {/* Latin & Translation */}
        <div className="space-y-4">
          {showLatin && (
            <p className="text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed italic">
              "{latin}"
            </p>
          )}
          
          {showTranslation && (
            <div className="pt-4 border-t border-zinc-100 dark:border-zinc-700">
              <p className="text-sm text-zinc-500 dark:text-zinc-500 leading-relaxed">
                {translation}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Tap Hint */}
      {targetCount > 1 && !isComplete && (
        <div className="absolute bottom-4 right-4 animate-pulse">
          <span className="text-xs text-emerald-600/50 dark:text-emerald-400/50 font-medium">
            Tap to count
          </span>
        </div>
      )}
    </div>
  );
};

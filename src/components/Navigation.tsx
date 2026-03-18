import React from 'react';

interface NavigationProps {
  onNext: () => void;
  onPrev: () => void;
  canNext: boolean;
  canPrev: boolean;
  currentStep: number;
  totalSteps: number;
}

export const Navigation: React.FC<NavigationProps> = ({
  onNext,
  onPrev,
  canNext,
  canPrev,
  currentStep,
  totalSteps,
}) => {
  return (
    <div className="fixed bottom-0 left-0 w-full bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border-t border-zinc-200 dark:border-zinc-800 p-4 pb-8 z-50">
      <div className="max-w-md mx-auto flex items-center justify-between gap-4">
        <button
          onClick={onPrev}
          disabled={!canPrev}
          className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-colors ${
            canPrev
              ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-200 dark:hover:bg-zinc-700'
              : 'bg-zinc-50 dark:bg-zinc-900 text-zinc-300 dark:text-zinc-700 cursor-not-allowed'
          }`}
        >
          Previous
        </button>

        <span className="text-xs font-medium text-zinc-400">
          {currentStep + 1} / {totalSteps}
        </span>

        <button
          onClick={onNext}
          disabled={!canNext}
          className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-colors ${
            canNext
              ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20 hover:bg-emerald-700'
              : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-300 dark:text-zinc-600 cursor-not-allowed'
          }`}
        >
          Next
        </button>
      </div>
    </div>
  );
};

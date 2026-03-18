import React from 'react';

interface NavigationProps {
  onNext: () => void;
  onPrev: () => void;
  canNext: boolean;
  canPrev: boolean;
  currentStep: number;
  totalSteps: number;
  onJump: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  onNext,
  onPrev,
  canNext,
  canPrev,
  currentStep,
  totalSteps,
  onJump,
}) => {
  return (
    <div className="fixed bottom-0 left-0 w-full p-4 z-40">
      <div className="max-w-xl mx-auto bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl rounded-[2rem] shadow-2xl border border-zinc-100 dark:border-zinc-800 p-2 flex items-center justify-between gap-2 overflow-hidden">
        <button
          onClick={onPrev}
          disabled={!canPrev}
          className={`h-14 w-14 flex items-center justify-center rounded-2xl transition-all active:scale-95 ${
            canPrev
              ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-200 dark:hover:bg-zinc-700'
              : 'bg-zinc-50 dark:bg-zinc-900 text-zinc-200 dark:text-zinc-800 cursor-not-allowed opacity-50'
          }`}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
        </button>

        <button
          onClick={onJump}
          className="flex-1 flex flex-col items-center justify-center group"
        >
          <span className="text-[10px] uppercase font-black tracking-widest text-zinc-400 group-hover:text-primary transition-colors">
            Halaman
          </span>
          <span className="text-lg font-black text-zinc-900 dark:text-zinc-100 group-hover:text-primary transition-colors">
            {currentStep + 1} <span className="text-zinc-300 dark:text-zinc-700">/</span> {totalSteps}
          </span>
        </button>

        <button
          onClick={onNext}
          className={`h-14 px-8 flex items-center justify-center gap-2 rounded-2xl font-black text-sm uppercase tracking-wider transition-all active:scale-95 ${
            canNext
              ? 'bg-primary text-white shadow-xl hover:opacity-90'
              : 'bg-zinc-800 text-primary hover:bg-zinc-700'
          }`}
        >
          {canNext ? (
            <>
              Next
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </>
          ) : (
            'Selesai'
          )}
        </button>
      </div>
    </div>
  );
};

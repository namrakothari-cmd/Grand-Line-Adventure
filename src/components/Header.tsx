import React from 'react';
import { Camera, Sparkles, BookOpen, Play, RotateCcw, Image as ImageIcon } from 'lucide-react';

interface HeaderProps {
  dishesCount: number;
  completedCount: number;
  isGeneratingAll: boolean;
  onGenerateAll: () => void;
  onOpenMenuBook: () => void;
  onReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  dishesCount,
  completedCount,
  isGeneratingAll,
  onGenerateAll,
  onOpenMenuBook,
  onReset,
}) => {
  return (
    <header className="border-b border-stone-800 bg-stone-950/80 backdrop-blur sticky top-0 z-30 px-4 lg:px-8 py-3.5 transition-all">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        {/* Brand identity */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 via-orange-600 to-amber-700 flex items-center justify-center text-stone-950 shadow-lg shadow-amber-900/30 ring-1 ring-amber-400/40">
            <Camera className="w-5 h-5 text-stone-950 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight text-stone-100 flex items-center gap-2 font-serif">
                Virtual Food Photographer
              </h1>
              <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                Studio Edition
              </span>
            </div>
            <p className="text-xs text-stone-400">
              Transform text menus into hyper-realistic, commercial food photography
            </p>
          </div>
        </div>

        {/* Studio Model Specs Pill */}
        <div className="hidden xl:flex items-center gap-2 text-[11px] text-stone-300 bg-stone-900/90 border border-stone-800 rounded-lg px-3 py-1.5">
          <div className="flex items-center gap-1.5 text-amber-400 font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            <span>HQ Engine:</span>
            <code className="text-[10px] text-stone-300 font-mono bg-stone-800 px-1 py-0.5 rounded">
              gemini-3-pro-image-preview
            </code>
          </div>
          <span className="text-stone-700">•</span>
          <div className="flex items-center gap-1 text-stone-400">
            <span>Editor:</span>
            <code className="text-[10px] text-stone-300 font-mono bg-stone-800 px-1 py-0.5 rounded">
              gemini-3.1-flash-image-preview
            </code>
          </div>
        </div>

        {/* Global Controls */}
        <div className="flex items-center gap-2 w-full md:w-auto justify-end flex-wrap">
          {dishesCount > 0 && (
            <>
              <button
                type="button"
                onClick={onOpenMenuBook}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-stone-300 bg-stone-900 hover:bg-stone-800 border border-stone-700 transition"
                title="Preview commercial menu lookbook"
              >
                <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                <span>Menu Lookbook</span>
                {completedCount > 0 && (
                  <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] bg-amber-500/20 text-amber-300 font-semibold">
                    {completedCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={onGenerateAll}
                disabled={isGeneratingAll || dishesCount === 0}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-stone-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 disabled:opacity-50 transition shadow-sm shadow-amber-500/20"
              >
                {isGeneratingAll ? (
                  <>
                    <div className="w-3 h-3 border-2 border-stone-950 border-t-transparent rounded-full animate-spin" />
                    <span>Shooting Dishes...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Shoot All Dishes ({dishesCount})</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onReset}
                className="p-1.5 rounded-lg text-stone-400 hover:text-stone-200 hover:bg-stone-900 border border-transparent hover:border-stone-800 transition"
                title="Reset session"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

import React from 'react';
import {
  Camera,
  Wand2,
  Download,
  RotateCcw,
  Sparkles,
  Maximize2,
  Flame,
  CheckCircle2,
  AlertCircle,
  Play,
} from 'lucide-react';
import { Dish, StudioConfig } from '../types';

interface DishCardProps {
  dish: Dish;
  config: StudioConfig;
  onGenerate: (dishId: string) => void;
  onOpenEditor: (dish: Dish) => void;
  onOpenLightbox: (dish: Dish) => void;
}

export const DishCard: React.FC<DishCardProps> = ({
  dish,
  config,
  onGenerate,
  onOpenEditor,
  onOpenLightbox,
}) => {
  const isGenerating = dish.status === 'generating';
  const hasPhoto = Boolean(dish.photoUrl);

  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!dish.photoUrl) return;
    const a = document.createElement('a');
    a.href = dish.photoUrl;
    a.download = `${dish.name.toLowerCase().replace(/\s+/g, '-')}-${dish.photoStyle?.toLowerCase().replace(/[^a-z]/g, '-') || 'photo'}.png`;
    a.click();
  };

  return (
    <div className="bg-stone-900/80 border border-stone-800 rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between group hover:border-amber-500/40 transition-all">
      {/* Photo Frame / Canvas */}
      <div className="relative aspect-square bg-stone-950 overflow-hidden flex items-center justify-center select-none">
        {hasPhoto ? (
          <>
            <img
              src={dish.photoUrl}
              alt={dish.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />

            {/* Overlaid Badges */}
            <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5 z-10 pointer-events-none">
              {dish.photoStyle && (
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-stone-950/85 backdrop-blur text-amber-300 border border-amber-500/30 shadow">
                  {dish.photoStyle}
                </span>
              )}
              {dish.photoSize && (
                <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-full bg-stone-900/85 backdrop-blur text-stone-200 border border-stone-700 shadow">
                  {dish.photoSize}
                </span>
              )}
            </div>

            {/* Quick Action Overlay on Hover */}
            <div className="absolute inset-0 bg-stone-950/50 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-[2px] flex items-center justify-center gap-2 p-4">
              <button
                type="button"
                onClick={() => onOpenLightbox(dish)}
                className="p-2.5 rounded-xl bg-stone-900/90 hover:bg-stone-800 text-stone-200 hover:text-white border border-stone-700 shadow-lg transition"
                title="Inspect in Full Resolution"
              >
                <Maximize2 className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onOpenEditor(dish)}
                className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-amber-950/50 transition"
                title="Edit with gemini-3.1-flash-image-preview"
              >
                <Wand2 className="w-4 h-4" />
                <span>Magic Edit</span>
              </button>

              <button
                type="button"
                onClick={handleDownload}
                className="p-2.5 rounded-xl bg-stone-900/90 hover:bg-stone-800 text-stone-200 hover:text-white border border-stone-700 shadow-lg transition"
                title="Download High-Res PNG"
              >
                <Download className="w-4 h-4" />
              </button>
            </div>
          </>
        ) : isGenerating ? (
          <div className="flex flex-col items-center justify-center p-6 text-center gap-3">
            <div className="relative">
              <div className="w-12 h-12 rounded-full border-2 border-amber-500/20 border-t-amber-400 animate-spin" />
              <Camera className="w-5 h-5 text-amber-400 absolute inset-0 m-auto" />
            </div>
            <div>
              <p className="text-xs font-bold text-stone-200">
                Shooting with {config.modelChoice === 'gemini-3-pro-image-preview' ? '3 Pro Image' : 'Flash Image'}...
              </p>
              <p className="text-[11px] text-amber-400 font-mono mt-0.5">
                {config.style} • {config.imageSize} Res
              </p>
              <p className="text-[10px] text-stone-400 mt-1">
                Simulating studio lights, depth of field & plating
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center p-6 text-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-600 group-hover:border-amber-500/30 group-hover:text-amber-400 transition">
              <Camera className="w-6 h-6 stroke-[1.5]" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-stone-400 block mb-1">
                Studio Ready
              </span>
              <p className="text-xs text-stone-300 font-medium">
                No photo captured yet
              </p>
            </div>
            <button
              type="button"
              onClick={() => onGenerate(dish.id)}
              className="mt-1 px-3.5 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-semibold flex items-center gap-1.5 transition"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Photograph Dish</span>
            </button>
          </div>
        )}
      </div>

      {/* Dish Details Card Body */}
      <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
              {dish.category}
            </span>
            {dish.price && (
              <span className="text-xs font-bold text-stone-200 font-mono">
                {dish.price}
              </span>
            )}
          </div>

          <h3 className="text-sm font-bold text-stone-100 line-clamp-1 group-hover:text-amber-300 transition">
            {dish.name}
          </h3>

          <p className="text-xs text-stone-400 line-clamp-2 mt-1 leading-relaxed">
            {dish.description}
          </p>

          {/* Key ingredients pills */}
          {dish.keyIngredients && dish.keyIngredients.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2.5">
              {dish.keyIngredients.slice(0, 3).map((ing, idx) => (
                <span
                  key={idx}
                  className="text-[9px] px-1.5 py-0.5 rounded bg-stone-950 text-stone-400 border border-stone-800"
                >
                  {ing}
                </span>
              ))}
              {dish.keyIngredients.length > 3 && (
                <span className="text-[9px] px-1 py-0.5 text-stone-400">
                  +{dish.keyIngredients.length - 3}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Card Footer Actions */}
        <div className="pt-3 border-t border-stone-800/80 flex items-center justify-between gap-2">
          {hasPhoto ? (
            <>
              <button
                type="button"
                onClick={() => onOpenEditor(dish)}
                className="flex-1 py-1.5 px-3 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition"
              >
                <Wand2 className="w-3.5 h-3.5" />
                <span>Magic Edit</span>
              </button>

              <button
                type="button"
                onClick={() => onGenerate(dish.id)}
                disabled={isGenerating}
                className="p-2 rounded-xl bg-stone-950 hover:bg-stone-800 text-stone-400 hover:text-stone-200 border border-stone-800 transition"
                title="Reshoot photo with current studio settings"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => onGenerate(dish.id)}
              disabled={isGenerating}
              className="w-full py-2 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-stone-950 text-xs font-bold flex items-center justify-center gap-1.5 transition shadow"
            >
              <Camera className="w-4 h-4" />
              <span>Shoot in {config.style.split(' ')[0]}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

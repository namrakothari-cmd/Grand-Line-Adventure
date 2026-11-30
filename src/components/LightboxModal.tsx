import React from 'react';
import { Download, Wand2, X, Maximize2, Sparkles } from 'lucide-react';
import { Dish } from '../types';

interface LightboxModalProps {
  dish: Dish | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenEditor: (dish: Dish) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  dish,
  isOpen,
  onClose,
  onOpenEditor,
}) => {
  if (!isOpen || !dish || !dish.photoUrl) return null;

  const handleDownload = () => {
    const a = document.createElement('a');
    a.href = dish.photoUrl!;
    a.download = `${dish.name.toLowerCase().replace(/\s+/g, '-')}-${dish.photoSize || '1K'}.png`;
    a.click();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-stone-950/95 backdrop-blur-md flex items-center justify-center p-4 lg:p-8 cursor-zoom-out"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-4xl w-full bg-stone-900 border border-stone-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col cursor-default max-h-[95vh]"
      >
        {/* Top Control Bar */}
        <div className="px-6 py-3.5 border-b border-stone-800 flex items-center justify-between bg-stone-950/70">
          <div>
            <h3 className="text-base font-bold text-stone-100 font-serif">
              {dish.name}
            </h3>
            <p className="text-xs text-stone-400">
              {dish.photoStyle} • {dish.photoSize || '1K'} Resolution
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenEditor(dish);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs transition shadow"
            >
              <Wand2 className="w-3.5 h-3.5" />
              <span>Magic Edit</span>
            </button>

            <button
              type="button"
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold transition"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl text-stone-400 hover:text-stone-100 hover:bg-stone-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* High-res Image View */}
        <div className="p-4 flex-1 flex items-center justify-center overflow-auto bg-stone-950">
          <img
            src={dish.photoUrl}
            alt={dish.name}
            className="max-h-[75vh] w-auto max-w-full object-contain rounded-xl shadow-2xl"
          />
        </div>

        {/* Footer Details */}
        <div className="px-6 py-3 border-t border-stone-800 bg-stone-950/70 flex items-center justify-between text-xs text-stone-400">
          <span className="truncate max-w-lg">
            {dish.description}
          </span>
          <span className="font-mono text-amber-400 font-semibold flex-shrink-0">
            {dish.price || ''}
          </span>
        </div>
      </div>
    </div>
  );
};

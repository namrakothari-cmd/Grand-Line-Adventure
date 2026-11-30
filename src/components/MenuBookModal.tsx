import React, { useState } from 'react';
import { BookOpen, Download, Printer, Camera, Sparkles, Check } from 'lucide-react';
import { Dish } from '../types';

interface MenuBookModalProps {
  dishes: Dish[];
  isOpen: boolean;
  onClose: () => void;
}

export const MenuBookModal: React.FC<MenuBookModalProps> = ({
  dishes,
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const photographedDishes = dishes.filter((d) => Boolean(d.photoUrl));

  // Group dishes by category
  const categories = Array.from(new Set(dishes.map((d) => d.category || 'Chef Specialties')));

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-md flex items-center justify-center p-3 lg:p-6 overflow-y-auto">
      <div className="bg-stone-900 border border-stone-800 rounded-3xl max-w-5xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Top Bar */}
        <div className="px-6 py-4 border-b border-stone-800 flex items-center justify-between bg-stone-950/70">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-stone-100 font-serif">
                Restaurant Menu Lookbook Preview
              </h3>
              <p className="text-xs text-stone-400">
                Editorial showcase featuring your AI-generated culinary photography
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center bg-stone-950 p-1 rounded-xl border border-stone-800 text-xs">
              <button
                type="button"
                onClick={() => setTheme('dark')}
                className={`px-2.5 py-1 rounded-lg transition ${
                  theme === 'dark' ? 'bg-amber-500/20 text-amber-300 font-medium' : 'text-stone-400'
                }`}
              >
                Nocturne Slate
              </button>
              <button
                type="button"
                onClick={() => setTheme('light')}
                className={`px-2.5 py-1 rounded-lg transition ${
                  theme === 'light' ? 'bg-amber-500/20 text-amber-300 font-medium' : 'text-stone-400'
                }`}
              >
                Pristine Marble
              </button>
            </div>

            <button
              type="button"
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-stone-800 hover:bg-stone-700 text-stone-200 transition"
              title="Print menu"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-stone-400 hover:text-stone-100 hover:bg-stone-800 transition text-lg"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Lookbook Printable Canvas */}
        <div
          className={`p-8 lg:p-12 overflow-y-auto flex-1 transition-colors ${
            theme === 'dark'
              ? 'bg-stone-950 text-stone-100'
              : 'bg-stone-50 text-stone-900'
          }`}
        >
          <div className="max-w-3xl mx-auto space-y-12">
            {/* Menu Header */}
            <div className="text-center space-y-3 border-b pb-8 border-current/15">
              <span className="text-[11px] uppercase tracking-[0.3em] font-medium opacity-60">
                La Carte Gastronomique
              </span>
              <h1 className="text-3xl lg:text-4xl font-serif font-bold tracking-tight">
                Grand Culinary Collection
              </h1>
              <p className="text-xs max-w-md mx-auto opacity-70 italic font-serif">
                Seasonal tasting repertoire styled with artisanal photography and precision kitchen craft.
              </p>
            </div>

            {/* Dishes by Category */}
            {categories.map((category) => {
              const categoryDishes = dishes.filter((d) => (d.category || 'Chef Specialties') === category);
              if (categoryDishes.length === 0) return null;

              return (
                <div key={category} className="space-y-6">
                  <div className="flex items-center gap-4">
                    <h2 className="text-lg font-serif font-bold tracking-wider uppercase opacity-90">
                      {category}
                    </h2>
                    <div className="flex-1 h-px bg-current opacity-20" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {categoryDishes.map((dish) => (
                      <div
                        key={dish.id}
                        className={`rounded-2xl border p-4 flex gap-4 items-center transition ${
                          theme === 'dark'
                            ? 'bg-stone-900/60 border-stone-800'
                            : 'bg-white border-stone-200 shadow-sm'
                        }`}
                      >
                        {/* Dish Photo */}
                        <div className="w-24 h-24 rounded-xl overflow-hidden bg-stone-800 flex-shrink-0 border border-current/10">
                          {dish.photoUrl ? (
                            <img
                              src={dish.photoUrl}
                              alt={dish.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center text-center p-2 opacity-40">
                              <Camera className="w-5 h-5 mb-1" />
                              <span className="text-[8px] uppercase">Pending</span>
                            </div>
                          )}
                        </div>

                        {/* Dish Text */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-baseline justify-between gap-2">
                            <h3 className="font-serif font-bold text-sm truncate">
                              {dish.name}
                            </h3>
                            {dish.price && (
                              <span className="font-mono text-xs font-bold opacity-80">
                                {dish.price}
                              </span>
                            )}
                          </div>
                          <p className="text-xs opacity-70 line-clamp-2 mt-1 leading-snug">
                            {dish.description}
                          </p>
                          {dish.photoStyle && (
                            <span className="text-[9px] uppercase tracking-wider font-semibold opacity-60 mt-1 block">
                              Styled in {dish.photoStyle}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

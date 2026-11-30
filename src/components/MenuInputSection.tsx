import React, { useState, useRef } from 'react';
import {
  Upload,
  FileText,
  Sparkles,
  ChefHat,
  Plus,
  Trash2,
  Utensils,
  ArrowRight,
  Edit2,
  Check,
} from 'lucide-react';
import { Dish, PhotographyStyle } from '../types';
import { SAMPLE_MENUS, SampleMenu } from '../data/sampleMenus';

interface MenuInputSectionProps {
  dishes: Dish[];
  onDishesChange: (dishes: Dish[]) => void;
  onStyleSelect?: (style: PhotographyStyle) => void;
  isParsingMenu: boolean;
  onParseMenuText: (text: string) => Promise<void>;
}

export const MenuInputSection: React.FC<MenuInputSectionProps> = ({
  dishes,
  onDishesChange,
  onStyleSelect,
  isParsingMenu,
  onParseMenuText,
}) => {
  const [activeTab, setActiveTab] = useState<'presets' | 'paste' | 'upload'>('presets');
  const [rawText, setRawText] = useState('');
  const [editingDishId, setEditingDishId] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // New dish form state
  const [newDishName, setNewDishName] = useState('');
  const [newDishCategory, setNewDishCategory] = useState('Mains');
  const [newDishDesc, setNewDishDesc] = useState('');
  const [newDishPrice, setNewDishPrice] = useState('$24');
  const [newDishIngredients, setNewDishIngredients] = useState('');

  const handleSelectSample = (sample: SampleMenu) => {
    setRawText(sample.rawText);
    const mappedDishes: Dish[] = sample.dishes.map((d) => ({
      ...d,
      status: 'idle',
    }));
    onDishesChange(mappedDishes);
    if (onStyleSelect && sample.recommendedStyle) {
      onStyleSelect(sample.recommendedStyle);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const content = event.target?.result as string;
      if (content) {
        setRawText(content);
        setActiveTab('paste');
        await onParseMenuText(content);
      }
    };
    reader.readAsText(file);
  };

  const handleAddCustomDish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDishName.trim()) return;

    const newDish: Dish = {
      id: `dish-${Date.now()}`,
      name: newDishName.trim(),
      category: newDishCategory || 'Chef Selection',
      description: newDishDesc.trim() || 'Handcrafted culinary dish with premium seasonal ingredients.',
      price: newDishPrice || '$25',
      keyIngredients: newDishIngredients
        ? newDishIngredients.split(',').map((s) => s.trim()).filter(Boolean)
        : ['Seasonal ingredients', 'Herbs'],
      suggestedGarnish: 'Fresh herbs, microgreens',
      status: 'idle',
    };

    onDishesChange([...dishes, newDish]);
    setNewDishName('');
    setNewDishDesc('');
    setNewDishIngredients('');
    setShowAddModal(false);
  };

  const handleRemoveDish = (id: string) => {
    onDishesChange(dishes.filter((d) => d.id !== id));
  };

  const handleUpdateDish = (id: string, updates: Partial<Dish>) => {
    onDishesChange(
      dishes.map((d) => (d.id === id ? { ...d, ...updates } : d))
    );
  };

  return (
    <div className="bg-stone-900/70 border border-stone-800 rounded-2xl p-5 lg:p-6 shadow-xl mb-8 space-y-6">
      {/* Header with Tabs */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-stone-800 pb-4">
        <div>
          <h2 className="text-base font-bold text-stone-100 flex items-center gap-2 font-serif">
            <Utensils className="w-4 h-4 text-amber-400" />
            <span>Step 1: Restaurant Menu Input</span>
          </h2>
          <p className="text-xs text-stone-400">
            Select a sample restaurant menu or upload your own text-based menu
          </p>
        </div>

        {/* Input Mode Navigation */}
        <div className="flex items-center gap-1 bg-stone-950 p-1 rounded-xl border border-stone-800 text-xs font-medium">
          <button
            type="button"
            onClick={() => setActiveTab('presets')}
            className={`px-3 py-1.5 rounded-lg transition flex items-center gap-1.5 ${
              activeTab === 'presets'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            <ChefHat className="w-3.5 h-3.5" />
            <span>Chef Presets</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('paste')}
            className={`px-3 py-1.5 rounded-lg transition flex items-center gap-1.5 ${
              activeTab === 'paste'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Paste Menu</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('upload')}
            className={`px-3 py-1.5 rounded-lg transition flex items-center gap-1.5 ${
              activeTab === 'upload'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload File</span>
          </button>
        </div>
      </div>

      {/* Tab Content 1: Chef Presets */}
      {activeTab === 'presets' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-stone-300 uppercase tracking-wider">
              Curated Restaurant Concepts (Click to Load):
            </span>
            <span className="text-[11px] text-amber-400">
              Instant realistic menus ready for photography
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            {SAMPLE_MENUS.map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => handleSelectSample(sample)}
                className="text-left p-3.5 rounded-xl bg-stone-950/80 hover:bg-stone-950 border border-stone-800 hover:border-amber-500/50 transition flex flex-col justify-between group hover:shadow-lg hover:shadow-amber-950/30"
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      {sample.cuisine}
                    </span>
                    <span className="text-[10px] text-stone-400 font-mono">
                      {sample.dishes.length} dishes
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-stone-100 group-hover:text-amber-300 transition">
                    {sample.name}
                  </h3>
                  <p className="text-[11px] text-stone-400 line-clamp-2 mt-1">
                    {sample.tagline}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-stone-800/80 flex items-center justify-between text-[11px]">
                  <span className="text-stone-400">
                    Style: <strong className="text-stone-300">{sample.recommendedStyle}</strong>
                  </span>
                  <span className="text-amber-400 flex items-center gap-0.5 font-medium group-hover:translate-x-1 transition-transform">
                    Load <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Tab Content 2: Paste Menu */}
      {activeTab === 'paste' && (
        <div className="space-y-3">
          <label className="text-xs font-semibold text-stone-300 uppercase tracking-wider flex items-center justify-between">
            <span>Paste Restaurant Menu Text</span>
            <span className="text-[11px] text-stone-400">
              Include dish names, descriptions, and ingredients
            </span>
          </label>
          <textarea
            rows={5}
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            placeholder="e.g.
Bistecca alla Fiorentina: 38oz Prime dry-aged Porterhouse steak grilled over Tuscan oak coals, finished with coarse Maldon sea salt, rosemary branches - $88
Truffle Pappardelle: Hand-cut egg pasta, cultured butter emulsion, shaved black winter truffle - $34
Pan-Seared Sea Scallops: Hokkaido scallops, cauliflower silk purée, crispy pancetta crumb, caviar - $28"
            className="w-full bg-stone-950 border border-stone-800 rounded-xl p-3.5 text-xs text-stone-200 placeholder-stone-600 focus:outline-none focus:border-amber-500/60 font-mono leading-relaxed"
          />
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-stone-400">
              Automated smart menu analyzer
            </span>
            <button
              type="button"
              onClick={() => onParseMenuText(rawText)}
              disabled={isParsingMenu || !rawText.trim()}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-stone-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 disabled:opacity-50 transition shadow-sm flex items-center gap-1.5"
            >
              {isParsingMenu ? (
                <>
                  <div className="w-3 h-3 border-2 border-stone-950 border-t-transparent rounded-full animate-spin" />
                  <span>Extracting Dishes...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Parse Menu & Generate Dish Profiles</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Tab Content 3: Upload File */}
      {activeTab === 'upload' && (
        <div className="space-y-3">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept=".txt,.json,.md,.csv"
            className="hidden"
          />
          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-stone-800 hover:border-amber-500/50 rounded-2xl p-8 text-center cursor-pointer bg-stone-950/50 hover:bg-stone-950 transition flex flex-col items-center justify-center gap-2 group"
          >
            <div className="p-3 rounded-full bg-stone-900 border border-stone-800 group-hover:border-amber-500/30 group-hover:bg-amber-500/10 text-stone-400 group-hover:text-amber-400 transition">
              <Upload className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-stone-200">
              Upload your menu document (.txt, .json, .csv)
            </h4>
            <p className="text-xs text-stone-400 max-w-md">
              Drag & drop or click to upload your text-based restaurant menu. The AI will automatically extract dish titles, ingredients, and styling recommendations.
            </p>
          </div>
        </div>
      )}

      {/* Parsed Dishes List & Custom Dish Creator */}
      {dishes.length > 0 && (
        <div className="pt-4 border-t border-stone-800 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-stone-300 uppercase tracking-wider">
                Current Menu Lineup ({dishes.length} Dishes Ready for Studio):
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 transition"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Custom Dish</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-72 overflow-y-auto pr-1">
            {dishes.map((dish) => {
              const isEditing = editingDishId === dish.id;

              return (
                <div
                  key={dish.id}
                  className="p-3 rounded-xl bg-stone-950 border border-stone-800/90 text-xs flex flex-col justify-between hover:border-stone-700 transition"
                >
                  {isEditing ? (
                    <div className="space-y-2">
                      <input
                        type="text"
                        value={dish.name}
                        onChange={(e) => handleUpdateDish(dish.id, { name: e.target.value })}
                        className="w-full bg-stone-900 border border-stone-700 rounded px-2 py-1 text-xs text-stone-100 font-bold"
                        placeholder="Dish Name"
                      />
                      <textarea
                        rows={2}
                        value={dish.description}
                        onChange={(e) =>
                          handleUpdateDish(dish.id, { description: e.target.value })
                        }
                        className="w-full bg-stone-900 border border-stone-700 rounded px-2 py-1 text-[11px] text-stone-300"
                        placeholder="Appetizing description"
                      />
                      <div className="flex justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => setEditingDishId(null)}
                          className="px-2 py-0.5 rounded bg-amber-500 text-stone-950 font-bold text-[10px] flex items-center gap-1"
                        >
                          <Check className="w-3 h-3" /> Done
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-start justify-between gap-1 mb-1">
                        <span className="text-[10px] font-semibold text-amber-400 bg-amber-500/10 px-1.5 py-0.2 rounded border border-amber-500/20">
                          {dish.category || 'Special'}
                        </span>
                        <div className="flex items-center gap-1">
                          {dish.price && (
                            <span className="text-stone-300 font-mono font-bold text-[11px]">
                              {dish.price}
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => setEditingDishId(dish.id)}
                            className="p-1 text-stone-400 hover:text-stone-200"
                            title="Edit dish details"
                          >
                            <Edit2 className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveDish(dish.id)}
                            className="p-1 text-stone-400 hover:text-red-400"
                            title="Remove dish"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                      <h4 className="font-bold text-stone-100 text-xs line-clamp-1">
                        {dish.name}
                      </h4>
                      <p className="text-[11px] text-stone-400 line-clamp-2 mt-0.5 leading-snug">
                        {dish.description}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Add Custom Dish Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <h3 className="text-sm font-bold text-stone-100 flex items-center gap-2">
                <ChefHat className="w-4 h-4 text-amber-400" />
                <span>Add Dish to Studio Roster</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-stone-400 hover:text-stone-200 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddCustomDish} className="space-y-3 text-xs">
              <div>
                <label className="block text-stone-300 font-medium mb-1">
                  Dish Title *
                </label>
                <input
                  type="text"
                  required
                  value={newDishName}
                  onChange={(e) => setNewDishName(e.target.value)}
                  placeholder="e.g. Pan-Seared Chilean Sea Bass"
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-stone-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-stone-300 font-medium mb-1">
                    Category
                  </label>
                  <input
                    type="text"
                    value={newDishCategory}
                    onChange={(e) => setNewDishCategory(e.target.value)}
                    placeholder="e.g. Entrées"
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-stone-100 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-stone-300 font-medium mb-1">
                    Price
                  </label>
                  <input
                    type="text"
                    value={newDishPrice}
                    onChange={(e) => setNewDishPrice(e.target.value)}
                    placeholder="e.g. $38"
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-stone-100 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-300 font-medium mb-1">
                  Menu Description
                </label>
                <textarea
                  rows={2}
                  value={newDishDesc}
                  onChange={(e) => setNewDishDesc(e.target.value)}
                  placeholder="e.g. Golden seared skin, saffron fumet emulsion, baby leeks, finger lime pearls."
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-stone-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-stone-300 font-medium mb-1">
                  Key Visible Ingredients (comma-separated)
                </label>
                <input
                  type="text"
                  value={newDishIngredients}
                  onChange={(e) => setNewDishIngredients(e.target.value)}
                  placeholder="e.g. Sea bass fillet, saffron sauce, baby leeks, lime pearls"
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-stone-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-stone-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-3 py-1.5 rounded-xl border border-stone-800 text-stone-400 hover:text-stone-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-xl font-semibold bg-amber-500 hover:bg-amber-400 text-stone-950 shadow"
                >
                  Add Dish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

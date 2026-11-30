import React, { useState } from 'react';
import {
  Wand2,
  Sparkles,
  RotateCcw,
  Download,
  Check,
  Flame,
  Layers,
  ArrowRight,
  Eye,
  SlidersHorizontal,
} from 'lucide-react';
import { Dish } from '../types';

interface ImageEditorModalProps {
  dish: Dish;
  isOpen: boolean;
  onClose: () => void;
  onSaveEditedImage: (dishId: string, newImageUrl: string, prompt: string) => void;
}

export const ImageEditorModal: React.FC<ImageEditorModalProps> = ({
  dish,
  isOpen,
  onClose,
  onSaveEditedImage,
}) => {
  if (!isOpen || !dish.photoUrl) return null;

  const [editPrompt, setEditPrompt] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [currentPreviewUrl, setCurrentPreviewUrl] = useState(dish.photoUrl);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [viewMode, setViewMode] = useState<'split' | 'side' | 'current'>('split');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const presetSuggestions = [
    { label: '♨️ Rising Hot Steam', prompt: 'Add realistic translucent wisps of hot rising steam emerging from the warm dish.' },
    { label: '🌿 Fresh Microgreens & Herbs', prompt: 'Delicately sprinkle freshly chopped wild chives, flat parsley, and vibrant microgreens over the top.' },
    { label: '🍷 Wine Glass in Bokeh', prompt: 'Add an elegant crystal wine glass with deep red wine and folded linen napkin in the soft blurred background.' },
    { label: '🧀 Shaved Truffle / Parmigiano', prompt: 'Grate paper-thin delicate shavings of Parmigiano-Reggiano and black truffle over the plate.' },
    { label: '✨ Golden Amber Lighting', prompt: 'Warm up the color temperature with a dramatic golden hour side-light and rich appetizing amber glow.' },
    { label: '🪨 Dark Slate Tabletop', prompt: 'Change the surface beneath the plate to a dark textured charred slate and weathered reclaimed wood.' },
    { label: '💧 Extra Glossy Glaze', prompt: 'Enhance the luscious glistening shine, sear marks, and rich savory sauce drizzle on the dish.' },
  ];

  const handleApplyEdit = async (customPrompt?: string) => {
    const promptToSend = (customPrompt || editPrompt).trim();
    if (!promptToSend) return;

    setIsEditing(true);
    setErrorMessage(null);

    try {
      const response = await fetch('/api/edit-photo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          base64Image: currentPreviewUrl,
          editPrompt: promptToSend,
          dishName: dish.name,
          style: dish.photoStyle || 'Rustic/Dark',
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to edit photo');
      }

      setCurrentPreviewUrl(data.imageUrl);
      setEditPrompt('');
    } catch (err: any) {
      console.error('Edit error:', err);
      setErrorMessage(err.message || 'Image editing encountered an error');
    } finally {
      setIsEditing(false);
    }
  };

  const handleSaveAndClose = () => {
    onSaveEditedImage(dish.id, currentPreviewUrl, editPrompt || 'Custom Edit');
    onClose();
  };

  const handleDownload = () => {
    const a = document.createElement('a');
    a.href = currentPreviewUrl;
    a.download = `${dish.name.toLowerCase().replace(/\s+/g, '-')}-retouched.png`;
    a.click();
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-md flex items-center justify-center p-3 lg:p-6 overflow-y-auto">
      <div className="bg-stone-900 border border-stone-800 rounded-3xl max-w-5xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Top Header */}
        <div className="px-6 py-4 border-b border-stone-800 flex items-center justify-between bg-stone-950/60">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-stone-950 font-bold shadow">
              <Wand2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-stone-100 font-serif">
                  Culinary Photo Retoucher & Editor
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/30">
                  gemini-3.1-flash-image-preview
                </span>
              </div>
              <p className="text-xs text-stone-400">
                Retouching photo for: <strong className="text-stone-200">{dish.name}</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* View Mode Toggle */}
            <div className="flex items-center bg-stone-950 p-1 rounded-xl border border-stone-800 text-xs">
              <button
                type="button"
                onClick={() => setViewMode('split')}
                className={`px-2.5 py-1 rounded-lg transition ${
                  viewMode === 'split' ? 'bg-amber-500/20 text-amber-300' : 'text-stone-400'
                }`}
              >
                Before/After Split
              </button>
              <button
                type="button"
                onClick={() => setViewMode('side')}
                className={`px-2.5 py-1 rounded-lg transition ${
                  viewMode === 'side' ? 'bg-amber-500/20 text-amber-300' : 'text-stone-400'
                }`}
              >
                Side by Side
              </button>
              <button
                type="button"
                onClick={() => setViewMode('current')}
                className={`px-2.5 py-1 rounded-lg transition ${
                  viewMode === 'current' ? 'bg-amber-500/20 text-amber-300' : 'text-stone-400'
                }`}
              >
                Current Result
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-stone-400 hover:text-stone-100 hover:bg-stone-800 transition text-lg"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Main Visual Comparison Area */}
          <div className="bg-stone-950 rounded-2xl border border-stone-800 p-3 relative flex items-center justify-center min-h-[340px]">
            {isEditing && (
              <div className="absolute inset-0 bg-stone-950/80 backdrop-blur-sm z-30 rounded-2xl flex flex-col items-center justify-center gap-3">
                <div className="w-10 h-10 border-3 border-amber-400 border-t-transparent rounded-full animate-spin" />
                <p className="text-xs font-semibold text-amber-300 animate-pulse">
                  Applying culinary retouch with gemini-3.1-flash-image-preview...
                </p>
                <p className="text-[11px] text-stone-400">
                  Modifying textures, lighting, and ingredients
                </p>
              </div>
            )}

            {/* Split Slider View */}
            {viewMode === 'split' && (
              <div className="relative w-full max-w-xl aspect-square mx-auto rounded-xl overflow-hidden select-none border border-stone-800 shadow-xl">
                {/* Original (Underneath) */}
                <img
                  src={dish.photoUrl}
                  alt="Original"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />
                <span className="absolute bottom-3 left-3 z-10 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-stone-900/80 text-stone-300 border border-stone-700">
                  Original
                </span>

                {/* Retouched (Clipped by slider) */}
                <div
                  className="absolute inset-0 overflow-hidden pointer-events-none"
                  style={{ width: `${sliderPosition}%` }}
                >
                  <img
                    src={currentPreviewUrl}
                    alt="Retouched"
                    className="absolute inset-0 w-full h-full object-cover max-w-none"
                    style={{ width: '100%', height: '100%' }}
                  />
                  <span className="absolute bottom-3 right-3 z-10 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500/90 text-stone-950 font-sans shadow">
                    Retouched
                  </span>
                </div>

                {/* Draggable Divider Line */}
                <div
                  className="absolute top-0 bottom-0 z-20 w-0.5 bg-amber-400 cursor-ew-resize shadow-[0_0_10px_rgba(251,191,36,0.6)]"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-amber-400 text-stone-950 flex items-center justify-center shadow-lg font-bold text-xs pointer-events-auto">
                    ↔
                  </div>
                </div>

                {/* Range Input Overlay */}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sliderPosition}
                  onChange={(e) => setSliderPosition(Number(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                />
              </div>
            )}

            {/* Side-by-side View */}
            {viewMode === 'side' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-3xl mx-auto">
                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">
                    Original Shot
                  </span>
                  <div className="aspect-square rounded-xl overflow-hidden border border-stone-800 bg-stone-900">
                    <img
                      src={dish.photoUrl}
                      alt="Original"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">
                    Retouched (gemini-3.1-flash-image-preview)
                  </span>
                  <div className="aspect-square rounded-xl overflow-hidden border border-amber-500/40 bg-stone-900 ring-1 ring-amber-500/30">
                    <img
                      src={currentPreviewUrl}
                      alt="Retouched"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Current Result View */}
            {viewMode === 'current' && (
              <div className="w-full max-w-lg aspect-square mx-auto rounded-xl overflow-hidden border border-stone-800 shadow-2xl">
                <img
                  src={currentPreviewUrl}
                  alt="Current"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>

          {errorMessage && (
            <div className="p-3 rounded-xl bg-red-950/40 border border-red-800/60 text-red-300 text-xs">
              {errorMessage}
            </div>
          )}

          {/* Quick Preset Prompts */}
          <div className="space-y-2">
            <span className="text-xs font-semibold text-stone-300 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>One-Click Retouch Presets:</span>
            </span>
            <div className="flex flex-wrap gap-2">
              {presetSuggestions.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleApplyEdit(preset.prompt)}
                  disabled={isEditing}
                  className="px-3 py-1.5 rounded-xl text-xs font-medium bg-stone-950 hover:bg-amber-500/10 border border-stone-800 hover:border-amber-500/40 text-stone-300 hover:text-amber-300 transition flex items-center gap-1.5 disabled:opacity-50"
                >
                  <span>{preset.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Edit Text Prompt Input */}
          <div className="space-y-2 pt-2 border-t border-stone-800">
            <label className="text-xs font-semibold text-stone-300 uppercase tracking-wider flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Wand2 className="w-3.5 h-3.5 text-amber-400" />
                <span>Text-Prompt Image Editing Instruction</span>
              </span>
              <span className="text-[11px] text-stone-400">
                Neural image editing assistant
              </span>
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={editPrompt}
                onChange={(e) => setEditPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && editPrompt.trim()) {
                    handleApplyEdit();
                  }
                }}
                placeholder="e.g. Add hot rising steam, sprinkle fresh cracked pepper, and add a crystal wine glass in background..."
                className="flex-1 bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-xs text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-500"
              />
              <button
                type="button"
                onClick={() => handleApplyEdit()}
                disabled={isEditing || !editPrompt.trim()}
                className="px-4 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 disabled:opacity-50 transition shadow flex items-center gap-1.5"
              >
                <Wand2 className="w-3.5 h-3.5" />
                <span>Apply Edit</span>
              </button>
            </div>
          </div>
        </div>

        {/* Modal Bottom Actions */}
        <div className="px-6 py-4 border-t border-stone-800 bg-stone-950/80 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setCurrentPreviewUrl(dish.photoUrl || '')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs text-stone-400 hover:text-stone-200 border border-stone-800 hover:border-stone-700 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Revert to Original</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs text-stone-300 hover:text-stone-100 bg-stone-900 hover:bg-stone-800 border border-stone-800 transition"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Retouched</span>
            </button>

            <button
              type="button"
              onClick={handleSaveAndClose}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-stone-950 bg-amber-400 hover:bg-amber-300 transition shadow"
            >
              <Check className="w-4 h-4 stroke-[3]" />
              <span>Save & Update Dish Card</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import {
  Sparkles,
  Flame,
  Maximize2,
  Camera,
  Layers,
  Sliders,
  Check,
  Zap,
} from 'lucide-react';
import { PhotographyStyle, ImageSize, AspectRatio, CameraAngle, StudioConfig } from '../types';

interface StudioControlsProps {
  config: StudioConfig;
  onChange: (newConfig: StudioConfig) => void;
  dishesCount: number;
}

export const StudioControls: React.FC<StudioControlsProps> = ({
  config,
  onChange,
  dishesCount,
}) => {
  const stylesList: {
    id: PhotographyStyle;
    title: string;
    subtitle: string;
    description: string;
    icon: string;
    badge: string;
    previewBg: string;
  }[] = [
    {
      id: 'Rustic/Dark',
      title: 'Rustic / Dark',
      subtitle: 'Moody Chiaroscuro',
      description:
        'Directional low-key side-lighting, dark charcoal slate or weathered oak timber, rich warm shadows, coarse sea salt flakes, artisan linen.',
      icon: '🕯️',
      badge: 'Artisanal & Intimate',
      previewBg: 'from-stone-900 via-amber-950/40 to-stone-950 border-amber-600/30',
    },
    {
      id: 'Bright/Modern',
      title: 'Bright / Modern',
      subtitle: 'Airy High-Key Daylight',
      description:
        'Clean natural morning sunlight, crisp white Carrera marble, minimalist Scandinavian plating, delicate microgreens, soft luminous shadows.',
      icon: '☀️',
      badge: 'Michelin Contemporary',
      previewBg: 'from-sky-950/30 via-stone-900 to-amber-950/20 border-sky-400/30',
    },
    {
      id: 'Social Media',
      title: 'Social Media (Top-Down)',
      subtitle: '90° Overhead Flat-Lay',
      description:
        'Strict bird’s-eye composition. Centered artisan dish framed by deconstructed raw herbs, Meyer lemons, peppercorns, cutlery, and wine.',
      icon: '📱',
      badge: 'Instagram & TikTok Viral',
      previewBg: 'from-purple-950/30 via-stone-900 to-pink-950/20 border-pink-500/30',
    },
  ];

  const sizeOptions: { size: ImageSize; label: string; desc: string; bestFor: string }[] = [
    { size: '1K', label: '1K Resolution', desc: '1024 × 1024', bestFor: 'Web & Digital QR Menus' },
    { size: '2K', label: '2K Ultra HD', desc: '2048 × 2048', bestFor: 'Print Menus & Posters' },
    { size: '4K', label: '4K Master Studio', desc: '4096 × 4096', bestFor: 'Large Format & Billboards' },
  ];

  const aspectRatios: { ratio: AspectRatio; label: string; iconShape: string }[] = [
    { ratio: '1:1', label: '1:1 Square', iconShape: 'w-4 h-4' },
    { ratio: '4:3', label: '4:3 Classic', iconShape: 'w-4.5 h-3.5' },
    { ratio: '16:9', label: '16:9 Hero', iconShape: 'w-5 h-3' },
    { ratio: '9:16', label: '9:16 Story', iconShape: 'w-3 h-5' },
  ];

  const cameraAngles: { id: CameraAngle; label: string }[] = [
    { id: '45-degree diner angle', label: '45° Diner View (Classic Perspective)' },
    { id: 'macro close-up texture', label: 'Macro Texture (Glazes & Sear Detail)' },
    { id: 'top-down overhead flat lay', label: '90° Overhead Flat Lay' },
    { id: 'eye-level profile', label: 'Eye-Level Profile (Height & Layers)' },
  ];

  return (
    <div className="bg-stone-900/70 border border-stone-800 rounded-2xl p-5 lg:p-6 shadow-xl mb-8 space-y-6">
      {/* Studio Header bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-stone-800 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Sliders className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base font-bold text-stone-100 font-serif">
              Studio Photography Controls
            </h2>
            <p className="text-xs text-stone-400">
              Configure culinary lighting, style aesthetic, and high-fidelity camera parameters
            </p>
          </div>
        </div>

        {/* Model Indicator */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-amber-400/10 text-amber-300 border border-amber-400/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>HQ Model: gemini-3-pro-image-preview</span>
          </div>
        </div>
      </div>

      {/* 1. PHOTOGRAPHY STYLE TOGGLES (Prominent Section) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold text-stone-300 uppercase tracking-wider flex items-center gap-1.5">
            <span>Aesthetic & Lighting Style</span>
            <span className="text-[10px] lowercase text-amber-400 font-normal">
              (select one)
            </span>
          </label>
          <span className="text-xs text-stone-400">
            Selected: <strong className="text-amber-400">{config.style}</strong>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {stylesList.map((st) => {
            const isSelected = config.style === st.id;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => onChange({ ...config, style: st.id })}
                className={`relative text-left p-4 rounded-xl border transition-all flex flex-col justify-between ${
                  isSelected
                    ? `bg-gradient-to-b ${st.previewBg} ring-2 ring-amber-400/50 shadow-lg shadow-amber-950/40 border-amber-400/50`
                    : 'bg-stone-950/60 hover:bg-stone-950/90 border-stone-800 hover:border-stone-700'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-2xl p-1.5 rounded-lg bg-stone-900/80 border border-stone-700/50 inline-block">
                      {st.icon}
                    </span>
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        isSelected
                          ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30'
                          : 'bg-stone-800 text-stone-400'
                      }`}
                    >
                      {st.badge}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-stone-100 flex items-center justify-between">
                    <span>{st.title}</span>
                    {isSelected && (
                      <Check className="w-4 h-4 text-amber-400 stroke-[3]" />
                    )}
                  </h3>
                  <p className="text-xs text-amber-400/90 font-medium mb-1.5">
                    {st.subtitle}
                  </p>
                  <p className="text-[11px] text-stone-400 leading-relaxed">
                    {st.description}
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-stone-800/80 flex items-center justify-between text-[11px]">
                  <span className="text-stone-500">Lens Profile</span>
                  <span className="text-stone-300 font-mono text-[10px]">
                    {st.id === 'Rustic/Dark'
                      ? '85mm f/2.0 Directional'
                      : st.id === 'Bright/Modern'
                      ? '50mm f/2.8 Daylight'
                      : '35mm f/4.0 Flat-Lay'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. RESOLUTION AFFORDANCE (1K, 2K, 4K) & ASPECT RATIO */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2 border-t border-stone-800/80">
        {/* Image Size Selection - MANDATORY AFFORDANCE for gemini-3-pro-image-preview */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-stone-300 uppercase tracking-wider flex items-center gap-1.5">
              <Maximize2 className="w-3.5 h-3.5 text-amber-400" />
              <span>Image Resolution (Affordance)</span>
            </label>
            <span className="text-[11px] text-stone-400">
              Active: <strong className="text-amber-400 font-mono">{config.imageSize}</strong>
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {sizeOptions.map((opt) => {
              const isSelected = config.imageSize === opt.size;
              return (
                <button
                  key={opt.size}
                  type="button"
                  onClick={() => onChange({ ...config, imageSize: opt.size })}
                  className={`p-2.5 rounded-xl border text-left transition flex flex-col justify-between ${
                    isSelected
                      ? 'bg-amber-500/10 border-amber-500/50 ring-1 ring-amber-500/40 text-stone-100'
                      : 'bg-stone-950/60 border-stone-800 hover:border-stone-700 text-stone-400'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-stone-100 font-mono">
                      {opt.size}
                    </span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-amber-400 stroke-[3]" />}
                  </div>
                  <span className="text-[10px] text-stone-400 font-mono block">
                    {opt.desc}
                  </span>
                  <span className="text-[9px] text-amber-400/80 mt-1 font-medium truncate block">
                    {opt.bestFor}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="text-[10px] text-stone-400 leading-normal">
            Specifies output resolution rendered by <code className="text-stone-300 font-mono">gemini-3-pro-image-preview</code>.
          </p>
        </div>

        {/* Aspect Ratio Selection */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-stone-300 uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-amber-400" />
              <span>Aspect Ratio</span>
            </label>
            <span className="text-[11px] text-stone-400 font-mono">
              {config.aspectRatio}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {aspectRatios.map((ar) => {
              const isSelected = config.aspectRatio === ar.ratio;
              return (
                <button
                  key={ar.ratio}
                  type="button"
                  onClick={() => onChange({ ...config, aspectRatio: ar.ratio })}
                  className={`p-2 rounded-xl border text-center transition flex flex-col items-center justify-center gap-1.5 ${
                    isSelected
                      ? 'bg-amber-500/10 border-amber-500/50 ring-1 ring-amber-500/40 text-stone-100'
                      : 'bg-stone-950/60 border-stone-800 hover:border-stone-700 text-stone-400'
                  }`}
                >
                  <div
                    className={`border border-current rounded-sm ${ar.iconShape} ${
                      isSelected ? 'border-amber-400' : 'border-stone-600'
                    }`}
                  />
                  <span className="text-[11px] font-medium">{ar.label}</span>
                </button>
              );
            })}
          </div>
          <p className="text-[10px] text-stone-400">
            Square (1:1) is optimal for Instagram feeds & print card layouts.
          </p>
        </div>
      </div>

      {/* 3. CAMERA ANGLE & STEAM ACCENT CONTROLS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-stone-800/80 items-end">
        {/* Camera Angle */}
        <div className="md:col-span-2 space-y-1.5">
          <label className="text-xs font-semibold text-stone-300 uppercase tracking-wider flex items-center gap-1.5">
            <Camera className="w-3.5 h-3.5 text-amber-400" />
            <span>Camera Perspective</span>
          </label>
          <select
            value={config.cameraAngle}
            onChange={(e) =>
              onChange({ ...config, cameraAngle: e.target.value as CameraAngle })
            }
            className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-xs text-stone-200 focus:outline-none focus:border-amber-500/60"
          >
            {cameraAngles.map((ca) => (
              <option key={ca.id} value={ca.id}>
                {ca.label}
              </option>
            ))}
          </select>
        </div>

        {/* Rising Steam Effect Toggle */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-stone-300 uppercase tracking-wider flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-orange-400" />
            <span>Thermal FX</span>
          </label>
          <button
            type="button"
            onClick={() => onChange({ ...config, steamEffect: !config.steamEffect })}
            className={`w-full py-2 px-3 rounded-xl border text-xs font-medium flex items-center justify-between transition ${
              config.steamEffect
                ? 'bg-orange-500/10 border-orange-500/40 text-orange-300'
                : 'bg-stone-950 border-stone-800 text-stone-400 hover:border-stone-700'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <Flame className={`w-3.5 h-3.5 ${config.steamEffect ? 'text-orange-400 fill-orange-400/30' : 'text-stone-500'}`} />
              <span>Rising Warm Steam</span>
            </span>
            <span
              className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                config.steamEffect ? 'bg-orange-500/20 text-orange-300' : 'bg-stone-800 text-stone-500'
              }`}
            >
              {config.steamEffect ? 'ON' : 'OFF'}
            </span>
          </button>
        </div>
      </div>

      {/* 4. OPTIONAL CUSTOM DIRECTOR INSTRUCTIONS */}
      <div className="space-y-1.5 pt-2 border-t border-stone-800/80">
        <label className="text-xs font-semibold text-stone-300 uppercase tracking-wider flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Director's Custom Styling Notes (Optional)</span>
          </span>
          <span className="text-[10px] text-stone-400">
            e.g. background props, glassware, specific garnishes
          </span>
        </label>
        <input
          type="text"
          value={config.customPromptModifier}
          onChange={(e) =>
            onChange({ ...config, customPromptModifier: e.target.value })
          }
          placeholder="e.g. Include a vintage faceted wine glass with deep red Chianti in soft background bokeh..."
          className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2 text-xs text-stone-200 placeholder-stone-600 focus:outline-none focus:border-amber-500/60"
        />
      </div>
    </div>
  );
};

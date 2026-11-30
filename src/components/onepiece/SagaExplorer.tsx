import React, { useState } from 'react';
import { Compass, Film, BookOpen, Skull, Flame, Star, Sparkles, ChevronRight } from 'lucide-react';
import { ONE_PIECE_SAGAS, SagaInfo } from '../../data/onePieceData';

export const SagaExplorer: React.FC = () => {
  const [selectedSaga, setSelectedSaga] = useState<SagaInfo>(ONE_PIECE_SAGAS[0]);

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xl">🗺️</span>
            <h2 className="text-2xl font-serif font-black tracking-tight text-stone-100">
              The Grand Line Voyage & Sagas
            </h2>
          </div>
          <p className="text-xs text-stone-400 mt-1">
            27 years of epic storytelling across 10 monumental sagas from Romance Dawn to Egghead
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-stone-400 font-mono">
          <span>10 Sagas</span>
          <span aria-hidden="true">·</span>
          <span>1,120+ Episodes</span>
          <span aria-hidden="true">·</span>
          <span>1,120+ Manga Chapters</span>
        </div>
      </div>

      {/* Horizontal Saga Navigation Ribbon */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {ONE_PIECE_SAGAS.map((saga, index) => {
          const isSelected = selectedSaga.id === saga.id;
          return (
            <button
              key={saga.id}
              type="button"
              onClick={() => setSelectedSaga(saga)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition flex items-center gap-2 flex-shrink-0 border ${
                isSelected
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-md shadow-amber-950/40'
                  : 'bg-stone-900/60 text-stone-400 hover:text-stone-200 border-stone-800 hover:border-stone-700'
              }`}
            >
              <span className="font-mono text-[10px] text-stone-500">
                0{index + 1}
              </span>
              <span>{saga.name.split(' ')[0]}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Saga Detailed Dossier */}
      <div className="bg-stone-900/80 border border-stone-800 rounded-3xl p-6 lg:p-8 shadow-2xl space-y-6">
        {/* Saga Header */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b border-stone-800 pb-5">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-mono text-amber-400 font-bold mb-1">
              <span>{selectedSaga.timeline}</span>
              <span aria-hidden="true">·</span>
              <span className="text-stone-400 font-normal">{selectedSaga.japaneseTitle}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif font-black text-stone-100">
              {selectedSaga.name}
            </h3>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <div className="p-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-300">
              <span className="text-[10px] uppercase font-bold text-stone-500 block mb-0.5">
                Anime Episodes
              </span>
              <span className="font-bold text-amber-400">{selectedSaga.episodes}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-300">
              <span className="text-[10px] uppercase font-bold text-stone-500 block mb-0.5">
                Manga Chapters
              </span>
              <span className="font-bold text-stone-100">{selectedSaga.chapters}</span>
            </div>
          </div>
        </div>

        {/* Narrative Summary */}
        <div className="space-y-2">
          <h4 className="text-xs uppercase font-bold tracking-wider text-stone-400">
            Voyage Synopsis
          </h4>
          <p className="text-stone-200 text-sm leading-relaxed font-serif">
            {selectedSaga.summary}
          </p>
        </div>

        {/* Individual Arcs Breakdown */}
        <div className="space-y-3">
          <h4 className="text-xs uppercase font-bold tracking-wider text-amber-400 flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5" />
            <span>Story Arcs in this Saga</span>
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {selectedSaga.arcs.map((arc, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-stone-950 border border-stone-800/90 text-xs space-y-1 hover:border-amber-500/30 transition"
              >
                <div className="flex items-center justify-between text-[10px] text-stone-500 font-mono">
                  <span>Episodes {arc.episodes}</span>
                </div>
                <h5 className="font-bold text-stone-100 text-sm">{arc.name}</h5>
                <p className="text-[11px] text-stone-400">
                  Primary Antagonist: <strong className="text-red-400">{arc.keyVillain}</strong>
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Iconic Moments & Lore Revelations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2">
          {/* Iconic Moment Card */}
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-1.5">
            <span className="text-[10px] uppercase font-bold tracking-wider text-amber-400 flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>Defining Iconic Climax</span>
            </span>
            <p className="font-serif italic text-sm text-stone-100 leading-snug">
              {selectedSaga.iconicMoment}
            </p>
          </div>

          {/* Historical Lore Card */}
          <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800 space-y-1.5">
            <span className="text-[10px] uppercase font-bold tracking-wider text-purple-400 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>World Government & Void Century Lore</span>
            </span>
            <p className="text-xs text-stone-300 leading-relaxed">
              {selectedSaga.majorLore}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

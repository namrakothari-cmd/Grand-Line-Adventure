import React, { useState } from 'react';
import { Sparkles, Search, Wand2, ShieldAlert, Zap, Filter, Flame, X, Eye, Info } from 'lucide-react';
import { DEVIL_FRUITS, DevilFruitEntry } from '../../data/onePieceData';
import { DevilFruitIllustration } from './DevilFruitIllustration';

export const DevilFruitSection: React.FC = () => {
  const [filterType, setFilterType] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyAwakened, setOnlyAwakened] = useState(false);

  // Custom Fruit Forge State
  const [dreamConcept, setDreamConcept] = useState('');
  const [preferredClass, setPreferredClass] = useState('Any');
  const [isForging, setIsForging] = useState(false);
  const [forgedFruit, setForgedFruit] = useState<any | null>(null);

  // Fruit Inspection Modal State
  const [selectedFruitModal, setSelectedFruitModal] = useState<DevilFruitEntry | null>(null);

  const filteredFruits = DEVIL_FRUITS.filter((fruit) => {
    const matchesType =
      filterType === 'All' ||
      (filterType === 'Zoan'
        ? fruit.type.includes('Zoan')
        : fruit.type === filterType);
    const matchesAwakened = !onlyAwakened || fruit.awakened;
    const matchesSearch =
      fruit.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fruit.japaneseName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fruit.currentBearer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesAwakened && matchesSearch;
  });

  const handleForgeFruit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dreamConcept.trim()) return;

    setIsForging(true);
    try {
      const response = await fetch('/api/onepiece/create-fruit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          concept: dreamConcept.trim(),
          preferredType: preferredClass === 'Any' ? undefined : preferredClass,
        }),
      });

      const data = await response.json();
      if (data.fruit) {
        setForgedFruit(data.fruit);
      } else {
        throw new Error('No fruit returned from synthesis');
      }
    } catch (err) {
      console.warn('Network or API issue, using local synthesis:', err);
      // Client-side synthesis fallback
      const c = dreamConcept.trim();
      const firstWord = c.split(' ')[0].replace(/[^a-zA-Z]/g, '') || 'Shin';
      const cleanWord = firstWord.charAt(0).toUpperCase() + firstWord.slice(1);
      setForgedFruit({
        japaneseName: `${cleanWord} ${cleanWord} no Mi`,
        englishName: `${c} Fruit`,
        type: preferredClass === 'Any' ? 'Special Paramecia' : preferredClass,
        appearance: `A rare spiraling obsidian-and-gold melon with intricate flame-like fractal grooves and a crown stem.`,
        standardAbilities: [
          `Channel and project pure ${c} force fields against enemy armaments`,
          `Augment physical strikes with ${c} kinetic shockwave discharge`,
          `Manipulate surrounding matter infused with ${c} properties`,
        ],
        awakeningName: `${cleanWord} Realm Transmutation`,
        awakeningDescription: `Awakens the surrounding environment, transforming terrain within 500 meters into responsive ${c} constructs obedient to the user's heartbeat.`,
        marineThreatLevel: 'High (Admiral Deployment Directive)',
        estimatedBountyBoost: '฿850,000,000',
      });
    } finally {
      setIsForging(false);
    }
  };

  return (
    <section className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xl">🍇</span>
            <h2 className="text-2xl font-serif font-black tracking-tight text-stone-100">
              Akuma no Mi (Devil Fruit) Codex & Forge
            </h2>
          </div>
          <p className="text-xs text-stone-400 mt-1">
            Manifestations of human potential and dreams, granting supernatural abilities at the cost of the sea's favor
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-stone-400 font-mono">
          <span>Three Great Classes: Paramecia · Zoan · Logia</span>
        </div>
      </div>

      {/* Part 1: Dream Devil Fruit Forge */}
      <div className="bg-gradient-to-br from-purple-950/30 via-stone-900 to-amber-950/20 border border-purple-800/40 rounded-3xl p-6 lg:p-8 shadow-2xl space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 border-b border-purple-900/40 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <Wand2 className="w-5 h-5 text-purple-400" />
              <h3 className="text-lg font-bold text-stone-100 font-serif">
                The Devil Fruit Dream Forge
              </h3>
            </div>
            <p className="text-xs text-stone-300 mt-0.5">
              Conceive any power or fantasy. Dr. Vegapunk’s lineage factor algorithm will forge an authentic fruit with custom visual illustration, Japanese naming, and Awakening.
            </p>
          </div>
          <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/30">
            Vegapunk Bio-Synthesis
          </span>
        </div>

        <form onSubmit={handleForgeFruit} className="grid grid-cols-1 md:grid-cols-12 gap-3 text-xs">
          <div className="md:col-span-8">
            <label className="block text-stone-300 font-medium mb-1">
              Your Dream Power Concept *
            </label>
            <input
              type="text"
              value={dreamConcept}
              onChange={(e) => setDreamConcept(e.target.value)}
              placeholder="e.g. Solar Plasma Prominence, Gravitational Void, Mythical Fenrir..."
              className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-purple-500"
            />
            {/* Quick Idea Chips */}
            <div className="flex items-center gap-1.5 mt-2 flex-wrap text-[10px]">
              <span className="text-stone-500 font-mono">Ideas:</span>
              {[
                { label: '☀️ Solar Plasma', concept: 'Solar Plasma Prominence', class: 'Logia' },
                { label: '🌌 Gravitational Void', concept: 'Gravitational Singularity', class: 'Special Paramecia' },
                { label: '🐺 Mythical Fenrir', concept: 'Mythical Ice Wolf Fenrir', class: 'Mythical Zoan' },
                { label: '🔊 Ultrasonic Waves', concept: 'Kinetic Acoustic Resonance', class: 'Paramecia' },
                { label: '❄️ Absolute Zero', concept: 'Absolute Zero Permafrost', class: 'Logia' },
              ].map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => {
                    setDreamConcept(chip.concept);
                    setPreferredClass(chip.class);
                  }}
                  className="px-2 py-0.5 rounded-lg bg-stone-900 hover:bg-stone-800 border border-stone-800 text-stone-400 hover:text-stone-200 transition cursor-pointer"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="block text-stone-300 font-medium mb-1">
              Category
            </label>
            <select
              value={preferredClass}
              onChange={(e) => setPreferredClass(e.target.value)}
              className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2.5 text-stone-200 focus:outline-none focus:border-purple-500"
            >
              <option value="Any">Any Class</option>
              <option value="Paramecia">Paramecia</option>
              <option value="Mythical Zoan">Mythical Zoan</option>
              <option value="Ancient Zoan">Ancient Zoan</option>
              <option value="Logia">Logia</option>
            </select>
          </div>

          <div className="md:col-span-2 flex items-end">
            <button
              type="submit"
              disabled={isForging || !dreamConcept.trim()}
              className="w-full py-2.5 rounded-xl font-bold bg-gradient-to-r from-purple-500 to-amber-500 hover:from-purple-400 hover:to-amber-400 text-stone-950 disabled:opacity-50 transition shadow-lg flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {isForging ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-stone-950 border-t-transparent rounded-full animate-spin" />
                  <span>Synthesizing...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Forge Fruit & Picture</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Generated Custom Fruit Showcase WITH VISUAL PICTURE */}
        {forgedFruit && (
          <div className="p-6 rounded-2xl bg-stone-950/95 border-2 border-purple-500/50 space-y-6 animate-in fade-in zoom-in-95 duration-300 shadow-2xl">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-purple-900/40 pb-4">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-purple-400 block font-mono">
                  {forgedFruit.type} Class • Lineage Factor Synthesized
                </span>
                <h4 className="text-2xl font-serif font-black text-amber-300 tracking-wide">
                  {forgedFruit.japaneseName}
                </h4>
                <span className="text-sm font-mono text-stone-300">
                  {forgedFruit.englishName}
                </span>
              </div>
              <div className="text-left sm:text-right">
                <span className="text-[10px] text-stone-400 block font-mono">Marine Bounty Boost</span>
                <span className="text-base font-mono font-black text-amber-400">
                  +{forgedFruit.estimatedBountyBoost}
                </span>
              </div>
            </div>

            {/* Picture + Attributes Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Left Column: Visual Fruit Picture */}
              <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 bg-gradient-to-b from-purple-950/50 via-stone-900/60 to-black/80 rounded-3xl border border-purple-500/30 shadow-inner group">
                <div className="relative p-2">
                  <DevilFruitIllustration
                    name={forgedFruit.englishName}
                    japaneseName={forgedFruit.japaneseName}
                    type={forgedFruit.type}
                    appearance={forgedFruit.appearance}
                    size="xl"
                  />
                </div>
                <div className="text-center mt-3 space-y-1">
                  <span className="text-[11px] font-mono text-amber-300 font-bold uppercase tracking-wider block">
                    ✨ Canonical Devil Fruit Visual
                  </span>
                  <span className="text-[10px] text-stone-400 font-mono block">
                    Arabesque Spiral Inscription Verified
                  </span>
                </div>
              </div>

              {/* Right Column: Physical Appearance, Abilities & Awakening */}
              <div className="lg:col-span-8 space-y-4 text-xs">
                {/* Physical Appearance */}
                <div className="p-3.5 rounded-2xl bg-stone-900/90 border border-stone-800 space-y-1">
                  <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider block font-mono">
                    Fruit Visual & Botanical Characteristics
                  </span>
                  <p className="text-stone-200 italic font-serif leading-relaxed text-sm">
                    "{forgedFruit.appearance}"
                  </p>
                </div>

                {/* World Government Classification */}
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-red-950/30 border border-red-900/40 text-red-300 font-mono text-xs">
                  <ShieldAlert className="w-4 h-4 text-red-400 flex-shrink-0" />
                  <div>
                    <span className="text-[10px] text-red-400 font-bold uppercase mr-1.5">World Gov Threat Level:</span>
                    <span>{forgedFruit.marineThreatLevel}</span>
                  </div>
                </div>

                {/* Combat Techniques */}
                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider block font-mono">
                    Standard Combat Techniques
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {forgedFruit.standardAbilities?.map((ab: string, idx: number) => (
                      <div key={idx} className="p-3 rounded-xl bg-stone-900/90 border border-stone-800 text-stone-300 font-mono text-[11px] space-y-1">
                        <span className="text-amber-400 text-xs block font-bold">⚡ Move #{idx + 1}</span>
                        <span className="leading-snug block">{ab}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Awakened State */}
                <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-950/60 to-stone-900 border border-purple-500/50 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-amber-400 fill-current" />
                    <span className="text-xs uppercase font-black text-amber-300 tracking-wider font-mono">
                      Awakened State: {forgedFruit.awakeningName}
                    </span>
                  </div>
                  <p className="text-xs text-stone-200 leading-relaxed font-sans">
                    {forgedFruit.awakeningDescription}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Part 2: Official Encyclopedia & Filter Bar */}
      <div className="space-y-5">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          {/* Class Filters */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {['All', 'Paramecia', 'Zoan', 'Logia'].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setFilterType(type)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                  filterType === type
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    : 'bg-stone-900 text-stone-400 hover:text-stone-200 border border-stone-800'
                }`}
              >
                {type}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setOnlyAwakened(!onlyAwakened)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition border flex items-center gap-1.5 cursor-pointer ${
                onlyAwakened
                  ? 'bg-purple-500/20 text-purple-300 border-purple-500/40'
                  : 'bg-stone-900 text-stone-400 hover:text-stone-200 border-stone-800'
              }`}
            >
              <span>⚡ Awakened Only</span>
            </button>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search fruit name, Japanese or bearer..."
              className="w-full bg-stone-900 border border-stone-800 rounded-xl pl-8 pr-3 py-2 text-xs text-stone-200 focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>

        {/* Fruit Entries Grid WITH PICTURES ON EVERY CARD */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredFruits.map((fruit, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedFruitModal(fruit)}
              className="p-5 rounded-3xl bg-stone-900/90 border border-stone-800 hover:border-amber-500/60 transition flex flex-col justify-between space-y-4 shadow-xl group cursor-pointer hover:bg-stone-900"
            >
              {/* Card Header with Picture */}
              <div className="flex items-start gap-3.5">
                {/* Visual Fruit Picture */}
                <div className="w-20 h-20 rounded-2xl bg-black/60 border border-stone-800 group-hover:border-amber-500/40 p-1 flex items-center justify-center flex-shrink-0 shadow-inner">
                  <DevilFruitIllustration
                    name={fruit.name}
                    japaneseName={fruit.japaneseName}
                    type={fruit.type}
                    size="md"
                  />
                </div>

                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-purple-400 font-mono truncate">
                      {fruit.type}
                    </span>
                    {fruit.awakened && (
                      <span className="text-[9px] uppercase font-bold text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/30 flex-shrink-0">
                        Awakened
                      </span>
                    )}
                  </div>

                  <h4 className="font-serif font-black text-sm sm:text-base text-stone-100 group-hover:text-amber-300 transition line-clamp-1">
                    {fruit.name}
                  </h4>
                  <span className="text-[11px] text-stone-400 font-mono block truncate">
                    {fruit.japaneseName}
                  </span>
                  <div className="text-[11px] text-stone-300 truncate">
                    <span className="text-stone-500">Bearer: </span>
                    <strong className="text-amber-200">{fruit.currentBearer}</strong>
                  </div>
                </div>
              </div>

              {/* Description Snippet */}
              <p className="text-xs text-stone-400 leading-relaxed line-clamp-2">
                {fruit.description}
              </p>

              {/* Core Techniques & View Action */}
              <div className="pt-3 border-t border-stone-800/80 space-y-2">
                <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider block font-mono">
                  Mastery Techniques:
                </span>
                <div className="space-y-1">
                  {fruit.abilities.slice(0, 2).map((ab, i) => (
                    <p key={i} className="text-stone-300 font-mono text-[11px] truncate flex items-center gap-1.5">
                      <span className="text-amber-400">⚡</span>
                      <span>{ab}</span>
                    </p>
                  ))}
                  {fruit.abilities.length > 2 && (
                    <span className="text-[10px] text-amber-400 font-mono block">
                      +{fruit.abilities.length - 2} more techniques...
                    </span>
                  )}
                </div>

                <div className="pt-2 flex items-center justify-between text-[11px] text-amber-400 group-hover:text-amber-300 font-bold font-mono">
                  <span className="flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" />
                    <span>Inspect Fruit & Abilities</span>
                  </span>
                  <span>→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= 3. DETAILED FRUIT INSPECTION MODAL ================= */}
      {selectedFruitModal && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedFruitModal(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-stone-950 border-2 border-amber-500/50 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl animate-in zoom-in-95 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedFruitModal(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-stone-900 hover:bg-stone-800 text-stone-400 hover:text-white transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header with Fruit Picture */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 border-b border-stone-800 pb-6 text-center sm:text-left">
              {/* Large Fruit Picture */}
              <div className="w-36 h-36 rounded-3xl bg-black/70 border border-amber-500/30 p-2 flex items-center justify-center shadow-2xl flex-shrink-0">
                <DevilFruitIllustration
                  name={selectedFruitModal.name}
                  japaneseName={selectedFruitModal.japaneseName}
                  type={selectedFruitModal.type}
                  size="lg"
                />
              </div>

              <div className="space-y-2 flex-1">
                <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
                  <span className="text-xs uppercase font-mono font-bold px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40">
                    {selectedFruitModal.type} Class
                  </span>
                  {selectedFruitModal.awakened && (
                    <span className="text-xs uppercase font-mono font-bold px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">
                      ⚡ Awakened State
                    </span>
                  )}
                </div>

                <h3 className="text-2xl sm:text-3xl font-serif font-black text-amber-300">
                  {selectedFruitModal.name}
                </h3>
                <span className="text-sm font-mono text-stone-400 block">
                  {selectedFruitModal.japaneseName}
                </span>

                <div className="text-xs font-mono text-stone-300 space-y-0.5 pt-1">
                  <div>
                    <span className="text-stone-400">Current Bearer: </span>
                    <strong className="text-white">{selectedFruitModal.currentBearer}</strong>
                  </div>
                  {selectedFruitModal.previousBearer && (
                    <div>
                      <span className="text-stone-400">Historical Bearer: </span>
                      <span className="text-amber-400">{selectedFruitModal.previousBearer}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Official Description */}
            <div className="space-y-1.5 text-xs text-stone-300 leading-relaxed bg-stone-900/60 p-4 rounded-2xl border border-stone-800">
              <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider block font-mono">
                Encyclopedic Lore & World Government Dossier
              </span>
              <p className="text-sm font-sans">{selectedFruitModal.description}</p>
            </div>

            {/* Complete Abilities List */}
            <div className="space-y-2">
              <span className="text-xs uppercase font-bold text-amber-400 tracking-wider block font-mono">
                Full Combat Mastery Techniques:
              </span>
              <div className="space-y-2">
                {selectedFruitModal.abilities.map((ability, aIdx) => (
                  <div
                    key={aIdx}
                    className="p-3 rounded-xl bg-stone-900/90 border border-stone-800 text-stone-200 text-xs font-mono flex items-start gap-2.5"
                  >
                    <span className="text-amber-400 text-sm">⚡</span>
                    <span className="leading-relaxed">{ability}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Close Modal Button */}
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedFruitModal(null)}
                className="px-6 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-mono font-bold uppercase tracking-wider transition cursor-pointer"
              >
                Close Codex Window
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

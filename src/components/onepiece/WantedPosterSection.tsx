import React, { useState, useRef } from 'react';
import { Skull, Download, Upload, Sparkles, RefreshCw, Check, Stamp, Filter, Film, TrendingUp } from 'lucide-react';
import { ALL_CHARACTERS, PirateCharacter } from '../../data/onePieceData';
import { CHARACTER_IMAGES } from '../../data/characterImages';
import { BountyProgressionChart } from './BountyProgressionChart';

interface WantedPosterSectionProps {
  onAnimateImage?: (image: string, title: string, prompt?: string) => void;
}

export const WantedPosterSection: React.FC<WantedPosterSectionProps> = ({ onAnimateImage }) => {
  const [activeTab, setActiveTab] = useState<'allposters' | 'progression' | 'generator'>('allposters');
  const [selectedProgressionPirateId, setSelectedProgressionPirateId] = useState<string>('luffy');
  const [crewFilter, setCrewFilter] = useState<string>('all');
  
  // Custom Poster Generator State
  const [customName, setCustomName] = useState('MONKEY D. LUFFY');
  const [customEpithet, setCustomEpithet] = useState('STRAW HAT');
  const [customBounty, setCustomBounty] = useState('3,000,000,000');
  const [customCondition, setCustomCondition] = useState<'DEAD OR ALIVE' | 'ONLY ALIVE' | 'DEAD ONLY'>('DEAD OR ALIVE');
  const [customAvatar, setCustomAvatar] = useState<string>(CHARACTER_IMAGES.luffy || '');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const sampleBounties = [
    { label: 'Rookie (30M)', value: '30,000,000' },
    { label: 'Supernova (100M)', value: '100,000,000' },
    { label: 'Warlord (500M)', value: '500,000,000' },
    { label: 'Calamity (1B)', value: '1,000,000,000' },
    { label: 'Emperor (3B)', value: '3,000,000,000' },
    { label: 'Pirate King (5.5B)', value: '5,564,800,000' },
  ];

  const filteredCharacters = ALL_CHARACTERS.filter((c) => {
    if (crewFilter === 'all') return true;
    return c.crewId === crewFilter;
  });

  const handleSelectCharacterToPoster = (char: PirateCharacter) => {
    setCustomName(char.name.toUpperCase());
    setCustomEpithet(char.epithet.toUpperCase());
    setCustomBounty(char.bounty.replace('฿', '').replace(/[^0-9,]/g, ''));
    setCustomAvatar(char.photoUrl);
    setActiveTab('generator');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setCustomAvatar(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDownloadPoster = () => {
    // Canvas procedural download
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 1140;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Draw parchment paper background
    ctx.fillStyle = '#e8d5b5';
    ctx.fillRect(0, 0, 800, 1140);

    // Weathered paper borders & vignettes
    ctx.fillStyle = '#d2b993';
    ctx.strokeRect(30, 30, 740, 1080);
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#4a3728';
    ctx.strokeRect(40, 40, 720, 1060);

    // "WANTED" Title
    ctx.fillStyle = '#3c2415';
    ctx.font = 'bold 96px serif';
    ctx.textAlign = 'center';
    ctx.letterSpacing = '14px';
    ctx.fillText('WANTED', 400, 150);

    // Photo placeholder
    ctx.fillStyle = '#261b14';
    ctx.fillRect(90, 200, 620, 490);

    // Load and draw avatar image
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      ctx.drawImage(img, 95, 205, 610, 480);
      finishPoster();
    };
    img.onerror = () => {
      ctx.fillStyle = '#4a3728';
      ctx.font = 'bold 36px serif';
      ctx.fillText(customName, 400, 450);
      finishPoster();
    };
    img.src = customAvatar;

    function finishPoster() {
      if (!ctx) return;
      // "DEAD OR ALIVE"
      ctx.fillStyle = '#3c2415';
      ctx.font = 'bold 44px serif';
      ctx.letterSpacing = '8px';
      ctx.fillText(customCondition, 400, 770);

      // Pirate Name
      ctx.font = 'bold 56px serif';
      ctx.letterSpacing = '3px';
      ctx.fillText(customName.toUpperCase(), 400, 860);

      // Berry Amount
      ctx.font = 'bold 64px monospace';
      ctx.letterSpacing = '3px';
      ctx.fillText(`฿ ${customBounty} -`, 400, 950);

      // Marine Seal Text
      ctx.font = 'bold 32px serif';
      ctx.letterSpacing = '12px';
      ctx.fillText('M A R I N E', 400, 1030);

      // Trigger download
      const link = document.createElement('a');
      link.download = `wanted-${customName.toLowerCase().replace(/\s+/g, '-')}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    }
  };

  return (
    <section className="space-y-6">
      {/* Header with Navigation */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xl">📜</span>
            <h2 className="text-2xl font-serif font-black tracking-tight text-stone-100">
              Marine Headquarters Wanted Registry
            </h2>
          </div>
          <p className="text-xs text-stone-400 mt-1">
            Browse authentic Wanted posters for all major pirate crews, or create your own custom bounty poster
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center bg-stone-900 p-1 rounded-xl border border-stone-800 text-xs flex-wrap gap-1">
          <button
            type="button"
            onClick={() => setActiveTab('allposters')}
            className={`px-3.5 py-1.5 rounded-lg font-semibold transition ${
              activeTab === 'allposters'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            All Pirate Bounties ({ALL_CHARACTERS.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('progression')}
            className={`px-3.5 py-1.5 rounded-lg font-semibold transition flex items-center gap-1.5 ${
              activeTab === 'progression'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 shadow'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
            <span>Bounty Arc Progression (D3.js)</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('generator')}
            className={`px-3.5 py-1.5 rounded-lg font-semibold transition flex items-center gap-1.5 ${
              activeTab === 'generator'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Wanted Poster Generator</span>
          </button>
        </div>
      </div>

      {/* Mode 1: All Crews Wanted Poster Gallery */}
      {activeTab === 'allposters' && (
        <div className="space-y-4">
          {/* Quick Fleet Filter */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs">
            <span className="text-stone-500 text-[11px] font-semibold uppercase flex-shrink-0">Filter:</span>
            {[
              { id: 'all', label: 'All Fleets' },
              { id: 'straw-hats', label: 'Straw Hats' },
              { id: 'foxy-pirates', label: '🦊 Foxy Pirates' },
              { id: 'tulip-pirates', label: '🌷 Tulip Pirates' },
              { id: 'skypiea-god-army', label: "⚡ God's Army (Skypiea)" },
              { id: 'saruyama-alliance', label: '🐒 Saruyama Alliance' },
              { id: 'red-hair', label: 'Red Hair Pirates' },
              { id: 'blackbeard', label: 'Blackbeard Pirates' },
              { id: 'whitebeard', label: 'Whitebeard Pirates' },
              { id: 'beasts', label: 'Beasts Pirates' },
              { id: 'big-mom', label: 'Big Mom Pirates' },
              { id: 'roger', label: 'Roger Pirates' },
              { id: 'cross-guild', label: 'Cross Guild' },
              { id: 'heart-kid', label: 'Supernova Alliance' },
              { id: 'straw-hat-allies', label: 'Grand Fleet' },
              { id: 'rocks', label: 'Rocks Pirates' },
              { id: 'marines', label: 'Marine Headquarters' },
              { id: 'cipher-pol', label: 'Cipher Pol (CP0)' },
              { id: 'revolutionaries', label: 'Revolutionary Army' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setCrewFilter(f.id)}
                className={`px-3 py-1 rounded-lg font-semibold whitespace-nowrap transition ${
                  crewFilter === f.id
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    : 'bg-stone-900 text-stone-400 hover:text-stone-200 border border-stone-800'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {filteredCharacters.map((member) => (
              <div
                key={member.id}
                className="bg-[#f0e3cc] text-[#3d271d] rounded-2xl p-4 shadow-xl border-4 border-[#3d271d] flex flex-col justify-between relative group hover:scale-[1.02] transition-transform duration-300"
              >
                {/* Poster Content */}
                <div className="space-y-2.5 text-center">
                  <div className="border-b-2 border-[#3d271d] pb-1">
                    <h4 className="font-serif font-black text-2xl tracking-[0.2em] text-[#3d271d]">
                      WANTED
                    </h4>
                  </div>

                  {/* Character Photo Frame */}
                  <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#241711] border-2 border-[#3d271d] flex items-center justify-center relative">
                    <img
                      src={member.photoUrl}
                      alt={member.name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (!target.dataset.triedProxy && target.src.startsWith('http')) {
                          target.dataset.triedProxy = 'true';
                          target.src = `/api/image-proxy?url=${encodeURIComponent(member.photoUrl)}`;
                        }
                      }}
                    />
                  </div>

                  {/* "DEAD OR ALIVE" */}
                  <span className="text-[10px] font-serif font-black tracking-[0.18em] block text-[#3d271d]">
                    DEAD OR ALIVE
                  </span>

                  {/* Name */}
                  <div className="border-y-2 border-[#3d271d] py-1">
                    <h3 className="font-serif font-black text-sm tracking-wider uppercase text-[#3d271d] truncate">
                      {member.name}
                    </h3>
                  </div>

                  {/* Bounty Value */}
                  <div>
                    <span className="font-mono font-black text-base sm:text-lg tracking-tight block text-[#3d271d]">
                      {member.bounty} -
                    </span>
                    <span className="text-[8px] tracking-[0.25em] font-serif font-bold opacity-75 mt-0.5 block">
                      MARINE
                    </span>
                  </div>
                </div>

                {/* Edit in Generator, Bounty History & Animate Buttons */}
                <div className="mt-3 space-y-1.5">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleSelectCharacterToPoster(member)}
                      className="flex-1 py-1.5 rounded-lg bg-[#3d271d] hover:bg-[#261711] text-[#f0e3cc] font-serif font-bold text-[10px] uppercase tracking-wider transition truncate"
                    >
                      Customise →
                    </button>
                    {onAnimateImage && (
                      <button
                        type="button"
                        onClick={() =>
                          onAnimateImage(
                            member.photoUrl,
                            member.name,
                            `Official Wanted Poster for ${member.name} (${member.epithet}) comes to life: weathered parchment burning with glowing embers, character awakening with breathing motion and intense combat aura`
                          )
                        }
                        className="px-2 py-1.5 rounded-lg bg-red-900/80 hover:bg-red-800 text-amber-200 border border-red-700/50 transition flex items-center gap-1 text-[10px] font-mono font-bold"
                        title="Animate Poster into Video with Veo AI"
                      >
                        <Film className="w-3 h-3 text-amber-400" />
                        <span>Animate</span>
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProgressionPirateId(member.id);
                      setActiveTab('progression');
                    }}
                    className="w-full py-1.5 rounded-lg bg-[#533927] hover:bg-[#3d271d] text-[#f0e3cc] font-mono text-[9px] font-bold uppercase transition flex items-center justify-center gap-1 shadow-sm"
                    title="View D3.js historical bounty progression across arcs"
                  >
                    <TrendingUp className="w-3 h-3 text-amber-300" />
                    <span>Bounty Arc History (D3)</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Mode 2: D3.js Historical Bounty Progression Across Arcs */}
      {activeTab === 'progression' && (
        <BountyProgressionChart
          initialPirateId={selectedProgressionPirateId}
          onSelectPirate={(pId) => setSelectedProgressionPirateId(pId)}
        />
      )}

      {/* Mode 3: Custom Wanted Poster Generator */}
      {activeTab === 'generator' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Generator Controls */}
          <div className="lg:col-span-6 bg-stone-900/80 border border-stone-800 rounded-2xl p-6 shadow-xl space-y-5">
            <div>
              <h3 className="text-base font-bold text-stone-100 font-serif flex items-center gap-2">
                <Stamp className="w-4 h-4 text-amber-400" />
                <span>Custom Pirate Bounty Commission</span>
              </h3>
              <p className="text-xs text-stone-400 mt-1">
                Enter your details or select any pirate to generate an official Marines wanted parchment ready for download.
              </p>
            </div>

            <div className="space-y-4 text-xs">
              {/* Pirate Name */}
              <div>
                <label className="block text-stone-300 font-medium mb-1">
                  Pirate Name / Full Alias *
                </label>
                <input
                  type="text"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="e.g. CAPTAIN ALEX D. DRAKE"
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-stone-100 font-serif focus:outline-none focus:border-amber-500 font-bold"
                />
              </div>

              {/* Epithet */}
              <div>
                <label className="block text-stone-300 font-medium mb-1">
                  Epithet / Title
                </label>
                <input
                  type="text"
                  value={customEpithet}
                  onChange={(e) => setCustomEpithet(e.target.value)}
                  placeholder="e.g. THE THUNDER EMPEROR"
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2 text-stone-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              {/* Bounty Amount */}
              <div className="space-y-1.5">
                <label className="block text-stone-300 font-medium">
                  Bounty Amount (฿ Berries) *
                </label>
                <input
                  type="text"
                  value={customBounty}
                  onChange={(e) => setCustomBounty(e.target.value)}
                  placeholder="e.g. 1,500,000,000"
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-amber-400 font-mono font-bold focus:outline-none focus:border-amber-500"
                />

                {/* Quick Presets */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {sampleBounties.map((b) => (
                    <button
                      key={b.value}
                      type="button"
                      onClick={() => setCustomBounty(b.value)}
                      className="px-2 py-0.5 rounded bg-stone-950 hover:bg-amber-500/20 text-[10px] text-stone-400 hover:text-amber-300 border border-stone-800 transition"
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Condition */}
              <div>
                <label className="block text-stone-300 font-medium mb-1">
                  Capture Directive
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['DEAD OR ALIVE', 'ONLY ALIVE', 'DEAD ONLY'] as const).map((cond) => (
                    <button
                      key={cond}
                      type="button"
                      onClick={() => setCustomCondition(cond)}
                      className={`py-2 rounded-xl border text-[11px] font-serif font-bold transition ${
                        customCondition === cond
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
                          : 'bg-stone-950 text-stone-400 border-stone-800 hover:border-stone-700'
                      }`}
                    >
                      {cond}
                    </button>
                  ))}
                </div>
              </div>

              {/* Photo Selection / Upload */}
              <div className="space-y-2 pt-2 border-t border-stone-800">
                <div className="flex items-center justify-between">
                  <label className="block text-stone-300 font-medium text-xs">
                    Choose Canonical Character or Upload
                  </label>
                  <span className="text-[10px] text-amber-400">Official Anime Art</span>
                </div>

                {/* Quick Roster Selector */}
                <div className="flex gap-2 overflow-x-auto pb-1.5 scrollbar-thin">
                  {ALL_CHARACTERS.slice(0, 18).map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setCustomAvatar(c.photoUrl);
                        setCustomName(c.name.toUpperCase());
                        setCustomEpithet(c.epithet ? c.epithet.toUpperCase() : 'WANTED PIRATE');
                        setCustomBounty(c.bounty.replace(/[^0-9,]/g, ''));
                      }}
                      className="flex-shrink-0 group relative w-12 h-12 rounded-xl overflow-hidden border border-stone-800 hover:border-amber-400 focus:border-amber-400 focus:outline-none transition bg-stone-950"
                      title={c.name}
                    >
                      <img
                        src={c.photoUrl}
                        alt={c.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                        onError={(e) => {
                          const target = e.currentTarget;
                          if (!target.dataset.triedProxy && target.src.startsWith('http')) {
                            target.dataset.triedProxy = 'true';
                            target.src = `/api/image-proxy?url=${encodeURIComponent(c.photoUrl)}`;
                          }
                        }}
                      />
                    </button>
                  ))}
                </div>

                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  accept="image/*"
                  className="hidden"
                />
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-4 py-2 rounded-xl bg-stone-950 hover:bg-stone-800 text-stone-300 border border-stone-800 hover:border-amber-500/30 transition flex items-center gap-1.5 text-xs font-semibold"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Custom Photo</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Download & Animate Triggers */}
            <div className="pt-4 border-t border-stone-800 space-y-2">
              <button
                type="button"
                onClick={handleDownloadPoster}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-950/40 transition"
              >
                <Download className="w-4 h-4 stroke-[2.5]" />
                <span>Download High-Res Wanted Poster (PNG)</span>
              </button>

              {onAnimateImage && (
                <button
                  type="button"
                  onClick={() =>
                    onAnimateImage(
                      customAvatar,
                      customName,
                      `Weathered parchment wanted poster for ${customName} (${customEpithet}) burning around the torn edges with glowing amber embers, the bounty portrait coming alive with breathing motion, fierce gaze, and glowing anime combat aura`
                    )
                  }
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-red-600 via-orange-500 to-amber-500 hover:from-red-500 hover:to-amber-400 text-stone-950 font-black text-xs tracking-wider uppercase font-serif flex items-center justify-center gap-2 shadow-xl shadow-red-950/50 transition group"
                >
                  <Film className="w-4 h-4 text-stone-950 group-hover:scale-110 transition-transform" />
                  <span>Animate This Poster into Video with Veo AI</span>
                </button>
              )}
            </div>
          </div>

          {/* Live Preview Canvas */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center">
            <div className="w-full max-w-sm bg-[#f2e7d3] text-[#3c2518] rounded-2xl p-6 shadow-2xl border-8 border-[#3c2518] relative space-y-4">
              {/* Header WANTED */}
              <div className="border-b-4 border-[#3c2518] pb-2 text-center">
                <h3 className="font-serif font-black text-4xl tracking-[0.25em] text-[#3c2518]">
                  WANTED
                </h3>
              </div>

              {/* Photo Area */}
              <div className="aspect-[4/3] rounded-lg overflow-hidden border-4 border-[#3c2518] bg-stone-900 shadow-inner flex items-center justify-center">
                <img
                  src={customAvatar}
                  alt="Wanted Avatar"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (!target.dataset.triedProxy && target.src.startsWith('http')) {
                      target.dataset.triedProxy = 'true';
                      target.src = `/api/image-proxy?url=${encodeURIComponent(customAvatar)}`;
                    }
                  }}
                />
              </div>

              {/* Condition */}
              <div className="text-center">
                <span className="font-serif font-black text-lg tracking-[0.2em] text-[#3c2518] block">
                  {customCondition}
                </span>
              </div>

              {/* Pirate Name */}
              <div className="border-y-4 border-[#3c2518] py-2 text-center">
                <h2 className="font-serif font-black text-2xl tracking-wide uppercase text-[#3c2518] truncate">
                  {customName || 'NAME'}
                </h2>
              </div>

              {/* Berry Bounty */}
              <div className="text-center pt-1">
                <span className="font-mono font-black text-2xl tracking-tight block text-[#3c2518]">
                  ฿ {customBounty || '0'} -
                </span>
                <span className="text-xs font-serif font-bold tracking-[0.35em] block opacity-85 mt-1">
                  M A R I N E
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

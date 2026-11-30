import React from 'react';
import { Skull, Compass, Flame, ShieldAlert, Sparkles, ArrowRight, Film } from 'lucide-react';
import { ActiveTab } from './Navbar';

interface HeroSectionProps {
  onNavigate: (tab: ActiveTab) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  return (
    <section className="relative overflow-hidden pt-8 pb-12 border-b border-stone-800">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-gradient-to-b from-red-950/20 via-stone-950 to-stone-950 pointer-events-none" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10 space-y-8">
        {/* World Government Alert Ticker */}
        <div
          onClick={() => onNavigate('canonsync')}
          className="flex items-center gap-3 bg-red-950/40 border border-red-800/40 rounded-xl px-4 py-2 text-xs text-red-300 overflow-hidden shadow-inner cursor-pointer hover:bg-red-950/60 transition group"
          title="Click to view full Live Canon Dispatch"
        >
          <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-red-400 flex-shrink-0">
            <ShieldAlert className="w-4 h-4 animate-pulse" />
            <span>Marine Alert:</span>
          </div>
          <div className="overflow-hidden whitespace-nowrap flex-1">
            <p className="animate-marquee inline-block font-mono text-[11px] text-stone-300 group-hover:text-amber-300 transition">
              🔥 LATEST CANON SYNC ACTIVE • EMPEROR STRAW HAT LUFFY CLASSIFIED AS 'SUN GOD NIKA' • CROSS GUILD ISSUES BOUNTIES ON MARINE ADMIRALS • DR. VEGAPUNK BROADCAST: "THE WORLD IS SINKING" • GOROSEI DESCENT & ELBAF ODYSSEY • CLICK FOR LIVE DISPATCHES
            </p>
          </div>
          <span className="text-[10px] font-mono font-bold text-amber-400 flex-shrink-0 flex items-center gap-1">
            <span>Read News</span>
            <span>→</span>
          </span>
        </div>

        {/* Hero Narrative Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
              <Compass className="w-3.5 h-3.5" />
              <span>The Grand Line Chronicles</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight text-stone-100 leading-[1.1]">
              Inherited Will, Dreams, & The Pursuit of <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-red-500">Freedom</span>.
            </h1>

            <p className="text-stone-300 text-sm sm:text-base leading-relaxed max-w-2xl font-serif italic">
              "My wealth and treasure? If you want it, you can have it! Search for it! I left everything this world has to offer in that one place!"
              <span className="block mt-1 text-xs text-stone-400 not-italic font-sans">
                — Gol D. Roger, King of the Pirates (Execution Scaffold, Loguetown)
              </span>
            </p>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('crew')}
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-stone-950 bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 hover:from-amber-300 hover:to-orange-400 transition shadow-lg shadow-amber-900/30 flex items-center gap-2"
              >
                <Skull className="w-4 h-4 fill-stone-950" />
                <span>Explore All Pirate Fleets</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('canonsync')}
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-amber-200 bg-gradient-to-r from-red-950 via-stone-900 to-amber-950 hover:from-red-900 hover:to-stone-800 transition shadow-lg shadow-amber-950/40 flex items-center gap-2 border border-amber-500/60 ring-1 ring-amber-500/40"
              >
                <span>📰</span>
                <span>News Coo Live Canon Sync</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('chatbox')}
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-emerald-100 bg-gradient-to-r from-emerald-800 via-teal-800 to-stone-900 hover:from-emerald-700 hover:to-teal-700 transition shadow-lg shadow-emerald-950/50 flex items-center gap-2 border border-emerald-500/50"
              >
                <span>💬</span>
                <span>Public & Private Chat</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('marinemap')}
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-blue-100 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 hover:from-blue-600 hover:to-indigo-600 transition shadow-lg shadow-blue-950/60 flex items-center gap-2 border border-blue-400/40 ring-1 ring-blue-400/30"
              >
                <span>⚓</span>
                <span>Marine Tactical Map</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('game')}
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-stone-950 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:to-yellow-300 transition shadow-lg shadow-amber-950/60 flex items-center gap-2 border border-amber-300/80 ring-2 ring-amber-400/50"
              >
                <span>🪂</span>
                <span>Play Grand Line Royale (Fortnite BR)</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('crewbuilder')}
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-amber-950 bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-500 hover:from-amber-200 hover:to-yellow-400 transition shadow-lg shadow-amber-950/40 flex items-center gap-2 border border-amber-300/60 ring-1 ring-amber-400/40"
              >
                <span>⛵</span>
                <span>Build Crew & Ship</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('videoanimator')}
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-stone-950 bg-gradient-to-r from-red-500 via-orange-500 to-amber-400 hover:from-red-400 hover:to-amber-300 transition shadow-lg shadow-red-950/50 flex items-center gap-2 ring-1 ring-amber-400/50"
              >
                <Film className="w-4 h-4" />
                <span>Animate to Video (Veo)</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('bounties')}
                className="px-5 py-2.5 rounded-xl text-xs font-semibold text-stone-200 bg-stone-900 hover:bg-stone-800 border border-stone-700 hover:border-amber-500/40 transition flex items-center gap-2"
              >
                <span>Wanted Posters</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('bustercall')}
                className="px-4 py-2.5 rounded-xl text-xs font-bold text-red-200 bg-red-950/80 hover:bg-red-900/80 border border-red-700/60 shadow-lg shadow-red-950/60 transition flex items-center gap-1.5"
              >
                <span>🚨</span>
                <span>Buster Call Simulator</span>
              </button>
            </div>
          </div>

          {/* Quick Grand Line World Stats Card */}
          <div className="lg:col-span-4 bg-stone-900/80 border border-stone-800 rounded-2xl p-6 shadow-2xl relative space-y-4">
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-orange-400" />
                <span>Great Pirate Era Log</span>
              </span>
              <span className="text-[10px] font-mono text-stone-400">
                Final Saga Active
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-left">
              <div className="p-3 rounded-xl bg-stone-950/70 border border-stone-800/80">
                <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider block">
                  Straw Hat Bounty
                </span>
                <span className="text-lg font-mono font-black text-amber-400">
                  ฿3,000,000,000
                </span>
                <span className="text-[10px] text-stone-400 block mt-0.5">
                  Emperor of the Sea
                </span>
              </div>

              <div className="p-3 rounded-xl bg-stone-950/70 border border-stone-800/80">
                <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider block">
                  Episodes Airing
                </span>
                <span className="text-lg font-mono font-black text-stone-100">
                  1,120+
                </span>
                <span className="text-[10px] text-stone-400 block mt-0.5">
                  Toei Animation
                </span>
              </div>

              <div className="p-3 rounded-xl bg-stone-950/70 border border-stone-800/80">
                <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider block">
                  Crew Strength
                </span>
                <span className="text-lg font-mono font-black text-stone-100">
                  10 Pirates
                </span>
                <span className="text-[10px] text-stone-400 block mt-0.5">
                  + 5,600 Grand Fleet
                </span>
              </div>

              <div className="p-3 rounded-xl bg-stone-950/70 border border-stone-800/80">
                <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider block">
                  Road Poneglyphs
                </span>
                <span className="text-lg font-mono font-black text-red-400">
                  3 of 4 Found
                </span>
                <span className="text-[10px] text-stone-400 block mt-0.5">
                  Path to Laugh Tale
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

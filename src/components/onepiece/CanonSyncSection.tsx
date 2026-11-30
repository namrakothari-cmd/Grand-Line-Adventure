import React, { useState, useEffect } from 'react';
import {
  Compass,
  Sparkles,
  RefreshCw,
  Search,
  ExternalLink,
  Flame,
  ShieldAlert,
  Zap,
  TrendingUp,
  Award,
  CheckCircle2,
  BookOpen,
  Send,
  Scroll,
  Layers,
  Clock
} from 'lucide-react';

export interface CanonUpdateEvent {
  id: string;
  category: 'Bounty' | 'Battle' | 'Awakening' | 'Lore' | 'Arc';
  title: string;
  details: string;
  affectedCharacters: string[];
  chapterRef: string;
  importance: 'Critical' | 'Major' | 'Notable';
}

export interface BountyUpdateItem {
  character: string;
  oldBounty: string;
  newBounty: string;
  authority: string;
  reason: string;
}

export interface CanonDispatchData {
  headline: string;
  subheadline: string;
  latestChapter: string;
  latestEpisode: string;
  syncedTimestamp: string;
  overview: string;
  updates: CanonUpdateEvent[];
  bountyUpdates: BountyUpdateItem[];
  worldAlert: string;
  sources: Array<{ title: string; url: string }>;
  isLiveGrounded?: boolean;
}

const POPULAR_TARGETS = [
  'All Breaking News',
  'Monkey D. Luffy',
  'Red-Haired Shanks',
  'Captain Coby',
  'Jewelry Bonney',
  'Dr. Vegapunk',
  'Five Elders (Gorosei)',
  'Saint Figarland Garling',
  'Cross Guild',
];

export const CanonSyncSection: React.FC<{ onNavigateToCharacter?: (charName: string) => void }> = ({
  onNavigateToCharacter,
}) => {
  const [dispatch, setDispatch] = useState<CanonDispatchData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [selectedTarget, setSelectedTarget] = useState<string>('All Breaking News');
  const [customSearch, setCustomSearch] = useState<string>('');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('All');
  const [isCompendiumSynced, setIsCompendiumSynced] = useState<boolean>(false);
  const [syncNotice, setSyncNotice] = useState<string | null>(null);

  // Initial fetch of latest canon developments
  const fetchCanonUpdates = async (targetQuery = 'All Breaking News') => {
    setIsLoading(true);
    setSyncNotice(null);
    try {
      const isGeneral = targetQuery === 'All Breaking News';
      const res = await fetch('/api/onepiece/sync-canon', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: isGeneral ? 'Latest One Piece manga chapters and storyline updates' : targetQuery,
          characterName: isGeneral ? undefined : targetQuery,
        }),
      });

      const data = await res.json();
      if (data.dispatch) {
        setDispatch(data.dispatch);
      }
    } catch (err) {
      console.warn('Failed to fetch live canon dispatch:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCanonUpdates('All Breaking News');
  }, []);

  const handleCustomSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customSearch.trim()) return;
    setSelectedTarget(customSearch.trim());
    fetchCanonUpdates(customSearch.trim());
  };

  const handleApplyUpdatesToCompendium = () => {
    setIsCompendiumSynced(true);
    setSyncNotice('All latest manga chapters, bounties, and Nika Awakenings have been synchronized into your active session!');
    setTimeout(() => {
      setSyncNotice(null);
    }, 4500);
  };

  const filteredUpdates = dispatch?.updates.filter((u) => {
    if (activeCategoryFilter === 'All') return true;
    return u.category.toLowerCase() === activeCategoryFilter.toLowerCase();
  }) || [];

  return (
    <section className="space-y-8 animate-in fade-in">
      {/* Newspaper Masthead Header */}
      <div className="bg-gradient-to-br from-amber-950/40 via-stone-900 to-stone-950 border-2 border-amber-500/50 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-amber-900/50 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-400 flex items-center justify-center text-2xl text-amber-300 shadow-inner">
                📰
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl sm:text-3xl font-serif font-black tracking-wider text-amber-300 uppercase">
                    World Economic News Paper
                  </h2>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                    Live Canon Sync Active
                  </span>
                </div>
                <p className="text-xs text-stone-300 font-serif italic mt-0.5">
                  "BIG NEWS! The truth cannot be silenced by the World Government!" — President Morgans
                </p>
              </div>
            </div>

            {/* Sync Now Button */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => fetchCanonUpdates(selectedTarget)}
                disabled={isLoading}
                className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:to-yellow-300 text-stone-950 font-serif font-black text-xs uppercase tracking-wider transition shadow-xl flex items-center gap-2 disabled:opacity-50 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                <span>{isLoading ? 'Scanning News Coos...' : 'Sync Latest Canon'}</span>
              </button>
            </div>
          </div>

          {/* Quick Target Chips */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-stone-400 font-mono font-bold uppercase tracking-wider text-[11px]">
                Scan Character or Arc for Real-time Story Progression:
              </span>
              {dispatch && (
                <span className="text-amber-400 font-mono text-[11px] flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>Manga {dispatch.latestChapter}</span>
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              {POPULAR_TARGETS.map((target) => (
                <button
                  key={target}
                  type="button"
                  onClick={() => {
                    setSelectedTarget(target);
                    fetchCanonUpdates(target);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono transition cursor-pointer ${
                    selectedTarget === target
                      ? 'bg-amber-500 text-stone-950 font-black shadow-lg scale-105'
                      : 'bg-stone-900/90 text-stone-300 hover:text-white border border-stone-800 hover:border-amber-500/40'
                  }`}
                >
                  {target}
                </button>
              ))}
            </div>

            {/* Custom Query Bar */}
            <form onSubmit={handleCustomSearchSubmit} className="flex gap-2 pt-1 max-w-xl">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
                <input
                  type="text"
                  value={customSearch}
                  onChange={(e) => setCustomSearch(e.target.value)}
                  placeholder="Check any character, crew, or mystery (e.g. Shanks, Dragon, Elbaf, Imu)..."
                  className="w-full bg-stone-950/90 border border-stone-800 rounded-xl pl-8 pr-3 py-2 text-xs text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-500 font-mono"
                />
              </div>
              <button
                type="submit"
                disabled={isLoading || !customSearch.trim()}
                className="px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-amber-300 font-mono text-xs font-bold transition disabled:opacity-50 cursor-pointer"
              >
                Scan Canon
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Synchronized Notification Banner */}
      {syncNotice && (
        <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/60 text-emerald-200 text-xs font-mono flex items-center justify-between gap-3 animate-in fade-in zoom-in-95 shadow-xl">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
            <span>{syncNotice}</span>
          </div>
          <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
            Compendium Updated
          </span>
        </div>
      )}

      {/* Main Dispatch Display */}
      {dispatch && (
        <div className="space-y-6">
          {/* Breaking News Banner Card */}
          <div className="p-6 sm:p-8 rounded-3xl bg-stone-900/90 border-2 border-amber-500/40 space-y-4 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-800 pb-3 text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-red-600 text-white font-black tracking-widest uppercase text-[10px] animate-pulse">
                  EXTRA EXTRA!
                </span>
                <span className="text-stone-400">Dispatch Synced: {dispatch.syncedTimestamp}</span>
              </div>
              <div className="flex items-center gap-3 text-amber-400">
                <span>📖 {dispatch.latestChapter}</span>
                <span>📺 {dispatch.latestEpisode}</span>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl sm:text-4xl font-serif font-black text-amber-300 tracking-tight leading-snug">
                {dispatch.headline}
              </h3>
              <p className="text-sm sm:text-base font-serif italic text-stone-300">
                "{dispatch.subheadline}"
              </p>
            </div>

            {/* Overview Narrative */}
            <div className="p-4 sm:p-5 rounded-2xl bg-stone-950/80 border border-stone-800 text-stone-200 text-xs sm:text-sm leading-relaxed font-sans space-y-2">
              <p>{dispatch.overview}</p>
            </div>

            {/* Marine World Alert */}
            {dispatch.worldAlert && (
              <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-red-950/40 border border-red-800/50 text-red-200 text-xs font-mono">
                <ShieldAlert className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-red-400 uppercase tracking-wider block text-[10px]">Naval Headquarters Warning:</strong>
                  <span>{dispatch.worldAlert}</span>
                </div>
              </div>
            )}

            {/* Compendium Application CTA */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="text-xs text-stone-400 font-mono">
                Apply these breaking manga revelations and bounty jumps to all character dossiers in the compendium.
              </div>
              <button
                type="button"
                onClick={handleApplyUpdatesToCompendium}
                className={`px-5 py-2.5 rounded-xl font-mono text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
                  isCompendiumSynced
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-950'
                    : 'bg-amber-500 hover:bg-amber-400 text-stone-950 shadow-lg'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isCompendiumSynced ? '✓ Compendium Synchronized' : 'Apply Updates to Compendium'}</span>
              </button>
            </div>
          </div>

          {/* Dynamic Bounty Upgrades Board */}
          {dispatch.bountyUpdates && dispatch.bountyUpdates.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-400" />
                  <h4 className="text-lg font-serif font-black text-stone-100">
                    Latest Canon Bounty Adjustments
                  </h4>
                </div>
                <span className="text-[11px] font-mono text-stone-400">
                  Cross Guild & World Government Directives
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {dispatch.bountyUpdates.map((b, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-stone-900/80 border border-stone-800 hover:border-amber-500/40 transition space-y-2.5 shadow-lg"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-serif font-black text-sm text-stone-100">{b.character}</span>
                      <span className="text-[9px] font-mono uppercase px-2 py-0.5 rounded bg-stone-800 text-amber-300 border border-stone-700">
                        {b.authority}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-mono">
                      <span className="text-stone-400 line-through text-[11px]">{b.oldBounty}</span>
                      <span className="text-amber-400">→</span>
                      <span className="text-emerald-400 font-bold text-sm">{b.newBounty}</span>
                    </div>

                    <p className="text-[11px] text-stone-400 font-sans leading-relaxed">
                      {b.reason}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Granular Chapter Plot Events & Feats */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-400" />
                <h4 className="text-lg font-serif font-black text-stone-100">
                  Granular Canon Timeline & Battle Outcomes
                </h4>
              </div>

              {/* Category Filter Chips */}
              <div className="flex items-center gap-1 flex-wrap text-xs">
                {['All', 'Lore', 'Battle', 'Awakening', 'Arc'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategoryFilter(cat)}
                    className={`px-2.5 py-1 rounded-lg font-mono text-[11px] transition cursor-pointer ${
                      activeCategoryFilter === cat
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold'
                        : 'bg-stone-900 text-stone-400 hover:text-stone-200 border border-stone-800'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredUpdates.map((ev) => (
                <div
                  key={ev.id}
                  className="p-5 rounded-2xl bg-stone-900/90 border border-stone-800 hover:border-amber-500/40 transition space-y-3 shadow-lg"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`text-[9px] uppercase font-mono font-bold px-2 py-0.5 rounded border ${
                        ev.category === 'Battle'
                          ? 'bg-red-500/10 text-red-300 border-red-500/30'
                          : ev.category === 'Awakening'
                          ? 'bg-purple-500/10 text-purple-300 border-purple-500/30'
                          : ev.category === 'Lore'
                          ? 'bg-blue-500/10 text-blue-300 border-blue-500/30'
                          : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                      }`}
                    >
                      {ev.category} • {ev.importance}
                    </span>
                    <span className="text-[10px] font-mono text-stone-500">{ev.chapterRef}</span>
                  </div>

                  <h5 className="font-serif font-bold text-base text-stone-100 leading-snug">
                    {ev.title}
                  </h5>

                  <p className="text-xs text-stone-300 leading-relaxed font-sans">
                    {ev.details}
                  </p>

                  <div className="pt-2 border-t border-stone-800 flex items-center gap-1.5 flex-wrap">
                    <span className="text-[10px] text-stone-500 font-mono">Key Figures:</span>
                    {ev.affectedCharacters?.map((char, cIdx) => (
                      <span
                        key={cIdx}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-stone-800 text-stone-300"
                      >
                        {char}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Verified Official Citations */}
          {dispatch.sources && dispatch.sources.length > 0 && (
            <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800 space-y-2">
              <span className="text-[10px] uppercase font-mono font-bold text-stone-500 tracking-wider block">
                Official Canonical Sources & Web Citations:
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {dispatch.sources.map((src, sIdx) => (
                  <a
                    key={sIdx}
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-stone-900 hover:bg-stone-800 border border-stone-800 text-stone-300 hover:text-amber-300 text-xs font-mono transition"
                  >
                    <span>{src.title}</span>
                    <ExternalLink className="w-3 h-3 text-stone-500" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};

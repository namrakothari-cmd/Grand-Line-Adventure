import React, { useState } from 'react';
import {
  Award,
  Shield,
  Search,
  ExternalLink,
  BookOpen,
  Sparkles,
  Info,
  Compass,
  AlertTriangle,
  ChevronRight,
  Anchor,
  Radio,
  Loader2,
  CheckCircle2,
} from 'lucide-react';
import { PirateCharacter } from '../../data/onePieceData';
import { getMarineTrivia, MarineHistoricalTrivia } from '../../data/marineTriviaData';

interface MarineRankTriviaPopoverProps {
  character: PirateCharacter;
  isOpen: boolean;
  onClose?: () => void;
  anchorPosition?: 'top' | 'bottom' | 'center';
}

export const MarineRankTriviaPopover: React.FC<MarineRankTriviaPopoverProps> = ({
  character,
  isOpen,
  onClose,
  anchorPosition = 'bottom',
}) => {
  const [activeTab, setActiveTab] = useState<'trivia' | 'achievements' | 'live-search'>('trivia');
  const [isSearchingLive, setIsSearchingLive] = useState(false);
  const [liveIntel, setLiveIntel] = useState<{
    intelReport: string;
    sources: { title: string; url: string }[];
    queries: string[];
  } | null>(null);
  const [liveSearchError, setLiveSearchError] = useState<string | null>(null);

  if (!isOpen) return null;

  const rankDisplay = character.specificRank || character.role;
  const trivia = getMarineTrivia(character.id, rankDisplay, character.name);

  // Handle live search grounding via Gemini
  const handleTriggerLiveGrounding = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveTab('live-search');
    if (liveIntel) return; // already loaded

    setIsSearchingLive(true);
    setLiveSearchError(null);

    try {
      const res = await fetch('/api/marine-grounding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          characterName: character.name,
          characterRank: rankDisplay,
          characterId: character.id,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to fetch live web grounded intel');
      }

      setLiveIntel({
        intelReport: data.intelReport || '',
        sources: data.sources || [],
        queries: data.queries || [],
      });
    } catch (err: any) {
      setLiveSearchError(err?.message || 'Live grounding unavailable. Displaying verified canonical dossier.');
    } finally {
      setIsSearchingLive(false);
    }
  };

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className={`absolute left-1/2 -translate-x-1/2 z-50 w-[330px] sm:w-[380px] md:w-[420px] max-w-[92vw] pointer-events-auto transition-all duration-200 animate-in fade-in zoom-in-95 ${
        anchorPosition === 'top' ? 'bottom-full mb-3' : 'top-full mt-3'
      }`}
    >
      <div className="rounded-2xl p-4 bg-stone-950/95 backdrop-blur-xl border border-blue-500/50 shadow-2xl shadow-black/90 text-stone-200 ring-1 ring-white/10 text-left">
        {/* Top Header */}
        <div className="flex items-start justify-between gap-2 border-b border-blue-900/50 pb-2.5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-blue-950/80 border border-blue-500/50 flex items-center justify-center text-blue-300 font-bold text-sm shadow-inner flex-shrink-0">
              ⚓
            </div>
            <div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/40">
                  {trivia?.officialRankKanji || rankDisplay}
                </span>
                {trivia?.busterCallAuthority && (
                  <span className="text-[9px] font-mono font-extrabold px-1.5 py-0.5 rounded bg-red-950 text-red-300 border border-red-600/60 animate-pulse">
                    🚨 Buster Call Clearance
                  </span>
                )}
              </div>
              <h4 className="text-xs font-serif font-black text-white mt-1 flex items-center gap-1.5">
                <span>{character.name}</span>
                <span className="text-[10px] text-stone-400 font-mono font-normal">
                  ({character.japaneseName})
                </span>
              </h4>
            </div>
          </div>
        </div>

        {/* Quick Nav Tabs */}
        <div className="flex items-center gap-1 mt-2.5 border-b border-stone-800 pb-2">
          <button
            type="button"
            onClick={() => setActiveTab('trivia')}
            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold font-mono transition flex items-center gap-1 ${
              activeTab === 'trivia'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-stone-400 hover:text-stone-200 hover:bg-stone-900'
            }`}
          >
            <BookOpen className="w-3 h-3" />
            <span>Rank Lore</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('achievements')}
            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold font-mono transition flex items-center gap-1 ${
              activeTab === 'achievements'
                ? 'bg-amber-600 text-white shadow-sm'
                : 'text-stone-400 hover:text-stone-200 hover:bg-stone-900'
            }`}
          >
            <Award className="w-3 h-3" />
            <span>Achievements ({trivia?.keyNavalAchievements.length || 0})</span>
          </button>

          <button
            type="button"
            onClick={handleTriggerLiveGrounding}
            className={`ml-auto px-2.5 py-1 rounded-lg text-[10px] font-bold font-mono transition flex items-center gap-1 border ${
              activeTab === 'live-search'
                ? 'bg-emerald-600 text-white border-emerald-400 shadow-sm'
                : 'bg-emerald-950/40 text-emerald-300 border-emerald-800/60 hover:bg-emerald-900/50'
            }`}
          >
            {isSearchingLive ? (
              <Loader2 className="w-3 h-3 animate-spin" />
            ) : (
              <Radio className="w-3 h-3 text-emerald-400" />
            )}
            <span>Live Grounding</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="mt-2.5 max-h-[260px] overflow-y-auto pr-1 space-y-2.5 text-xs text-stone-300 scrollbar-thin scrollbar-thumb-stone-700">
          {activeTab === 'trivia' && (
            <div className="space-y-2.5 animate-in fade-in">
              {/* Authority Jurisdiction Scope */}
              <div className="p-2 rounded-xl bg-blue-950/30 border border-blue-900/40 space-y-1">
                <span className="text-[10px] uppercase font-mono font-bold text-blue-400 block flex items-center gap-1">
                  <Shield className="w-3 h-3" />
                  <span>Authority Jurisdiction & Command Scope</span>
                </span>
                <p className="text-[11px] text-stone-200 leading-snug">
                  {trivia?.authorityScope ||
                    'Commanding military officer adhering to the World Government code of justice and naval operations.'}
                </p>
                {trivia?.commandJurisdiction && (
                  <div className="text-[10px] text-stone-400 pt-0.5">
                    <strong className="text-stone-300">Operational Base:</strong> {trivia.commandJurisdiction}
                  </div>
                )}
              </div>

              {/* Historical Rank Facts */}
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase font-mono font-bold text-amber-400 block flex items-center gap-1">
                  <Info className="w-3 h-3" />
                  <span>Historical Rank Trivia & Naval Canon</span>
                </span>
                <ul className="space-y-1.5">
                  {(trivia?.historicalRankTrivia || [
                    `${character.name} holds distinguished military command within the Marine hierarchy under the jurisdiction of the World Government.`,
                    'Commissioned naval officers bear the word "Justice" (正義) proudly emblazoned upon their official coats.',
                  ]).map((fact, idx) => (
                    <li key={idx} className="flex items-start gap-1.5 text-[11px] leading-relaxed">
                      <ChevronRight className="w-3.5 h-3.5 text-blue-400 flex-shrink-0 mt-0.5" />
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* SBS Canon Trivia */}
              {trivia?.sbsTrivia && (
                <div className="p-2 rounded-xl bg-stone-900/80 border border-stone-800 space-y-0.5">
                  <span className="text-[9px] uppercase font-mono font-bold text-purple-400 block">
                    Author Eiichiro Oda (SBS & Vivre Card Insight)
                  </span>
                  <p className="text-[11px] text-stone-300 italic leading-snug">
                    "{trivia.sbsTrivia}"
                  </p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'achievements' && (
            <div className="space-y-2 animate-in fade-in">
              {trivia?.keyNavalAchievements && trivia.keyNavalAchievements.length > 0 ? (
                trivia.keyNavalAchievements.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-xl bg-stone-900/70 border border-amber-900/40 hover:border-amber-600/50 transition space-y-1"
                  >
                    <div className="flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                      <h5 className="font-serif font-bold text-xs text-amber-200">
                        {item.event}
                      </h5>
                    </div>
                    <p className="text-[11px] text-stone-300 leading-snug">
                      {item.details}
                    </p>
                    <div className="pt-1 text-[10px] text-stone-400 border-t border-stone-800">
                      <strong className="text-amber-400/90 font-mono">Significance:</strong>{' '}
                      {item.historicalSignificance}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-4 text-xs text-stone-400">
                  Detailed military battle record cataloged under World Government classified files.
                </div>
              )}
            </div>
          )}

          {activeTab === 'live-search' && (
            <div className="space-y-2.5 animate-in fade-in">
              {isSearchingLive ? (
                <div className="py-8 text-center space-y-2">
                  <Loader2 className="w-6 h-6 animate-spin text-emerald-400 mx-auto" />
                  <p className="text-xs text-stone-300 font-mono">
                    Grounding latest naval intelligence via Google Search...
                  </p>
                  <p className="text-[10px] text-stone-500">
                    Querying canonical One Piece records, databooks & manga arcs...
                  </p>
                </div>
              ) : liveSearchError ? (
                <div className="p-2.5 rounded-xl bg-red-950/40 border border-red-800/50 text-[11px] space-y-1">
                  <div className="flex items-center gap-1 text-red-300 font-bold">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Search Grounding Notice</span>
                  </div>
                  <p className="text-stone-300">{liveSearchError}</p>
                </div>
              ) : liveIntel ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-mono font-bold">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Real-Time Google Search Grounded Intel</span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-stone-900 border border-emerald-900/40 text-[11px] text-stone-200 leading-relaxed whitespace-pre-line">
                    {liveIntel.intelReport}
                  </div>

                  {liveIntel.sources && liveIntel.sources.length > 0 && (
                    <div className="space-y-1 pt-1">
                      <span className="text-[9px] uppercase font-mono font-bold text-stone-400 block">
                        Web Citations & Sources:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {liveIntel.sources.map((src, i) => (
                          <a
                            key={i}
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded bg-stone-800 hover:bg-stone-700 text-blue-300 border border-stone-700 hover:border-blue-400 transition"
                          >
                            <ExternalLink className="w-2.5 h-2.5" />
                            <span className="truncate max-w-[150px]">{src.title}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-4 space-y-2">
                  <p className="text-xs text-stone-300">
                    Retrieve real-time web-grounded research regarding {character.name}'s military history and Oda's SBS revelations.
                  </p>
                  <button
                    type="button"
                    onClick={handleTriggerLiveGrounding}
                    className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold transition flex items-center gap-1.5 mx-auto"
                  >
                    <Search className="w-3.5 h-3.5" />
                    <span>Run Web Search Grounding</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Grounding Citations */}
        {trivia?.webSources && trivia.webSources.length > 0 && activeTab !== 'live-search' && (
          <div className="mt-2.5 pt-2 border-t border-stone-800/80 flex items-center justify-between text-[10px] text-stone-400">
            <span className="font-mono text-blue-400 flex items-center gap-1">
              <Compass className="w-3 h-3" />
              <span>Grounded via Web & Canon SBS</span>
            </span>
            <div className="flex items-center gap-2">
              {trivia.webSources.slice(0, 2).map((src, idx) => (
                <a
                  key={idx}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-300 transition flex items-center gap-0.5 truncate max-w-[110px]"
                >
                  <ExternalLink className="w-2.5 h-2.5 flex-shrink-0" />
                  <span className="truncate">{src.title}</span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

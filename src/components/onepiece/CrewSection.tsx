import React, { useState, useRef } from 'react';
import { Skull, Sparkles, Sword, Heart, Compass, Shield, Flame, X, Quote, Search, Filter, Anchor, Eye, Award, CheckCircle2, Film, Radio, Info } from 'lucide-react';
import { ALL_CHARACTERS, PIRATE_CREWS, PirateCharacter } from '../../data/onePieceData';
import { MarineRankTriviaPopover } from './MarineRankTriviaPopover';
import { getMarineTrivia } from '../../data/marineTriviaData';

export type FactionFilter = 'all' | 'marines-orgs' | 'navy' | 'cipher-pol' | 'pirates' | 'revolution' | 'world-government' | 'allies' | 'science';

export type MarineRankTier =
  | 'all'
  | 'fleet-admiral'
  | 'admiral'
  | 'vice-admiral'
  | 'rear-admiral'
  | 'commodore'
  | 'captain'
  | 'commander-officers'
  | 'sword-unit';

export type RankTierFilter = MarineRankTier | 'cipher-pol-agents';

export interface MarineRankInfo {
  id: MarineRankTier;
  label: string;
  kanji: string;
  badge: string;
  badgeColor: string;
  authority: string;
  description: string;
}

export const MARINE_RANK_TIERS: MarineRankInfo[] = [
  {
    id: 'all',
    label: 'All Marine Ranks',
    kanji: '海軍全将校',
    badge: '⚓',
    badgeColor: 'border-blue-500/50 bg-blue-950/40 text-blue-200',
    authority: 'All Naval Personnel',
    description: 'Complete roster of Marine Headquarters command staff, admiralty, flag officers, and special operations units across the Grand Line.',
  },
  {
    id: 'fleet-admiral',
    label: 'Fleet Admiral',
    kanji: '元帥',
    badge: '⭐⭐⭐⭐',
    badgeColor: 'border-red-500/60 bg-red-950/60 text-red-200',
    authority: 'Supreme Naval Authority',
    description: 'Supreme operational commander of all Marine forces worldwide. Directly advises the Gorosei (Five Elders) and commands the global deployment of the Navy.',
  },
  {
    id: 'admiral',
    label: 'Admiral',
    kanji: '大将',
    badge: '⭐⭐⭐',
    badgeColor: 'border-amber-500/60 bg-amber-950/60 text-amber-200',
    authority: 'Crown Military Power (最高戦力)',
    description: 'The three greatest military assets of the World Government. Possess sovereign combat authority, the power to initiate Buster Calls, and absolute deterrence against Emperors of the Sea.',
  },
  {
    id: 'vice-admiral',
    label: 'Vice Admiral',
    kanji: '中将',
    badge: '⭐⭐',
    badgeColor: 'border-blue-500/60 bg-blue-950/60 text-blue-200',
    authority: 'Fleet & Base Command',
    description: 'Flag commanders of major New World naval bases (G-1, G-5), battlefleet flagships, and the primary commanders leading the five battleships of a Buster Call.',
  },
  {
    id: 'rear-admiral',
    label: 'Rear Admiral',
    kanji: '少将',
    badge: '⭐',
    badgeColor: 'border-sky-500/60 bg-sky-950/60 text-sky-200',
    authority: 'Division & Squadron Command',
    description: 'Junior flag officers leading naval squadrons, frontline Marine HQ operational taskforces, and specialized detachments.',
  },
  {
    id: 'commodore',
    label: 'Commodore',
    kanji: '准将',
    badge: '🎖️',
    badgeColor: 'border-teal-500/60 bg-teal-950/60 text-teal-200',
    authority: 'Flotilla & Bureau Head',
    description: 'Distinguished flag rank commanding frontline naval flotillas, base garrisons, and critical headquarters bureaus such as the Global Bounty Intelligence division.',
  },
  {
    id: 'captain',
    label: 'Captain',
    kanji: '大佐',
    badge: '⚔️',
    badgeColor: 'border-cyan-500/60 bg-cyan-950/60 text-cyan-200',
    authority: 'Warship & Base Command',
    description: 'Senior line officers in direct command of individual naval warships and regional branch bases, spearheading direct maritime combat operations.',
  },
  {
    id: 'commander-officers',
    label: 'Commanders & Staff',
    kanji: '佐官・将校',
    badge: '🛡️',
    badgeColor: 'border-indigo-500/60 bg-indigo-950/60 text-indigo-200',
    authority: 'Tactical Unit Command',
    description: 'Commanders, Lieutenant Commanders, and Headquarters combat specialists executing tactical boarding operations and artillery leadership.',
  },
  {
    id: 'sword-unit',
    label: 'SWORD Special Force',
    kanji: '機密特殊部隊',
    badge: '🗡️',
    badgeColor: 'border-emerald-500/60 bg-emerald-950/60 text-emerald-200',
    authority: 'Autonomous Covert Operations',
    description: 'Marine Secret Special Force commandos who have submitted formal resignations, granting them freedom to engage Yonko territories without World Government approval.',
  },
];

export function matchesMarineRank(char: PirateCharacter, tier: RankTierFilter): boolean {
  if (tier === 'all') return true;

  if (tier === 'cipher-pol-agents') {
    return char.crewId === 'cipher-pol' || (char.specificRank || '').toLowerCase().includes('agent');
  }

  // Ensure character belongs to Marines or SWORD
  const isMarineOrg =
    char.organizationCategory === 'marines' ||
    char.crewId === 'marines' ||
    char.crewId === 'marine-sword' ||
    char.crewName.toLowerCase().includes('marine');

  if (!isMarineOrg) return false;

  const rank = (char.specificRank || '').toLowerCase();
  const role = (char.role || '').toLowerCase();
  const rawText = `${char.specificRank || ''} ${char.role || ''} ${char.name}`;

  switch (tier) {
    case 'fleet-admiral':
      return (
        rank.includes('fleet admiral') ||
        (role.includes('fleet admiral') && !role.includes('former')) ||
        rawText.includes('元帥')
      );
    case 'admiral':
      return (
        (rank.includes('admiral') || role.includes('admiral') || rawText.includes('大将')) &&
        !rank.includes('vice') &&
        !role.includes('vice') &&
        !rank.includes('rear') &&
        !role.includes('rear') &&
        !rank.includes('fleet') &&
        !role.includes('fleet')
      );
    case 'vice-admiral':
      return (
        rank.includes('vice admiral') ||
        (role.includes('vice admiral') && !role.includes('right-hand') && !role.includes('officer to')) ||
        rawText.includes('中将')
      );
    case 'rear-admiral':
      return rank.includes('rear admiral') || role.includes('rear admiral') || rawText.includes('少将');
    case 'commodore':
      return rank.includes('commodore') || role.includes('commodore') || rawText.includes('准将');
    case 'captain':
      return (
        rank.includes('captain') ||
        (role.includes('captain') && !role.includes('buster call') && !role.includes('sword commander'))
      );
    case 'commander-officers':
      return (
        rank.includes('lieutenant') ||
        role.includes('lieutenant') ||
        rank.includes('senior combat officer') ||
        rank.includes('sword commander') ||
        (rank.includes('commander') &&
          !rank.includes('supreme') &&
          !rank.includes('in-chief') &&
          !rank.includes('base commander') &&
          !rank.includes('buster call') &&
          !rank.includes('vice admiral') &&
          !role.includes('rear admiral') &&
          !rank.includes('rear admiral'))
      );
    case 'sword-unit':
      return (
        char.id === 'coby' ||
        char.id === 'drake' ||
        char.id === 'helmeppo' ||
        char.id === 'prince-grus' ||
        char.id === 'kujaku' ||
        char.id === 'hibari' ||
        (rawText.includes('SWORD') &&
          !rawText.toLowerCase().includes('eight-sword') &&
          !rawText.toLowerCase().includes('sword saint') &&
          !rawText.toLowerCase().includes('swordsman') &&
          !rawText.toLowerCase().includes('swordsmanship'))
      );
    default:
      return true;
  }
}

interface CrewSectionProps {
  onAnimateCharacter?: (char: PirateCharacter) => void;
}

export const CrewSection: React.FC<CrewSectionProps> = ({ onAnimateCharacter }) => {
  const [selectedFaction, setSelectedFaction] = useState<FactionFilter>('all');
  const [selectedCrewId, setSelectedCrewId] = useState<string>('all');
  const [selectedRankTier, setSelectedRankTier] = useState<RankTierFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCharacter, setSelectedCharacter] = useState<PirateCharacter | null>(null);
  const [hoveredMarineId, setHoveredMarineId] = useState<string | null>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Filter crews based on top-level faction selection
  const visibleCrews = PIRATE_CREWS.filter((crew) => {
    if (selectedFaction === 'all') return true;
    if (selectedFaction === 'marines-orgs') {
      return crew.id === 'marines' || crew.id === 'cipher-pol' || crew.id === 'marine-sword';
    }
    if (selectedFaction === 'navy') {
      return crew.id === 'marines' || crew.id === 'marine-sword';
    }
    if (selectedFaction === 'cipher-pol') {
      return crew.id === 'cipher-pol';
    }
    if (selectedFaction === 'pirates') {
      return crew.organizationCategory === 'pirates';
    }
    if (selectedFaction === 'revolution') {
      return crew.id === 'revolutionaries';
    }
    if (selectedFaction === 'world-government') {
      return crew.organizationCategory === 'world-government';
    }
    if (selectedFaction === 'allies') {
      return crew.organizationCategory === 'allies';
    }
    if (selectedFaction === 'science') {
      return crew.organizationCategory === 'science';
    }
    return true;
  });

  const filteredCharacters = ALL_CHARACTERS.filter((char) => {
    // 1. Faction match
    let matchesFaction = true;
    if (selectedFaction === 'marines-orgs') {
      matchesFaction = char.organizationCategory === 'marines' || char.organizationCategory === 'cipher-pol';
    } else if (selectedFaction === 'navy') {
      matchesFaction = char.crewId === 'marines' || char.crewId === 'marine-sword';
    } else if (selectedFaction === 'cipher-pol') {
      matchesFaction = char.crewId === 'cipher-pol';
    } else if (selectedFaction === 'pirates') {
      matchesFaction = char.organizationCategory === 'pirates';
    } else if (selectedFaction === 'revolution') {
      matchesFaction = char.organizationCategory === 'revolution';
    } else if (selectedFaction === 'world-government') {
      matchesFaction = char.organizationCategory === 'world-government';
    } else if (selectedFaction === 'allies') {
      matchesFaction = char.organizationCategory === 'allies';
    } else if (selectedFaction === 'science') {
      matchesFaction = char.organizationCategory === 'science';
    }

    // 2. Specific Crew match (bypassed if specific rank tier is toggled to see all Marines of that rank)
    const matchesCrew =
      selectedRankTier !== 'all' || selectedCrewId === 'all' || char.crewId === selectedCrewId;

    // 3. Rank Tier match (specifically for Marine & World Government armed forces)
    let matchesRank = true;
    if (selectedRankTier !== 'all') {
      matchesRank = matchesMarineRank(char, selectedRankTier);
    }

    // 4. Search query match
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      char.name.toLowerCase().includes(query) ||
      char.japaneseName.toLowerCase().includes(query) ||
      char.epithet.toLowerCase().includes(query) ||
      char.crewName.toLowerCase().includes(query) ||
      (char.specificRank || '').toLowerCase().includes(query) ||
      char.role.toLowerCase().includes(query) ||
      (char.origin || '').toLowerCase().includes(query);

    return matchesFaction && matchesCrew && matchesRank && matchesSearch;
  });

  const selectedCrewInfo = PIRATE_CREWS.find((c) => c.id === selectedCrewId);
  const activeRankInfo = MARINE_RANK_TIERS.find((t) => t.id === selectedRankTier);

  // Handle faction tab click
  const handleFactionChange = (faction: FactionFilter) => {
    setSelectedFaction(faction);
    setSelectedCrewId('all'); // reset sub-crew selection
    setSelectedRankTier('all'); // reset rank tier
  };

  // Quick helper to activate rank tier filter
  const handleRankTierToggle = (tierId: RankTierFilter) => {
    if (selectedRankTier === tierId) {
      setSelectedRankTier('all');
    } else {
      setSelectedRankTier(tierId);
      setSelectedCrewId('all'); // Clear specific sub-crew filter so all Marines of this rank are displayed
      if (selectedFaction !== 'marines-orgs' && selectedFaction !== 'navy') {
        setSelectedFaction('marines-orgs');
      }
    }
  };


  const handleRankBadgeClick = (char: PirateCharacter) => {
    const matched = MARINE_RANK_TIERS.find((t) => t.id !== 'all' && matchesMarineRank(char, t.id));
    if (matched) {
      handleRankTierToggle(matched.id);
    }
  };

  const getRankBadgeStyle = (org: string, rankText: string) => {
    if (org === 'marines') {
      if (rankText.includes('Fleet Admiral') || rankText.includes('元帥')) {
        return 'bg-red-950/90 text-red-200 border-red-500/70 shadow-sm ring-1 ring-red-500/40';
      }
      if (rankText.includes('Admiral') && !rankText.includes('Vice') && !rankText.includes('Rear')) {
        return 'bg-amber-950/90 text-amber-200 border-amber-500/70 shadow-sm ring-1 ring-amber-500/40';
      }
      if (rankText.includes('Vice Admiral') || rankText.includes('中将')) {
        return 'bg-blue-950/90 text-blue-200 border-blue-500/70 shadow-sm ring-1 ring-blue-500/30';
      }
      if (rankText.includes('Rear Admiral') || rankText.includes('少将')) {
        return 'bg-sky-950/90 text-sky-200 border-sky-500/70 shadow-sm ring-1 ring-sky-500/30';
      }
      if (rankText.includes('Commodore') || rankText.includes('准将')) {
        return 'bg-teal-950/90 text-teal-200 border-teal-500/70 shadow-sm ring-1 ring-teal-500/40';
      }
      if (rankText.includes('Captain') || rankText.includes('大佐')) {
        return 'bg-cyan-950/90 text-cyan-200 border-cyan-500/70 shadow-sm';
      }
      if (rankText.includes('SWORD')) {
        return 'bg-emerald-950/90 text-emerald-200 border-emerald-500/70 shadow-sm ring-1 ring-emerald-500/30';
      }
      return 'bg-sky-950/80 text-sky-200 border-sky-500/50 shadow-sm';
    }
    if (org === 'world-government') {
      return 'bg-red-950/95 text-red-200 border-red-500/80 shadow-sm ring-1 ring-red-500/50';
    }
    if (org === 'science') {
      return 'bg-emerald-950/90 text-emerald-200 border-emerald-500/60 shadow-sm';
    }
    if (org === 'allies') {
      return 'bg-pink-950/80 text-pink-200 border-pink-500/50 shadow-sm';
    }
    if (org === 'cipher-pol') {
      if (rankText.includes('Chief Agent')) {
        return 'bg-stone-900/95 text-stone-100 border-stone-300 shadow-sm ring-1 ring-white/20';
      }
      return 'bg-stone-900/90 text-stone-200 border-stone-500/70 shadow-sm';
    }
    if (org === 'revolution') {
      return 'bg-emerald-950/80 text-emerald-200 border-emerald-500/50 shadow-sm';
    }
    // Pirate
    return 'bg-stone-950/80 text-amber-300 border-amber-500/30';
  };

  const isMarineOrCPActive =
    selectedFaction === 'marines-orgs' || selectedFaction === 'navy' || selectedFaction === 'cipher-pol';

  return (
    <section className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xl">🏛️</span>
            <h2 className="text-2xl font-serif font-black tracking-tight text-stone-100">
              One Piece Grand Line Character Archives
            </h2>
          </div>
          <p className="text-xs text-stone-400 mt-1">
            Complete database of Marine Organizations (Navy Headquarters & Cipher Pol), Legendary Pirate Fleets, and the Revolutionary Army
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-stone-400 font-mono">
          <span>{ALL_CHARACTERS.length} Canonical Profiles</span>
          <span aria-hidden="true">·</span>
          <span>Specific Military Ranks & Key Visuals</span>
        </div>
      </div>

      {/* Top-Level Organization Category Switcher */}
      <div className="flex items-center gap-2 border-b border-stone-800/80 pb-3 overflow-x-auto scrollbar-none">
        {/* All Categories */}
        <button
          type="button"
          onClick={() => handleFactionChange('all')}
          className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition flex items-center gap-2 border ${
            selectedFaction === 'all'
              ? 'bg-amber-500 text-stone-950 border-amber-400 shadow-md shadow-amber-950/40'
              : 'bg-stone-900/80 text-stone-300 hover:text-stone-100 border-stone-800'
          }`}
        >
          <span>🌐</span>
          <span>All Fleets & Organizations ({ALL_CHARACTERS.length})</span>
        </button>

        {/* Marine Organizations (Navy & Cipher Pol) Master Category */}
        <button
          type="button"
          onClick={() => handleFactionChange('marines-orgs')}
          className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition flex items-center gap-2 border ${
            selectedFaction === 'marines-orgs' || selectedFaction === 'navy' || selectedFaction === 'cipher-pol'
              ? 'bg-blue-600 text-white border-blue-400 shadow-lg shadow-blue-950/50 ring-2 ring-blue-400/40'
              : 'bg-blue-950/40 text-blue-300 hover:bg-blue-900/50 border-blue-900/60'
          }`}
        >
          <Anchor className="w-3.5 h-3.5" />
          <span>Marine Organizations (Navy & Cipher Pol)</span>
          <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-blue-500/20 font-mono">
            {ALL_CHARACTERS.filter((c) => c.organizationCategory === 'marines' || c.organizationCategory === 'cipher-pol').length}
          </span>
        </button>

        {/* Pirate Crews Category */}
        <button
          type="button"
          onClick={() => handleFactionChange('pirates')}
          className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition flex items-center gap-2 border ${
            selectedFaction === 'pirates'
              ? 'bg-red-600 text-white border-red-400 shadow-lg shadow-red-950/40'
              : 'bg-stone-900/80 text-stone-300 hover:text-stone-100 border-stone-800'
          }`}
        >
          <span>🏴‍☠️</span>
          <span>Great Pirate Fleets</span>
          <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-stone-800 font-mono">
            {ALL_CHARACTERS.filter((c) => c.organizationCategory === 'pirates').length}
          </span>
        </button>

        {/* Revolutionary Army Category */}
        <button
          type="button"
          onClick={() => handleFactionChange('revolution')}
          className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition flex items-center gap-2 border ${
            selectedFaction === 'revolution'
              ? 'bg-emerald-600 text-white border-emerald-400 shadow-lg shadow-emerald-950/40'
              : 'bg-stone-900/80 text-stone-300 hover:text-stone-100 border-stone-800'
          }`}
        >
          <span>🐉</span>
          <span>Revolutionary Army</span>
          <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-stone-800 font-mono">
            {ALL_CHARACTERS.filter((c) => c.organizationCategory === 'revolution').length}
          </span>
        </button>

        {/* World Government & Five Elders */}
        <button
          type="button"
          onClick={() => handleFactionChange('world-government')}
          className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition flex items-center gap-2 border ${
            selectedFaction === 'world-government'
              ? 'bg-red-800 text-white border-red-400 shadow-lg shadow-red-950/50 ring-2 ring-red-400/40'
              : 'bg-red-950/30 text-red-300 hover:bg-red-900/40 border-red-900/50'
          }`}
        >
          <span>👁️</span>
          <span>Five Elders & World Gov</span>
          <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-red-900/50 font-mono">
            {ALL_CHARACTERS.filter((c) => c.organizationCategory === 'world-government').length}
          </span>
        </button>

        {/* Straw Hat Grand Fleet & Allies */}
        <button
          type="button"
          onClick={() => handleFactionChange('allies')}
          className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition flex items-center gap-2 border ${
            selectedFaction === 'allies'
              ? 'bg-pink-700 text-white border-pink-400 shadow-lg shadow-pink-950/40'
              : 'bg-stone-900/80 text-stone-300 hover:text-stone-100 border-stone-800'
          }`}
        >
          <span>🌸</span>
          <span>Grand Fleet & Allies</span>
          <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-stone-800 font-mono">
            {ALL_CHARACTERS.filter((c) => c.organizationCategory === 'allies').length}
          </span>
        </button>

        {/* Egghead Science Unit & Seraphim */}
        <button
          type="button"
          onClick={() => handleFactionChange('science')}
          className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition flex items-center gap-2 border ${
            selectedFaction === 'science'
              ? 'bg-teal-700 text-white border-teal-400 shadow-lg shadow-teal-950/40'
              : 'bg-stone-900/80 text-stone-300 hover:text-stone-100 border-stone-800'
          }`}
        >
          <span>🔬</span>
          <span>Science Unit & Seraphim</span>
          <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-stone-800 font-mono">
            {ALL_CHARACTERS.filter((c) => c.organizationCategory === 'science').length}
          </span>
        </button>
      </div>

      {/* Special Marine & Government Agency Sub-Category Bar when Marine Organizations is Selected */}
      {isMarineOrCPActive && (
        <div className="p-3.5 rounded-2xl bg-gradient-to-r from-blue-950/60 via-stone-900 to-stone-950 border border-blue-900/60 shadow-lg space-y-3">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-blue-500/20 text-blue-300 border border-blue-500/40">
                World Government Armed Forces
              </span>
              <span className="text-xs text-stone-300 font-semibold">
                Filter by Agency / Department:
              </span>
            </div>

            <div className="text-[11px] font-mono text-stone-400">
              Supreme Commander: <span className="text-red-400 font-bold">Fleet Admiral Sakazuki</span>
            </div>
          </div>

          {/* Quick Agency Sub-Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSelectedFaction('marines-orgs');
                setSelectedCrewId('all');
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 border ${
                selectedFaction === 'marines-orgs' && selectedCrewId === 'all'
                  ? 'bg-blue-600 text-white border-blue-400 shadow-md'
                  : 'bg-stone-900/80 text-stone-300 hover:bg-stone-800 border-stone-700'
              }`}
            >
              <span>🏛️</span>
              <span>All Marine Organizations ({ALL_CHARACTERS.filter((c) => c.organizationCategory === 'marines' || c.organizationCategory === 'cipher-pol').length})</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSelectedFaction('navy');
                setSelectedCrewId('marines');
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 border ${
                selectedFaction === 'navy' || selectedCrewId === 'marines'
                  ? 'bg-blue-600 text-white border-blue-400 shadow-md'
                  : 'bg-blue-950/40 text-blue-300 hover:bg-blue-900/40 border-blue-900/60'
              }`}
            >
              <Anchor className="w-3.5 h-3.5 text-blue-300" />
              <span>Navy / Marine Headquarters (海軍本部)</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-blue-500/20 font-mono">
                {ALL_CHARACTERS.filter((c) => c.crewId === 'marines').length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSelectedFaction('cipher-pol');
                setSelectedCrewId('cipher-pol');
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 border ${
                selectedFaction === 'cipher-pol' || selectedCrewId === 'cipher-pol'
                  ? 'bg-stone-800 text-stone-100 border-stone-400 shadow-md ring-1 ring-white/20'
                  : 'bg-stone-900 text-stone-400 hover:text-stone-200 border-stone-700'
              }`}
            >
              <span>🕶️</span>
              <span>Cipher Pol CP0 / CP9 (暗殺諜報機関)</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-stone-800 font-mono">
                {ALL_CHARACTERS.filter((c) => c.crewId === 'cipher-pol').length}
              </span>
            </button>
          </div>

          {/* Marine Military Rank Hierarchy Filter Toggles */}
          <div className="pt-2.5 border-t border-blue-900/40 space-y-2">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1.5">
              <span className="text-[11px] font-mono font-bold text-blue-300 uppercase tracking-wider flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-amber-400" />
                <span>Marine Military Rank Hierarchy (海軍階級別トグル):</span>
              </span>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-stone-400 font-mono">
                  Toggle tiers like <strong className="text-amber-300">Admiral</strong>, <strong className="text-blue-300">Vice Admiral</strong>, or <strong className="text-teal-300">Commodore</strong>
                </span>
                {selectedRankTier !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setSelectedRankTier('all')}
                    className="text-[10px] text-amber-400 hover:text-amber-300 font-mono flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 transition"
                  >
                    <X className="w-3 h-3" />
                    <span>Reset Rank</span>
                  </button>
                )}
              </div>
            </div>

            {/* Interactive Marine Rank Tier Chips */}
            <div className="flex flex-wrap items-center gap-2">
              {MARINE_RANK_TIERS.map((tier) => {
                const count =
                  tier.id === 'all'
                    ? ALL_CHARACTERS.filter(
                        (c) =>
                          c.organizationCategory === 'marines' ||
                          c.crewId === 'marines' ||
                          c.crewId === 'marine-sword'
                      ).length
                    : ALL_CHARACTERS.filter((c) => matchesMarineRank(c, tier.id)).length;
                const isSelected = selectedRankTier === tier.id;

                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => handleRankTierToggle(tier.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition flex items-center gap-1.5 border shadow-sm ${
                      isSelected
                        ? 'bg-amber-500 text-stone-950 border-amber-300 shadow-md ring-2 ring-amber-400/50 font-bold scale-[1.02]'
                        : 'bg-stone-900/90 text-stone-300 hover:bg-stone-800 hover:text-white border-stone-700/80 hover:border-blue-400/50'
                    }`}
                  >
                    <span>{tier.badge}</span>
                    <span>{tier.label}</span>
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.2 rounded-md ${
                        isSelected
                          ? 'bg-stone-950/20 text-stone-950 font-bold'
                          : 'bg-stone-800 text-stone-400'
                      }`}
                    >
                      {tier.kanji}
                    </span>
                    <span
                      className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded-full ${
                        isSelected
                          ? 'bg-stone-950 text-amber-300'
                          : 'bg-blue-950/60 text-blue-300 border border-blue-800/60'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Rank Tier Intel Dossier Card */}
            {activeRankInfo && activeRankInfo.id !== 'all' && (
              <div
                className={`mt-2 p-3 rounded-xl border flex flex-col md:flex-row items-start md:items-center justify-between gap-2.5 animate-in fade-in duration-200 ${activeRankInfo.badgeColor}`}
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="text-sm">{activeRankInfo.badge}</span>
                    <span className="font-serif font-black text-xs tracking-wider uppercase text-white">
                      Rank Dossier: {activeRankInfo.label} ({activeRankInfo.kanji})
                    </span>
                    <span className="px-2 py-0.2 rounded text-[10px] font-mono font-bold uppercase bg-black/40 border border-white/20 text-amber-300">
                      {activeRankInfo.authority}
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-300 max-w-3xl leading-relaxed">
                    {activeRankInfo.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0 self-end md:self-center">
                  <span className="text-[11px] font-mono text-stone-200 bg-black/40 px-2.5 py-1 rounded-lg border border-white/10">
                    Showing <strong className="text-amber-300">{filteredCharacters.length}</strong>{' '}
                    {activeRankInfo.label} Profiles
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedRankTier('all')}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-white/10 hover:bg-white/20 text-white transition flex items-center gap-1 border border-white/20"
                  >
                    <X className="w-3 h-3" />
                    <span>Show All Marines</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Standard Sub-Crew Selection Bar (when not in Marine-specific mode) */}
      {!isMarineOrCPActive && (
        <div className="space-y-2.5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <span className="text-xs text-stone-400 font-mono">
              Filter by Fleet / Sub-Organization:
            </span>
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none text-[11px]">
              <span className="text-stone-400 font-mono text-[10px] flex items-center gap-1">
                <Anchor className="w-3 h-3 text-blue-400" />
                <span>Jump to Marine Ranks:</span>
              </span>
              <button
                type="button"
                onClick={() => handleRankTierToggle('admiral')}
                className="px-2 py-0.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 text-[10px] font-bold transition flex items-center gap-1"
              >
                <span>⭐⭐⭐</span>
                <span>Admirals</span>
              </button>
              <button
                type="button"
                onClick={() => handleRankTierToggle('vice-admiral')}
                className="px-2 py-0.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/25 text-blue-300 border border-blue-500/30 text-[10px] font-bold transition flex items-center gap-1"
              >
                <span>⭐⭐</span>
                <span>Vice Admirals</span>
              </button>
              <button
                type="button"
                onClick={() => handleRankTierToggle('commodore')}
                className="px-2 py-0.5 rounded-lg bg-teal-500/10 hover:bg-teal-500/25 text-teal-300 border border-teal-500/30 text-[10px] font-bold transition flex items-center gap-1"
              >
                <span>🎖️</span>
                <span>Commodores</span>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <button
              type="button"
              onClick={() => setSelectedCrewId('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition flex items-center gap-1.5 flex-shrink-0 border ${
                selectedCrewId === 'all'
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-sm'
                  : 'bg-stone-900/60 text-stone-400 hover:text-stone-200 border-stone-800'
              }`}
            >
              <span>✨</span>
              <span>All Fleets ({visibleCrews.length})</span>
            </button>

            {visibleCrews.map((crew) => {
              const isSelected = selectedCrewId === crew.id;
              const count = ALL_CHARACTERS.filter((c) => c.crewId === crew.id).length;

              return (
                <button
                  key={crew.id}
                  type="button"
                  onClick={() => setSelectedCrewId(crew.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition flex items-center gap-1.5 flex-shrink-0 border ${
                    isSelected
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-md'
                      : 'bg-stone-900/60 text-stone-400 hover:text-stone-200 border-stone-800'
                  }`}
                >
                  <span>{crew.flagIcon}</span>
                  <span>{crew.name}</span>
                  <span className="text-[10px] text-stone-500 font-mono">({count})</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Selected Organization Details Banner */}
      {selectedCrewInfo && (
        <div className={`p-4 rounded-2xl border text-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-3 animate-in fade-in ${
          selectedCrewInfo.id === 'marines'
            ? 'bg-blue-950/30 border-blue-800/60'
            : selectedCrewInfo.id === 'cipher-pol'
            ? 'bg-stone-950 border-stone-700 shadow-xl'
            : 'bg-stone-900/90 border-stone-800'
        }`}>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-base">{selectedCrewInfo.flagIcon}</span>
              <h3 className="font-serif font-black text-sm text-stone-100">
                {selectedCrewInfo.name}
              </h3>
              <span className="text-amber-400/90 font-mono text-[11px]">
                {selectedCrewInfo.japaneseName}
              </span>
              {selectedCrewInfo.id === 'marines' && (
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/40">
                  World Military Forces
                </span>
              )}
              {selectedCrewInfo.id === 'cipher-pol' && (
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-stone-800 text-stone-200 border border-stone-600">
                  Covert Assassination Agency
                </span>
              )}
            </div>
            <p className="text-stone-400 text-[11px] leading-relaxed max-w-2xl">
              {selectedCrewInfo.description}
            </p>
          </div>

          <div className="flex items-center gap-3 text-stone-300 font-mono text-[11px] flex-shrink-0">
            <div className="p-2 rounded-xl bg-stone-950 border border-stone-800">
              <span className="text-[9px] uppercase font-bold text-stone-500 block">Flagship / Base</span>
              <span className="text-amber-400 font-bold">{selectedCrewInfo.flagship}</span>
            </div>
            <div className="p-2 rounded-xl bg-stone-950 border border-stone-800">
              <span className="text-[9px] uppercase font-bold text-stone-500 block">Authority / Status</span>
              <span className="text-stone-100 font-bold">{selectedCrewInfo.totalBounty}</span>
            </div>
          </div>
        </div>
      )}

      {/* Search Input Bar */}
      <div className="flex items-center justify-between gap-3">
        <div className="relative max-w-md w-full">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search characters by name, rank (e.g. Admiral, CP0), origin, or weapon..."
            className="w-full bg-stone-900 border border-stone-800 rounded-xl pl-8 pr-3 py-2 text-xs text-stone-200 focus:outline-none focus:border-amber-500 transition"
          />
        </div>

        <div className="text-xs text-stone-400 font-mono hidden sm:block">
          Showing <span className="text-amber-400 font-bold">{filteredCharacters.length}</span> profiles
        </div>
      </div>

      {/* Character Cards Grid with High-Quality Key Visuals & Specific Military Ranks */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {filteredCharacters.map((char) => {
          const isMarine =
            char.organizationCategory === 'marines' ||
            char.crewId === 'marines' ||
            char.crewId === 'marine-sword' ||
            (char.specificRank || '').toLowerCase().includes('marine') ||
            (char.role || '').toLowerCase().includes('marine');
          const isCP = char.organizationCategory === 'cipher-pol' || char.crewId === 'cipher-pol';
          const isHovered = hoveredMarineId === char.id;

          return (
            <div
              key={char.id}
              onClick={() => setSelectedCharacter(char)}
              onMouseEnter={() => {
                if (isMarine) {
                  if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
                  setHoveredMarineId(char.id);
                }
              }}
              onMouseLeave={() => {
                if (isMarine) {
                  hoverTimeoutRef.current = setTimeout(() => {
                    setHoveredMarineId((prev) => (prev === char.id ? null : prev));
                  }, 280);
                }
              }}
              className={`group relative rounded-2xl cursor-pointer transition-all duration-300 flex flex-col justify-between shadow-xl hover:shadow-2xl hover:-translate-y-1 border ${
                isHovered
                  ? 'z-40 overflow-visible ring-2 ring-blue-400/80 shadow-blue-950/60'
                  : 'overflow-hidden'
              } ${
                isMarine
                  ? (char.specificRank || char.role).toLowerCase().includes('fleet admiral') || (char.specificRank || char.role).includes('元帥')
                    ? 'bg-stone-900/90 border-red-800/80 hover:border-red-400 hover:shadow-red-950/40 ring-1 ring-red-500/20'
                    : (char.specificRank || char.role).toLowerCase().includes('admiral') && !(char.specificRank || char.role).toLowerCase().includes('vice') && !(char.specificRank || char.role).toLowerCase().includes('rear')
                    ? 'bg-stone-900/90 border-amber-700/80 hover:border-amber-400 hover:shadow-amber-950/40 ring-1 ring-amber-500/20'
                    : (char.specificRank || char.role).toLowerCase().includes('vice admiral')
                    ? 'bg-stone-900/90 border-blue-800/80 hover:border-blue-400 hover:shadow-blue-950/40'
                    : (char.specificRank || char.role).toLowerCase().includes('commodore')
                    ? 'bg-stone-900/90 border-teal-700/80 hover:border-teal-400 hover:shadow-teal-950/40 ring-1 ring-teal-500/20'
                    : 'bg-stone-900/90 border-blue-900/50 hover:border-blue-500/70 hover:shadow-blue-950/30'
                  : isCP
                  ? 'bg-stone-900/90 border-stone-700/80 hover:border-stone-300 hover:shadow-stone-900/50'
                  : 'bg-stone-900/90 border-stone-800 hover:border-amber-500/60 hover:shadow-amber-950/30'
              }`}
            >
              {/* Top Photo Frame with Official Key Visual Portrait */}
              <div className="relative aspect-[4/3] bg-stone-950 rounded-t-2xl overflow-hidden">
                <img
                  src={char.photoUrl}
                  alt={char.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (!target.dataset.triedProxy && target.src.startsWith('http')) {
                      target.dataset.triedProxy = 'true';
                      target.src = `/api/image-proxy?url=${encodeURIComponent(char.photoUrl)}`;
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-black/30 pointer-events-none" />

                {/* Japanese Sound Effect Overlay (DON!!) on Hover */}
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-20">
                  <span className="font-serif font-black text-amber-400 text-xs px-2 py-0.5 rounded bg-black/85 backdrop-blur border border-amber-500/40 shadow">
                    ドドン!! DON!!
                  </span>
                </div>

                {/* Organization Department Badge & Marine Intel Indicator */}
                <div className="absolute top-2 left-2 z-10 flex items-center gap-1.5">
                  <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full backdrop-blur border ${
                    isMarine
                      ? 'bg-blue-950/85 text-blue-200 border-blue-700'
                      : isCP
                      ? 'bg-stone-950/90 text-stone-200 border-stone-500'
                      : 'bg-stone-950/85 text-stone-200 border-stone-700'
                  }`}>
                    {isMarine ? '⚓ NAVY' : isCP ? '🕶️ CP0' : char.crewName.split(' ')[0]}
                  </span>

                  {isMarine && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setHoveredMarineId((prev) => (prev === char.id ? null : char.id));
                      }}
                      className="px-1.5 py-0.5 rounded-full text-[8px] font-mono font-bold uppercase bg-blue-900/80 hover:bg-blue-800 text-cyan-300 border border-cyan-500/40 shadow flex items-center gap-0.5 transition cursor-pointer"
                      title="Click or hover to inspect Marine rank history & achievements"
                    >
                      <Radio className="w-2.5 h-2.5 text-cyan-400 animate-pulse" />
                      <span>Intel</span>
                    </button>
                  )}
                </div>

                {/* Bounty / Government Authority Ribbon */}
                <div className="absolute bottom-2 right-2 z-10">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg bg-stone-950/90 backdrop-blur text-amber-400 border border-amber-500/40 shadow">
                    {char.bounty.includes('Crowns') || char.bounty.includes('Stars') || char.bounty.includes('Immunity')
                      ? char.bounty.split(' ')[0]
                      : char.bounty}
                  </span>
                </div>
              </div>

              {/* Character Info Body */}
              <div className="p-3.5 space-y-2.5 flex-1 flex flex-col justify-between">
                <div>
                  {/* Specific Military / Agency Rank Badge (Clickable to Filter by Tier, Hoverable for Popover) */}
                  <div className="mb-2 flex items-center justify-between gap-1">
                    <button
                      type="button"
                      onMouseEnter={(e) => {
                        e.stopPropagation();
                        if (isMarine) {
                          if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
                          setHoveredMarineId(char.id);
                        }
                      }}
                      onClick={(e) => {
                        if (char.organizationCategory === 'marines' || char.crewId === 'marines' || char.crewId === 'marine-sword') {
                          e.stopPropagation();
                          handleRankBadgeClick(char);
                        }
                      }}
                      className={`inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border text-left transition ${
                        isMarine
                          ? 'hover:scale-[1.03] hover:brightness-125 cursor-pointer shadow-sm ring-1 ring-blue-500/40'
                          : ''
                      } ${getRankBadgeStyle(char.organizationCategory || 'pirates', char.specificRank || char.role)}`}
                      title={
                        isMarine
                          ? 'Hover to inspect Naval Rank Trivia & Achievements | Click to filter this rank tier'
                          : undefined
                      }
                    >
                      <Award className="w-3 h-3 flex-shrink-0" />
                      <span className="truncate">{char.specificRank || char.role}</span>
                    </button>

                    {isMarine && (
                      <span className="text-[9px] font-mono font-semibold text-blue-300 hover:text-white bg-blue-950/50 border border-blue-800/60 px-1.5 py-0.5 rounded transition flex items-center gap-1 flex-shrink-0">
                        <Info className="w-2.5 h-2.5 text-cyan-400" />
                        <span className="hidden sm:inline">Dossier</span>
                      </span>
                    )}
                  </div>

                  <span className="text-[10px] uppercase font-bold tracking-wider text-amber-400 block font-mono truncate">
                    {char.epithet}
                  </span>
                  <h3 className="text-sm font-bold text-stone-100 font-serif group-hover:text-amber-300 transition truncate">
                    {char.name}
                  </h3>
                  <span className="text-[11px] text-stone-400 font-mono block truncate">
                    {char.japaneseName}
                  </span>

                  <div className="mt-2 text-xs flex items-center justify-between text-stone-400 border-t border-stone-800/80 pt-1.5">
                    <span className="truncate">{char.role}</span>
                  </div>
                </div>

                {/* Devil Fruit or Combat Discipline */}
                <div className="pt-1 text-[11px]">
                  {char.devilFruit ? (
                    <span className="text-purple-300 truncate block font-medium flex items-center gap-1">
                      <span>🍇</span>
                      <span className="truncate">{char.devilFruit.name}</span>
                    </span>
                  ) : (
                    <span className="text-emerald-300 truncate block font-medium flex items-center gap-1">
                      <span>⚔️</span>
                      <span className="truncate">Master of Haki & Martial Arts</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Marine Rank Trivia & Achievements Hover Popover */}
              {isMarine && isHovered && (
                <div
                  onMouseEnter={() => {
                    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
                  }}
                  onMouseLeave={() => {
                    hoverTimeoutRef.current = setTimeout(() => {
                      setHoveredMarineId(null);
                    }, 280);
                  }}
                >
                  <MarineRankTriviaPopover
                    character={char}
                    isOpen={isHovered}
                    onClose={() => setHoveredMarineId(null)}
                    anchorPosition="bottom"
                  />
                </div>
              )}
            </div>
          );
        })}

      </div>

      {filteredCharacters.length === 0 && (
        <div className="p-12 text-center rounded-2xl border border-stone-800 bg-stone-900/40 text-stone-400 text-xs">
          No profiles found matching your filters. Try selecting "All Ranks" or search for "Akainu", "Lucci", "Kizaru", or "Garp".
        </div>
      )}

      {/* Character In-Depth Dossier Modal with High-Res Photo & Specific Rank Info */}
      {selectedCharacter && (
        <div
          onClick={() => setSelectedCharacter(null)}
          className="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-md flex items-center justify-center p-3 lg:p-6 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-stone-900 border border-stone-800 rounded-3xl max-w-4xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
          >
            {/* Modal Header with Character Hero Photo */}
            <div className="relative p-6 sm:p-8 bg-stone-950 border-b border-stone-800 flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <button
                type="button"
                onClick={() => setSelectedCharacter(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-stone-800/80 hover:bg-stone-700 text-white transition z-20"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Large Character Portrait */}
              <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-2xl overflow-hidden border-2 border-amber-500/40 shadow-2xl bg-stone-900 flex-shrink-0">
                <img
                  src={selectedCharacter.photoUrl}
                  alt={selectedCharacter.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (!target.dataset.triedProxy && target.src.startsWith('http')) {
                      target.dataset.triedProxy = 'true';
                      target.src = `/api/image-proxy?url=${encodeURIComponent(selectedCharacter.photoUrl)}`;
                    }
                  }}
                />
              </div>

              {/* Character Header Info */}
              <div className="space-y-2 text-center sm:text-left flex-1 min-w-0">
                {/* Specific Military / Agency Rank Banner */}
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <span className={`inline-flex items-center gap-1.5 text-xs font-mono font-bold px-3 py-1 rounded-lg border ${getRankBadgeStyle(selectedCharacter.organizationCategory || 'pirates', selectedCharacter.specificRank || selectedCharacter.role)}`}>
                    <Award className="w-3.5 h-3.5" />
                    <span>Specific Rank: {selectedCharacter.specificRank || selectedCharacter.role}</span>
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-stone-900 border border-stone-800 text-stone-300">
                    {selectedCharacter.crewName}
                  </span>
                  {(selectedCharacter.organizationCategory === 'marines' || selectedCharacter.crewId === 'marines' || selectedCharacter.crewId === 'marine-sword') && (
                    <button
                      type="button"
                      onClick={() => {
                        handleRankBadgeClick(selectedCharacter);
                        setSelectedCharacter(null);
                      }}
                      className="inline-flex items-center gap-1 text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border border-blue-500/40 transition"
                      title="Filter characters by this Marine's rank tier"
                    >
                      <Filter className="w-3 h-3" />
                      <span>Filter This Rank Tier</span>
                    </button>
                  )}
                </div>

                <span className="text-xs uppercase tracking-widest font-mono font-bold text-amber-400 block">
                  {selectedCharacter.epithet}
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif font-black text-stone-100 truncate">
                  {selectedCharacter.name}
                </h3>
                <span className="text-sm text-stone-400 font-mono block">
                  {selectedCharacter.japaneseName}
                </span>

                <p className="text-xs text-stone-300 font-medium">
                  {selectedCharacter.role} • Origin: {selectedCharacter.origin}
                </p>

                {/* Bounty / Directive Highlight */}
                <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-3">
                  <div className="px-3 py-1 rounded-xl bg-amber-500/10 border border-amber-500/30 font-mono font-bold text-amber-400 text-sm">
                    {selectedCharacter.bounty}
                  </div>
                  <span className="text-xs text-stone-400 font-serif">
                    {selectedCharacter.organizationCategory === 'marines'
                      ? 'OFFICIAL NAVAL HEADQUARTERS RECORD'
                      : selectedCharacter.organizationCategory === 'cipher-pol'
                      ? 'WORLD NOBLES ENFORCEMENT DOSSIER'
                      : 'DEAD OR ALIVE'}
                  </span>
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6 overflow-y-auto flex-1 text-xs">
              {/* Bio & Ambition */}
              <div className="space-y-2">
                <h4 className="text-xs uppercase font-bold tracking-wider text-amber-400">
                  Biography & Official Service Record
                </h4>
                <p className="text-stone-300 leading-relaxed text-sm">
                  {selectedCharacter.bio}
                </p>
                {selectedCharacter.dream && (
                  <div className="p-3.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-300">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-stone-500 block mb-0.5">
                      Operational Philosophy / Justice Ambition
                    </span>
                    <p className="font-serif italic text-amber-200">
                      "{selectedCharacter.dream}"
                    </p>
                  </div>
                )}
              </div>

              {/* Devil Fruit Details */}
              {selectedCharacter.devilFruit && (
                <div className="space-y-2">
                  <h4 className="text-xs uppercase font-bold tracking-wider text-purple-400 flex items-center gap-1.5">
                    <span>🍇 Devil Fruit Mastery</span>
                    {selectedCharacter.devilFruit.awakened && (
                      <span className="text-[9px] uppercase font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
                        Awakened State
                      </span>
                    )}
                  </h4>
                  <div className="p-3.5 rounded-xl bg-stone-950 border border-stone-800 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-stone-100 text-sm block">
                        {selectedCharacter.devilFruit.name}
                      </span>
                      <span className="font-mono text-stone-400 text-[11px]">
                        {selectedCharacter.devilFruit.japaneseName}
                      </span>
                    </div>
                    <span className="text-purple-300 font-mono font-semibold">
                      {selectedCharacter.devilFruit.type}
                    </span>
                  </div>
                </div>
              )}

              {/* Haki Masteries */}
              {selectedCharacter.haki && selectedCharacter.haki.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs uppercase font-bold tracking-wider text-amber-400">
                    Haki & Martial Disciplines
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedCharacter.haki.map((h, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-lg bg-stone-950 border border-amber-500/30 text-amber-300 font-mono text-[11px]"
                      >
                        ⚡ {h}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Signature Attacks / Rokushiki */}
              {selectedCharacter.signatureMoves && selectedCharacter.signatureMoves.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs uppercase font-bold tracking-wider text-stone-400">
                    Signature Techniques & Rokushiki Arts
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedCharacter.signatureMoves.map((move, i) => (
                      <div
                        key={i}
                        className="p-2.5 rounded-xl bg-stone-950 border border-stone-800/80 text-stone-200 font-mono text-[11px] flex items-center gap-2"
                      >
                        <span className="text-amber-500 font-bold">#{i + 1}</span>
                        <span>{move}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Marine Rank Dossier & Historical Achievements (for Marine Personnel) */}
              {(() => {
                const marineTrivia = getMarineTrivia(selectedCharacter.id);
                if (!marineTrivia) return null;

                return (
                  <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-blue-950/60 via-stone-900 to-stone-950 border border-blue-600/50 space-y-4 shadow-xl">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-blue-800/40 pb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-blue-900/60 border border-blue-400/50 flex items-center justify-center text-blue-200 text-sm">
                          ⚓
                        </div>
                        <div>
                          <h4 className="font-serif font-black text-sm text-white flex items-center gap-2">
                            <span>Naval Intelligence Dossier: {marineTrivia.rankTierName}</span>
                            <span className="text-xs text-blue-300 font-mono">
                              ({marineTrivia.officialRankKanji})
                            </span>
                          </h4>
                          <span className="text-[10px] text-stone-400 font-mono block">
                            Grounded via official manga canon, databooks & SBS archives
                          </span>
                        </div>
                      </div>

                      {marineTrivia.busterCallAuthority && (
                        <span className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-black uppercase bg-red-950 text-red-300 border border-red-500/70 shadow-sm animate-pulse">
                          🚨 Buster Call Authorized
                        </span>
                      )}
                    </div>

                    {/* Authority & Command Jurisdiction */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="p-3 rounded-xl bg-stone-950/80 border border-stone-800 space-y-1">
                        <span className="text-[10px] uppercase font-mono font-bold text-blue-400 block">
                          Authority & Military Scope
                        </span>
                        <p className="text-stone-300 leading-snug">
                          {marineTrivia.authorityScope}
                        </p>
                      </div>

                      <div className="p-3 rounded-xl bg-stone-950/80 border border-stone-800 space-y-1">
                        <span className="text-[10px] uppercase font-mono font-bold text-teal-400 block">
                          Operational Command Base
                        </span>
                        <p className="text-stone-300 leading-snug">
                          {marineTrivia.commandJurisdiction}
                        </p>
                      </div>
                    </div>

                    {/* Historical Rank Facts */}
                    <div className="space-y-2">
                      <span className="text-[11px] uppercase font-mono font-bold text-amber-400 block flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-amber-400" />
                        <span>Canonical Rank Trivia & Historical Context</span>
                      </span>
                      <ul className="space-y-1.5">
                        {marineTrivia.historicalRankTrivia.map((fact, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-stone-300 text-xs leading-relaxed">
                            <span className="text-blue-400 font-bold">•</span>
                            <span>{fact}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Key Naval Achievements */}
                    {marineTrivia.keyNavalAchievements.length > 0 && (
                      <div className="space-y-2 pt-1 border-t border-stone-800">
                        <span className="text-[11px] uppercase font-mono font-bold text-amber-400 block">
                          Historical Naval Campaigns & Specific Achievements
                        </span>
                        <div className="space-y-2">
                          {marineTrivia.keyNavalAchievements.map((ach, idx) => (
                            <div
                              key={idx}
                              className="p-3 rounded-xl bg-stone-950/60 border border-stone-800 space-y-1"
                            >
                              <div className="flex items-center gap-2">
                                <span className="text-amber-400 font-bold text-xs">★</span>
                                <h5 className="font-serif font-bold text-xs text-amber-200">
                                  {ach.event}
                                </h5>
                              </div>
                              <p className="text-stone-300 text-xs leading-snug">
                                {ach.details}
                              </p>
                              <div className="text-[11px] text-stone-400 pt-0.5">
                                <strong className="text-amber-400/90 font-mono">Significance:</strong>{' '}
                                {ach.historicalSignificance}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* SBS Trivia Note */}
                    {marineTrivia.sbsTrivia && (
                      <div className="p-3 rounded-xl bg-stone-900 border border-stone-800 text-xs text-stone-300 space-y-1">
                        <span className="text-[10px] uppercase font-mono font-bold text-purple-400 block">
                          Author Eiichiro Oda (SBS Canon Insight)
                        </span>
                        <p className="italic text-stone-200">"{marineTrivia.sbsTrivia}"</p>
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* Iconic Quote */}
              {selectedCharacter.iconicQuote && (

                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-stone-200 flex items-start gap-3">
                  <Quote className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-serif italic text-sm text-amber-100">
                      "{selectedCharacter.iconicQuote}"
                    </p>
                    <span className="text-[10px] text-amber-400/80 font-sans block mt-1">
                      — {selectedCharacter.name} ({selectedCharacter.specificRank})
                    </span>
                  </div>
                </div>
              )}

              {/* Animate into Video Action Button */}
              {onAnimateCharacter && (
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      onAnimateCharacter(selectedCharacter);
                      setSelectedCharacter(null);
                    }}
                    className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-red-600 via-orange-500 to-amber-500 hover:from-red-500 hover:to-amber-400 text-stone-950 font-black text-xs tracking-wider uppercase font-serif transition shadow-xl shadow-red-950/60 flex items-center justify-center gap-2 group"
                  >
                    <Film className="w-4 h-4 text-stone-950 group-hover:scale-110 transition-transform" />
                    <span>Animate {selectedCharacter.name} into Video (Veo AI)</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

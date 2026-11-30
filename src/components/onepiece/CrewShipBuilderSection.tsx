import React, { useState, useRef, useEffect } from 'react';
import {
  Skull,
  Ship,
  Compass,
  Anchor,
  Shield,
  Award,
  Sparkles,
  Download,
  Dice5,
  Check,
  Plus,
  Trash2,
  Search,
  X,
  Play,
  RotateCcw,
  Flame,
  Volume2,
  VolumeX,
  ExternalLink,
  ChevronRight,
  UserCheck,
  Zap,
  Swords,
  Heart
} from 'lucide-react';
import { ALL_CHARACTERS, PirateCharacter } from '../../data/onePieceData';

export type CrewRole =
  | 'Captain'
  | 'First Mate'
  | 'Navigator'
  | 'Master Chef'
  | 'Sniper'
  | 'Doctor'
  | 'Archaeologist'
  | 'Shipwright'
  | 'Musician'
  | 'Helmsman';

export interface RecruitedMember {
  role: CrewRole;
  character: PirateCharacter;
}

export interface ShipConfiguration {
  name: string;
  hullType: 'super-galleon' | 'fast-caravel' | 'submersible' | 'paddle-ironclad';
  figurehead: 'lion-sun' | 'ram-merry' | 'dragon' | 'whale' | 'phoenix' | 'skull' | 'kraken';
  woodType: 'Treasure Tree Adam' | 'Ironclad Oak' | 'Water 7 Teak';
  seastoneKeel: boolean;
  bubbleCoating: boolean;
  specialModules: string[];
}

export interface JollyRogerConfig {
  skullType: 'straw-hat' | 'demonic-horns' | 'flaming' | 'jovial' | 'cybernetic' | 'crowned';
  headwear: 'straw-hat' | 'tricorn' | 'halo' | 'bandana' | 'crown' | 'none';
  weapons: 'crossed-bones' | 'cutlasses' | 'pistols' | 'anchors' | 'lightning';
  clothColor: string;
}

const CREW_ROLES: { role: CrewRole; icon: string; description: string }[] = [
  { role: 'Captain', icon: '👑', description: 'Supreme leader & fleet soul. Directs the course of the fleet.' },
  { role: 'First Mate', icon: '⚔️', description: 'Right-hand swordsman or combat master. The pillar in crisis.' },
  { role: 'Navigator', icon: '🧭', description: 'Guides through Grand Line magnetic currents and cyclones.' },
  { role: 'Master Chef', icon: '🍖', description: 'Prepares feasts from sea kings to restore stamina and morale.' },
  { role: 'Sniper', icon: '🎯', description: 'Long-range artillery, sharpshooting, and scouting from the crow\x27s nest.' },
  { role: 'Doctor', icon: '💊', description: 'Cures deadly diseases, develops antidotes, and treats battle wounds.' },
  { role: 'Archaeologist', icon: '📜', description: 'Deciphers ancient Poneglyphs and unlocks Void Century history.' },
  { role: 'Shipwright', icon: '🔨', description: 'Maintains hull integrity, repairs battle damage, and crafts super weapons.' },
  { role: 'Musician', icon: '🎻', description: 'Sings Binks\x27 Sake, keeping crew spirits unbreakable on stormy seas.' },
  { role: 'Helmsman', icon: '⚓', description: 'Steers through monster waves, whirlpools, and Knock Up streams.' },
];

const RANDOM_CREW_NAMES = [
  'Thunderbolt Pirates',
  'Solar Dawn Fleet',
  'Crimson Horizon Pirates',
  'Abyssal Leviathan Corsairs',
  'Storm Tide Armada',
  'Drums of Freedom Pirates',
  'Golden Gale Pirates',
  'Shadow Valkyrie Fleet',
];

const RANDOM_SHIP_NAMES = [
  'Going Victory',
  'Solar Leviathan',
  'Queen Horizon',
  'Thousand Freedom',
  'Sea Sovereign',
  'Red Dragon Vanguard',
  'Grand Navigator',
];

const PIRATE_CREEDS = [
  'Sail across every inch of the sea and claim the One Piece with complete freedom.',
  'Topple the World Nobles and liberate all oppressed nations under the dawn.',
  'Find the legendary All Blue and cook feasts for all hungry seafolk.',
  'Build an unbreakable pirate family bound by the sake of sworn brothers.',
  'Uncover the true history of the Void Century and bring laughter to the world.',
];

export const CrewShipBuilderSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<1 | 2 | 3 | 4>(1);

  // Step 1: Crew & Flag State
  const [crewName, setCrewName] = useState('Crimson Horizon Pirates');
  const [pirateCreed, setPirateCreed] = useState(PIRATE_CREEDS[0]);
  const [jollyRoger, setJollyRoger] = useState<JollyRogerConfig>({
    skullType: 'straw-hat',
    headwear: 'straw-hat',
    weapons: 'crossed-bones',
    clothColor: '#0a0a0a',
  });

  // Step 2: Recruited Crew State (10 roles)
  const [recruitedCrew, setRecruitedCrew] = useState<Partial<Record<CrewRole, PirateCharacter>>>({
    Captain: ALL_CHARACTERS.find((c) => c.id === 'luffy') || ALL_CHARACTERS[0],
    'First Mate': ALL_CHARACTERS.find((c) => c.id === 'zoro'),
    Navigator: ALL_CHARACTERS.find((c) => c.id === 'nami'),
    'Master Chef': ALL_CHARACTERS.find((c) => c.id === 'sanji'),
  });

  // Recruiter modal state
  const [selectingRole, setSelectingRole] = useState<CrewRole | null>(null);
  const [recruiterSearch, setRecruiterSearch] = useState('');
  const [recruiterFaction, setRecruiterFaction] = useState('all');

  // Step 3: Flagship State
  const [shipConfig, setShipConfig] = useState<ShipConfiguration>({
    name: 'Going Horizon',
    hullType: 'super-galleon',
    figurehead: 'lion-sun',
    woodType: 'Treasure Tree Adam',
    seastoneKeel: true,
    bubbleCoating: true,
    specialModules: ['Coup de Burst Air Cannon', 'Gaon Bow Cannon', 'Aquarium Bar & Galley'],
  });

  // Step 4: Voyage Simulator State
  const [simulationLogs, setSimulationLogs] = useState<string[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationResult, setSimulationResult] = useState<'success' | 'failure' | null>(null);

  // Sound FX synthesis (procedural audio)
  const playSound = (type: 'cannon' | 'cheer' | 'bell' | 'click') => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;

      if (type === 'bell') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.exponentialRampToValueAtTime(440, now + 0.8);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.8);
      } else if (type === 'cannon') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.exponentialRampToValueAtTime(25, now + 0.6);
        gain.gain.setValueAtTime(0.4, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.6);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.6);
      } else if (type === 'cheer') {
        [440, 554, 659].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now + idx * 0.1);
          gain.gain.setValueAtTime(0.2, now + idx * 0.1);
          gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.1 + 0.5);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.1);
          osc.stop(now + idx * 0.1 + 0.5);
        });
      }
    } catch {
      // Audio fallback
    }
  };

  // Calculations
  const crewMembers = Object.entries(recruitedCrew)
    .filter(([_, char]) => Boolean(char))
    .map(([role, char]) => ({ role: role as CrewRole, char: char! }));

  const totalBounty = crewMembers.reduce((sum, item) => sum + (item.char.bountyNum || 0), 0);

  const conquerorsCount = crewMembers.filter((m) =>
    m.char.haki.some((h) => h.toLowerCase().includes("conqueror"))
  ).length;

  const devilFruitsCount = crewMembers.filter((m) => Boolean(m.char.devilFruit)).length;

  const getFleetThreatTier = () => {
    if (totalBounty >= 10000000000) return { title: 'Pirate King Caliber (海賊王クラス)', color: '#ef4444' };
    if (totalBounty >= 5000000000) return { title: 'Four Emperors Fleet (四皇艦隊)', color: '#f59e0b' };
    if (totalBounty >= 1500000000) return { title: 'Warlords of the Sea Caliber (王下七武海格)', color: '#a855f7' };
    if (totalBounty >= 300000000) return { title: 'Supernova Alliance (最悪の世代・超新星)', color: '#06b6d4' };
    return { title: 'East Blue Rookies (新鋭ルーキー)', color: '#10b981' };
  };

  const handleRandomizeCrewName = () => {
    const random = RANDOM_CREW_NAMES[Math.floor(Math.random() * RANDOM_CREW_NAMES.length)];
    setCrewName(random);
  };

  const handleRandomizeShipName = () => {
    const random = RANDOM_SHIP_NAMES[Math.floor(Math.random() * RANDOM_SHIP_NAMES.length)];
    setShipConfig((prev) => ({ ...prev, name: random }));
  };

  const handleSelectCharacterForRole = (char: PirateCharacter) => {
    if (!selectingRole) return;
    setRecruitedCrew((prev) => ({
      ...prev,
      [selectingRole]: char,
    }));
    setSelectingRole(null);
    playSound('click');
  };

  const handleRemoveRole = (role: CrewRole) => {
    setRecruitedCrew((prev) => {
      const copy = { ...prev };
      delete copy[role];
      return copy;
    });
  };

  // Grand Line Voyage Simulator Execution
  const handleStartVoyageSimulation = () => {
    setIsSimulating(true);
    setSimulationLogs([]);
    setSimulationResult(null);
    playSound('bell');

    const logs: string[] = [];
    const addLog = (msg: string) => {
      logs.push(msg);
      setSimulationLogs([...logs]);
    };

    setTimeout(() => {
      addLog(`⚓ Launching flagship [${shipConfig.name}] from Twin Capes into the Grand Line rapids!`);
      playSound('cannon');
    }, 600);

    setTimeout(() => {
      if (recruitedCrew.Navigator && recruitedCrew.Helmsman) {
        addLog(
          `🌊 SUCCESS: ${recruitedCrew.Navigator.name} and ${recruitedCrew.Helmsman.name} mastered the canal whirlpools! Succeeded without hull damage.`
        );
      } else {
        addLog(`⚠️ ROUGH WATERS: Lacking a dedicated Helmsman or Navigator! The ship scraped the granite cliffs of Reverse Mountain.`);
      }
    }, 1800);

    setTimeout(() => {
      if (shipConfig.seastoneKeel) {
        addLog(`🐉 CALM BELT TRANSIT: Seastone-coated keel disguised the flagship! Colossal Sea Kings passed overhead completely unaware.`);
      } else if (conquerorsCount > 0) {
        addLog(`⚡ SEA KING CLASH: Giant Sea Kings surfaced, but Captain ${recruitedCrew.Captain?.name} unleashed Conqueror's Haki to stun them!`);
        playSound('cannon');
      } else {
        addLog(`💥 HEAVY CANNONS: Broadside cannons repelled the sea monsters after a fierce brawl!`);
      }
    }, 3200);

    setTimeout(() => {
      if (shipConfig.specialModules.includes('Coup de Burst Air Cannon')) {
        addLog(`🚀 BUSTER CALL EVASION: Ambushed by 5 Marine Battleships! Activated Coup de Burst, launching the ship 1km through the clouds!`);
        playSound('cannon');
      } else {
        addLog(`⚔️ NAVAL ENGAGEMENT: First Mate ${recruitedCrew['First Mate']?.name || 'Vanguard'} slashed enemy cannonballs in mid-air.`);
      }
    }, 4600);

    setTimeout(() => {
      addLog(`🏆 NEW WORLD ARRIVAL: [${crewName}] arrived at Egghead Frontier with an allied total bounty of ฿${totalBounty.toLocaleString()}!`);
      setIsSimulating(false);
      setSimulationResult('success');
      playSound('cheer');
    }, 6000);
  };

  // Generate & Download Fleet Notice via HTML5 Canvas
  const handleDownloadNotice = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1000;
    canvas.height = 1400;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Aged Parchment Background
    ctx.fillStyle = '#f5e6c8';
    ctx.fillRect(0, 0, 1000, 1400);

    // Weathered Vignette & Paper Grain
    const grad = ctx.createRadialGradient(500, 700, 200, 500, 700, 700);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(1, 'rgba(120, 53, 15, 0.45)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1000, 1400);

    // Outer Navy Border
    ctx.strokeStyle = '#3e2723';
    ctx.lineWidth = 14;
    ctx.strokeRect(30, 30, 940, 1340);
    ctx.lineWidth = 3;
    ctx.strokeRect(45, 45, 910, 1310);

    // World Government Marine Seal Header
    ctx.fillStyle = '#1e3a8a';
    ctx.font = 'bold 32px serif';
    ctx.textAlign = 'center';
    ctx.fillText('MARINE HEADQUARTERS • GLOBAL EMPIRE NOTICE', 500, 95);

    // Headline: FLEET WANTED NOTICE
    ctx.fillStyle = '#1c1917';
    ctx.font = '900 76px serif';
    ctx.fillText('PIRATE FLEET NOTICE', 500, 175);

    // Crew Name Box
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(80, 210, 840, 80);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 42px sans-serif';
    ctx.fillText(crewName.toUpperCase(), 500, 268);

    // Flagship & Creed Box
    ctx.fillStyle = '#292524';
    ctx.font = 'bold 28px serif';
    ctx.fillText(`FLAGSHIP: ${shipConfig.name.toUpperCase()} (${shipConfig.hullType.toUpperCase()})`, 500, 335);

    ctx.fillStyle = '#44403c';
    ctx.font = 'italic 20px serif';
    ctx.fillText(`"${pirateCreed}"`, 500, 375);

    // Captain & Flag Graphic Area (Center Frame)
    ctx.strokeStyle = '#292524';
    ctx.lineWidth = 4;
    ctx.strokeRect(100, 410, 800, 420);
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(100, 410, 800, 420);

    // Jolly Roger / Captain Details inside frame
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 80px sans-serif';
    ctx.fillText('☠️', 500, 560);
    ctx.font = 'bold 36px sans-serif';
    ctx.fillText(crewName, 500, 640);
    ctx.fillStyle = '#f59e0b';
    ctx.font = '24px monospace';
    ctx.fillText(`CAPTAIN: ${recruitedCrew.Captain?.name.toUpperCase() || 'UNKNOWN'}`, 500, 690);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(`FIGUREHEAD: ${shipConfig.figurehead.toUpperCase()} • WOOD: ${shipConfig.woodType}`, 500, 730);

    // Recruited Crew Breakdown Roster
    ctx.fillStyle = '#1c1917';
    ctx.font = 'bold 24px monospace';
    ctx.textAlign = 'left';
    ctx.fillText('CONFIRMED CREW OFFICERS & ROLES:', 100, 875);

    let startY = 915;
    const halfLen = Math.ceil(crewMembers.length / 2);
    crewMembers.forEach((m, idx) => {
      const colX = idx < halfLen ? 100 : 540;
      const rowY = startY + (idx % halfLen) * 36;
      ctx.fillStyle = '#44403c';
      ctx.font = 'bold 20px monospace';
      ctx.fillText(`${m.role.toUpperCase()}:`, colX, rowY);
      ctx.fillStyle = '#1c1917';
      ctx.fillText(` ${m.char.name} (฿${m.char.bountyNum.toLocaleString()})`, colX + 160, rowY);
    });

    // Total Combined Bounty Strip
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(80, 1150, 840, 110);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('COMBINED FLEET BOUNTY (DEAD OR ALIVE)', 500, 1190);
    ctx.fillStyle = '#fef08a';
    ctx.font = '900 52px monospace';
    ctx.fillText(`฿ ${totalBounty.toLocaleString()} -`, 500, 1245);

    // Marine Fleet Admiral Stamp
    ctx.save();
    ctx.translate(820, 1310);
    ctx.rotate(-0.15);
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 6;
    ctx.strokeRect(-90, -40, 180, 80);
    ctx.fillStyle = '#dc2626';
    ctx.font = '900 24px serif';
    ctx.fillText('SAKAZUKI', 0, -8);
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText('ABSOLUTE JUSTICE', 0, 18);
    ctx.restore();

    // Trigger Download
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `${crewName.replace(/\s+/g, '_')}_Fleet_Notice.png`;
    link.href = dataUrl;
    link.click();
    playSound('bell');
  };

  const threatTier = getFleetThreatTier();

  return (
    <section className="space-y-8 pb-12">
      {/* Activity Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-stone-800 pb-5">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-500 via-orange-600 to-red-600 flex items-center justify-center text-stone-950 shadow-lg shadow-amber-950/60 font-black text-xl">
              🏴‍☠️
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-serif font-black tracking-tight text-stone-100 flex items-center gap-2">
                <span>Forge Your Own Pirate Fleet & Flagship</span>
              </h2>
              <p className="text-xs text-stone-400 mt-0.5">
                Assemble your canonical 10-officer dream crew, design your custom Adam-wood flagship, and test your fleet on the Grand Line!
              </p>
            </div>
          </div>
        </div>

        {/* Live Total Bounty Counter Badge */}
        <div className="p-3 rounded-2xl bg-stone-900/90 border border-amber-500/40 shadow-xl flex items-center gap-3">
          <div className="text-right">
            <span className="text-[10px] uppercase font-mono text-stone-400 block tracking-wider">
              Fleet Combined Bounty:
            </span>
            <span className="text-lg font-mono font-black text-amber-400">
              ฿{totalBounty.toLocaleString()}
            </span>
          </div>
          <div
            style={{ backgroundColor: `${threatTier.color}22`, borderColor: threatTier.color, color: threatTier.color }}
            className="px-2.5 py-1 rounded-xl text-[10px] font-mono font-bold border"
          >
            {threatTier.title}
          </div>
        </div>
      </div>

      {/* 4-Step Interactive Progress Tabs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 bg-stone-900/60 p-1.5 rounded-2xl border border-stone-800">
        {[
          { step: 1, title: '1. Jolly Roger & Creed', icon: '🏴‍☠️' },
          { step: 2, title: '2. Recruit Dream Crew', icon: '👑' },
          { step: 3, title: '3. Flagship Shipyard', icon: '⛵' },
          { step: 4, title: '4. Voyage & Notice', icon: '📜' },
        ].map((tab) => (
          <button
            key={tab.step}
            type="button"
            onClick={() => setActiveStep(tab.step as any)}
            className={`py-3 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 border ${
              activeStep === tab.step
                ? 'bg-amber-500 text-stone-950 border-amber-400 shadow-md shadow-amber-950/40'
                : 'bg-stone-950/60 text-stone-400 hover:text-stone-200 border-transparent hover:border-stone-800'
            }`}
          >
            <span>{tab.icon}</span>
            <span>{tab.title}</span>
          </button>
        ))}
      </div>

      {/* ================= STEP 1: JOLLY ROGER & CREED ================= */}
      {activeStep === 1 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            {/* Crew Name Input */}
            <div className="p-5 rounded-3xl bg-stone-900/70 border border-stone-800 space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold flex items-center gap-1.5">
                  <Skull className="w-3.5 h-3.5" />
                  <span>Pirate Crew / Fleet Name</span>
                </label>
                <button
                  type="button"
                  onClick={handleRandomizeCrewName}
                  className="px-2.5 py-1 rounded-xl text-[11px] font-mono bg-stone-800 hover:bg-stone-700 text-stone-200 transition flex items-center gap-1"
                >
                  <Dice5 className="w-3 h-3 text-amber-400" />
                  <span>Random Name</span>
                </button>
              </div>

              <input
                type="text"
                value={crewName}
                onChange={(e) => setCrewName(e.target.value)}
                placeholder="e.g. Crimson Horizon Pirates"
                className="w-full bg-stone-950 border border-stone-700 rounded-xl px-4 py-3 text-sm font-serif font-bold text-stone-100 focus:outline-none focus:border-amber-400"
              />
            </div>

            {/* Pirate Creed / Dream */}
            <div className="p-5 rounded-3xl bg-stone-900/70 border border-stone-800 space-y-3">
              <label className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold block">
                The Fleet's Pirate Creed & Inherited Will
              </label>

              <div className="space-y-2">
                {PIRATE_CREEDS.map((creed, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setPirateCreed(creed)}
                    className={`w-full text-left p-3 rounded-xl text-xs transition border ${
                      pirateCreed === creed
                        ? 'bg-amber-950/40 text-amber-200 border-amber-500/70 ring-1 ring-amber-500/30'
                        : 'bg-stone-950/60 text-stone-400 hover:text-stone-200 border-stone-800'
                    }`}
                  >
                    "{creed}"
                  </button>
                ))}
              </div>

              <input
                type="text"
                value={pirateCreed}
                onChange={(e) => setPirateCreed(e.target.value)}
                placeholder="Or write your custom pirate dream..."
                className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-200 focus:outline-none focus:border-amber-400"
              />
            </div>

            {/* Jolly Roger Customizer Options */}
            <div className="p-5 rounded-3xl bg-stone-900/70 border border-stone-800 space-y-4">
              <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold block">
                Jolly Roger Customization Elements
              </span>

              {/* Skull Style */}
              <div>
                <span className="text-[11px] font-mono text-stone-400 block mb-2">Skull Archetype:</span>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'straw-hat', label: 'Classic Straw' },
                    { id: 'demonic-horns', label: 'Beast Horns' },
                    { id: 'flaming', label: 'Flaming Fire' },
                    { id: 'jovial', label: 'Roger Grin' },
                    { id: 'cybernetic', label: 'Iron Cyborg' },
                    { id: 'crowned', label: 'Sovereign King' },
                  ].map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setJollyRoger({ ...jollyRoger, skullType: s.id as any })}
                      className={`py-2 px-3 rounded-xl text-xs font-mono transition border ${
                        jollyRoger.skullType === s.id
                          ? 'bg-amber-500 text-stone-950 border-amber-400 font-bold'
                          : 'bg-stone-950 text-stone-400 border-stone-800 hover:text-stone-200'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Cross Weapons */}
              <div>
                <span className="text-[11px] font-mono text-stone-400 block mb-2">Cross-Weapons Behind Skull:</span>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'crossed-bones', label: 'Crossed Bones' },
                    { id: 'cutlasses', label: 'Dual Cutlasses' },
                    { id: 'pistols', label: 'Flintlock Guns' },
                    { id: 'anchors', label: 'Twin Anchors' },
                    { id: 'lightning', label: 'Thunderbolts' },
                  ].map((w) => (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => setJollyRoger({ ...jollyRoger, weapons: w.id as any })}
                      className={`py-2 px-3 rounded-xl text-xs font-mono transition border ${
                        jollyRoger.weapons === w.id
                          ? 'bg-amber-500 text-stone-950 border-amber-400 font-bold'
                          : 'bg-stone-950 text-stone-400 border-stone-800 hover:text-stone-200'
                      }`}
                    >
                      {w.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Flag Cloth Color */}
              <div>
                <span className="text-[11px] font-mono text-stone-400 block mb-2">Flag Cloth Background:</span>
                <div className="flex items-center gap-3">
                  {[
                    { color: '#0a0a0a', label: 'Black' },
                    { color: '#7f1d1d', label: 'Crimson' },
                    { color: '#1e3a8a', label: 'Navy' },
                    { color: '#581c87', label: 'Purple' },
                    { color: '#064e3b', label: 'Emerald' },
                    { color: '#78350f', label: 'Ochre' },
                  ].map((c) => (
                    <button
                      key={c.color}
                      type="button"
                      onClick={() => setJollyRoger({ ...jollyRoger, clothColor: c.color })}
                      style={{ backgroundColor: c.color }}
                      className={`w-9 h-9 rounded-full border-2 transition ${
                        jollyRoger.clothColor === c.color ? 'border-amber-400 scale-110 shadow-lg shadow-amber-500/40 ring-2 ring-white/50' : 'border-stone-700'
                      }`}
                      title={c.label}
                    />
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setActiveStep(2)}
              className="w-full py-3.5 rounded-2xl text-xs font-bold text-stone-950 bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 hover:from-amber-300 hover:to-orange-400 transition shadow-lg shadow-amber-950/50 flex items-center justify-center gap-2"
            >
              <span>Next: Recruit Your Dream Crew</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Visual Jolly Roger Flag Preview (5 Cols) */}
          <div className="lg:col-span-5 space-y-4 sticky top-24">
            <div
              style={{ backgroundColor: jollyRoger.clothColor }}
              className="w-full aspect-[4/3] rounded-3xl border-4 border-amber-900/60 shadow-2xl p-8 flex flex-col items-center justify-center relative overflow-hidden text-center group"
            >
              {/* Flag Cloth Ripples Texture */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-black/30 pointer-events-none" />

              {/* Weapons Behind */}
              <div className="text-stone-300 text-7xl select-none mb-[-30px] opacity-80 filter drop-shadow">
                {jollyRoger.weapons === 'cutlasses' ? '⚔️' : jollyRoger.weapons === 'pistols' ? '🔫' : jollyRoger.weapons === 'anchors' ? '⚓' : jollyRoger.weapons === 'lightning' ? '⚡' : '🦴'}
              </div>

              {/* Main Skull */}
              <div className="text-8xl select-none relative z-10 filter drop-shadow-xl">
                {jollyRoger.skullType === 'crowned' ? '👑💀' : jollyRoger.skullType === 'flaming' ? '🔥💀' : '💀'}
              </div>

              {/* Fleet Name on Flag */}
              <div className="mt-4 relative z-10">
                <span className="font-serif font-black text-xl text-stone-100 tracking-wider uppercase block drop-shadow-md">
                  {crewName}
                </span>
                <span className="text-[11px] font-mono text-amber-400 uppercase tracking-widest block mt-0.5">
                  Grand Line Fleet
                </span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-stone-900/70 border border-stone-800 text-xs text-stone-400 space-y-1">
              <span className="font-bold text-stone-200 block">Jolly Roger Symbolism:</span>
              <p>Your flag will be hoisted on the main mast of your flagship and featured on World Government wanted notices.</p>
            </div>
          </div>
        </div>
      )}

      {/* ================= STEP 2: RECRUIT YOUR DREAM CREW ================= */}
      {activeStep === 2 && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-stone-900/50 p-4 rounded-2xl border border-stone-800">
            <div>
              <h3 className="text-lg font-serif font-bold text-stone-100">
                Assemble the 10 Elite Officers of {crewName}
              </h3>
              <p className="text-xs text-stone-400">
                Recruit canonical figures from across the Four Seas. Each fills a critical maritime role.
              </p>
            </div>

            <div className="flex items-center gap-3 text-xs font-mono">
              <span className="text-stone-400">
                Roster: <strong className="text-amber-400">{crewMembers.length} / 10 Filled</strong>
              </span>
              <span className="text-stone-600">|</span>
              <span className="text-stone-400">
                Conqueror's: <strong className="text-red-400">{conquerorsCount}</strong>
              </span>
            </div>
          </div>

          {/* 10 Role Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CREW_ROLES.map(({ role, icon, description }) => {
              const assigned = recruitedCrew[role];

              return (
                <div
                  key={role}
                  className={`p-4 rounded-3xl border transition flex flex-col justify-between space-y-3 ${
                    assigned
                      ? 'bg-gradient-to-b from-stone-900 to-stone-950 border-amber-500/50 shadow-lg shadow-amber-950/30'
                      : 'bg-stone-950/60 border-stone-800 border-dashed hover:border-stone-700'
                  }`}
                >
                  <div>
                    {/* Header with Role Title */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-amber-400">
                        <span>{icon}</span>
                        <span>{role}</span>
                      </div>
                      {assigned && (
                        <button
                          type="button"
                          onClick={() => handleRemoveRole(role)}
                          className="text-stone-500 hover:text-red-400 transition"
                          title="Remove from slot"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {/* Assigned Character Visual or Empty Slot */}
                    {assigned ? (
                      <div className="mt-3 space-y-2">
                        <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-stone-800 bg-stone-950">
                          <img
                            src={assigned.photoUrl}
                            alt={assigned.name}
                            className="w-full h-full object-cover object-top"
                            onError={(e) => {
                              const target = e.currentTarget;
                              if (!target.dataset.triedProxy && target.src.startsWith('http')) {
                                target.dataset.triedProxy = 'true';
                                target.src = `/api/image-proxy?url=${encodeURIComponent(assigned.photoUrl)}`;
                              }
                            }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent" />
                          <div className="absolute bottom-2 left-2 right-2">
                            <span className="text-xs font-bold text-stone-100 block leading-tight">
                              {assigned.name}
                            </span>
                            <span className="text-[10px] text-amber-400/90 font-mono block">
                              {assigned.bounty}
                            </span>
                          </div>
                        </div>

                        {assigned.devilFruit && (
                          <div className="text-[10px] text-purple-300 font-mono bg-purple-950/50 px-2 py-0.5 rounded border border-purple-800/40 truncate">
                            🍇 {assigned.devilFruit.name}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="mt-4 py-8 text-center space-y-2">
                        <div className="w-12 h-12 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-500 mx-auto">
                          <Plus className="w-5 h-5" />
                        </div>
                        <p className="text-[10px] text-stone-500 px-2 leading-tight">
                          {description}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Action Button: Recruit or Change */}
                  <button
                    type="button"
                    onClick={() => {
                      setSelectingRole(role);
                      setRecruiterSearch('');
                    }}
                    className={`w-full py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                      assigned
                        ? 'bg-stone-800 text-stone-200 hover:bg-stone-700'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30'
                    }`}
                  >
                    <Plus className="w-3 h-3" />
                    <span>{assigned ? 'Change Officer' : `Recruit ${role}`}</span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-4">
            <button
              type="button"
              onClick={() => setActiveStep(1)}
              className="px-5 py-2.5 rounded-xl text-xs font-semibold text-stone-300 bg-stone-900 hover:bg-stone-800 border border-stone-800 transition"
            >
              Back to Flag & Creed
            </button>

            <button
              type="button"
              onClick={() => setActiveStep(3)}
              className="px-6 py-2.5 rounded-xl text-xs font-bold text-stone-950 bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 hover:from-amber-300 transition flex items-center gap-2 shadow-lg shadow-amber-950/50"
            >
              <span>Next: Build Your Pirate Flagship</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ================= STEP 3: FLAGSHIP SHIPYARD ================= */}
      {activeStep === 3 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            {/* Ship Name */}
            <div className="p-5 rounded-3xl bg-stone-900/70 border border-stone-800 space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold flex items-center gap-1.5">
                  <Ship className="w-3.5 h-3.5" />
                  <span>Flagship Name</span>
                </label>
                <button
                  type="button"
                  onClick={handleRandomizeShipName}
                  className="px-2.5 py-1 rounded-xl text-[11px] font-mono bg-stone-800 hover:bg-stone-700 text-stone-200 transition flex items-center gap-1"
                >
                  <Dice5 className="w-3 h-3 text-amber-400" />
                  <span>Random Ship Name</span>
                </button>
              </div>

              <input
                type="text"
                value={shipConfig.name}
                onChange={(e) => setShipConfig({ ...shipConfig, name: e.target.value })}
                placeholder="e.g. Going Horizon"
                className="w-full bg-stone-950 border border-stone-700 rounded-xl px-4 py-3 text-sm font-serif font-bold text-stone-100 focus:outline-none focus:border-amber-400"
              />
            </div>

            {/* Vessel Class / Hull Archetype */}
            <div className="p-5 rounded-3xl bg-stone-900/70 border border-stone-800 space-y-3">
              <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold block">
                Vessel Class & Naval Architecture
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  {
                    id: 'super-galleon',
                    name: 'Super Galleon Dreadnought',
                    desc: 'Triple-decker flagship with 40 heavy broadside cannons.',
                  },
                  {
                    id: 'fast-caravel',
                    name: 'Fast Caravel / Sloop',
                    desc: 'Agile shallow-draft runner built for storm evasion (Merry style).',
                  },
                  {
                    id: 'submersible',
                    name: 'Submersible Cruiser',
                    desc: 'Deep-diving hull capable of reaching 10,000m undersea (Polar Tang style).',
                  },
                  {
                    id: 'paddle-ironclad',
                    name: 'Paddle-Wheel Ironclad',
                    desc: 'Paddle wheels and Coup de Burst jump engines (Thousand Sunny style).',
                  },
                ].map((hull) => (
                  <button
                    key={hull.id}
                    type="button"
                    onClick={() => setShipConfig({ ...shipConfig, hullType: hull.id as any })}
                    className={`p-3.5 rounded-2xl text-left transition border ${
                      shipConfig.hullType === hull.id
                        ? 'bg-amber-950/40 text-stone-100 border-amber-500 shadow-md ring-1 ring-amber-500/30'
                        : 'bg-stone-950/60 text-stone-400 hover:text-stone-200 border-stone-800'
                    }`}
                  >
                    <span className="font-bold text-xs block text-stone-100">{hull.name}</span>
                    <span className="text-[11px] text-stone-400 block mt-1 leading-snug">{hull.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Figurehead Selection */}
            <div className="p-5 rounded-3xl bg-stone-900/70 border border-stone-800 space-y-3">
              <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold block">
                Figurehead Carving
              </span>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'lion-sun', label: 'Roaring Lion', icon: '🦁' },
                  { id: 'ram-merry', label: 'Horned Ram', icon: '🐏' },
                  { id: 'dragon', label: 'Wano Dragon', icon: '🐉' },
                  { id: 'whale', label: 'Island Whale', icon: '🐋' },
                  { id: 'phoenix', label: 'Blue Phoenix', icon: '🦅' },
                  { id: 'skull', label: 'Golden Skull', icon: '💀' },
                  { id: 'kraken', label: 'Abyssal Kraken', icon: '🐙' },
                ].map((fig) => (
                  <button
                    key={fig.id}
                    type="button"
                    onClick={() => setShipConfig({ ...shipConfig, figurehead: fig.id as any })}
                    className={`p-2.5 rounded-xl text-xs font-mono transition flex items-center gap-2 border ${
                      shipConfig.figurehead === fig.id
                        ? 'bg-amber-500 text-stone-950 border-amber-400 font-bold'
                        : 'bg-stone-950 text-stone-400 border-stone-800 hover:text-stone-200'
                    }`}
                  >
                    <span>{fig.icon}</span>
                    <span>{fig.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Hull Coatings & Special Enhancements */}
            <div className="p-5 rounded-3xl bg-stone-900/70 border border-stone-800 space-y-3">
              <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold block">
                Hull Materials & Special Grand Line Equipment
              </span>

              <div className="space-y-2">
                <label className="flex items-center justify-between p-3 rounded-xl bg-stone-950 border border-stone-800 cursor-pointer">
                  <div className="pr-4">
                    <span className="text-xs font-bold text-stone-200 block">Treasure Tree Adam Construction</span>
                    <span className="text-[11px] text-stone-400">The indestructible mythical wood used for the Oro Jackson and Thousand Sunny.</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={true}
                    readOnly
                    className="w-4 h-4 rounded text-amber-500 focus:ring-amber-400"
                  />
                </label>

                <label className="flex items-center justify-between p-3 rounded-xl bg-stone-950 border border-stone-800 cursor-pointer">
                  <div className="pr-4">
                    <span className="text-xs font-bold text-stone-200 block">Seastone-Coated Keel</span>
                    <span className="text-[11px] text-stone-400">Allows undetected passage directly through the Calm Belt Sea Kings.</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={shipConfig.seastoneKeel}
                    onChange={(e) => setShipConfig({ ...shipConfig, seastoneKeel: e.target.checked })}
                    className="w-4 h-4 rounded text-amber-500 focus:ring-amber-400"
                  />
                </label>

                <label className="flex items-center justify-between p-3 rounded-xl bg-stone-950 border border-stone-800 cursor-pointer">
                  <div className="pr-4">
                    <span className="text-xs font-bold text-stone-200 block">Yarukiman Mangrove Bubble Coating</span>
                    <span className="text-[11px] text-stone-400">Enables deep diving 10,000 meters beneath the sea to Fish-Man Island.</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={shipConfig.bubbleCoating}
                    onChange={(e) => setShipConfig({ ...shipConfig, bubbleCoating: e.target.checked })}
                    className="w-4 h-4 rounded text-amber-500 focus:ring-amber-400"
                  />
                </label>
              </div>
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setActiveStep(2)}
                className="px-5 py-2.5 rounded-xl text-xs font-semibold text-stone-300 bg-stone-900 hover:bg-stone-800 border border-stone-800 transition"
              >
                Back to Crew Roster
              </button>

              <button
                type="button"
                onClick={() => setActiveStep(4)}
                className="px-6 py-2.5 rounded-xl text-xs font-bold text-stone-950 bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 hover:from-amber-300 transition flex items-center gap-2 shadow-lg shadow-amber-950/50"
              >
                <span>Next: Inspect & Test on Grand Line</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Interactive Visual Ship Blueprint Preview (5 Cols) */}
          <div className="lg:col-span-5 space-y-4 sticky top-24">
            <div className="w-full rounded-3xl bg-gradient-to-b from-[#09152b] to-[#040914] border-2 border-amber-900/50 p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-blue-900/40 pb-3">
                <span className="text-xs font-mono text-blue-300 uppercase tracking-wider font-bold flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-blue-400" />
                  <span>Flagship Architectural Spec</span>
                </span>
                <span className="text-[11px] font-mono text-amber-400 font-bold">{shipConfig.name}</span>
              </div>

              {/* Graphic Blueprint Preview */}
              <div className="relative aspect-[4/3] rounded-2xl bg-[#020617] border border-blue-900/60 p-4 flex flex-col items-center justify-center overflow-hidden">
                {/* Sea Waves Background */}
                <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-blue-950/80 to-transparent pointer-events-none" />

                {/* Main Mast & Sails with Custom Jolly Roger */}
                <div className="flex flex-col items-center relative z-10">
                  {/* Sail Cloth with Painted Jolly Roger */}
                  <div
                    style={{ backgroundColor: jollyRoger.clothColor }}
                    className="w-40 h-28 rounded-xl border border-stone-700 shadow-xl flex flex-col items-center justify-center p-2 mb-2"
                  >
                    <span className="text-4xl">☠️</span>
                    <span className="text-[9px] font-serif font-black text-stone-100 uppercase tracking-wider mt-1 truncate max-w-[130px]">
                      {crewName}
                    </span>
                  </div>

                  {/* Ship Hull Shape */}
                  <div className="relative w-56 h-12 bg-gradient-to-r from-amber-900 via-amber-800 to-amber-900 rounded-b-3xl border-t-2 border-amber-600 shadow-2xl flex items-center justify-between px-4">
                    {/* Figurehead */}
                    <div className="text-2xl -ml-6 -mt-4 filter drop-shadow">
                      {shipConfig.figurehead === 'lion-sun'
                        ? '🦁'
                        : shipConfig.figurehead === 'ram-merry'
                        ? '🐏'
                        : shipConfig.figurehead === 'dragon'
                        ? '🐉'
                        : shipConfig.figurehead === 'whale'
                        ? '🐋'
                        : shipConfig.figurehead === 'phoenix'
                        ? '🦅'
                        : '💀'}
                    </div>

                    {/* Miniature Recruited Crew Avatars on Deck */}
                    <div className="flex items-center -space-x-1.5 overflow-hidden max-w-[150px]">
                      {crewMembers.slice(0, 6).map((m) => (
                        <img
                          key={m.role}
                          src={m.char.photoUrl}
                          alt={m.char.name}
                          className="w-5 h-5 rounded-full object-cover border border-amber-300 shadow"
                          title={`${m.role}: ${m.char.name}`}
                          onError={(e) => {
                            const target = e.currentTarget;
                            if (!target.dataset.triedProxy && target.src.startsWith('http')) {
                              target.dataset.triedProxy = 'true';
                              target.src = `/api/image-proxy?url=${encodeURIComponent(m.char.photoUrl)}`;
                            }
                          }}
                        />
                      ))}
                    </div>

                    <div className="text-[10px] font-mono text-amber-300 font-bold -mr-2">
                      ⚓
                    </div>
                  </div>
                </div>

                {/* Submarine Water Coating Bubbles */}
                {shipConfig.bubbleCoating && (
                  <div className="absolute inset-4 rounded-3xl border-2 border-cyan-400/40 pointer-events-none animate-pulse" />
                )}
              </div>

              {/* Specifications List */}
              <div className="text-xs space-y-1.5 font-mono text-[11px] text-stone-300 bg-stone-950/70 p-3.5 rounded-2xl border border-stone-800">
                <div>Class: <span className="text-stone-100 font-bold">{shipConfig.hullType.toUpperCase()}</span></div>
                <div>Timber: <span className="text-stone-100 font-bold">{shipConfig.woodType}</span></div>
                <div>Calm Belt Passage: <span className={shipConfig.seastoneKeel ? 'text-emerald-400 font-bold' : 'text-stone-500'}>{shipConfig.seastoneKeel ? 'Seastone Cloaked' : 'Standard'}</span></div>
                <div>Deep Diving: <span className={shipConfig.bubbleCoating ? 'text-cyan-400 font-bold' : 'text-stone-500'}>{shipConfig.bubbleCoating ? '10,000m Rated' : 'Surface Only'}</span></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= STEP 4: VOYAGE SIMULATOR & FLEET WANTED NOTICE ================= */}
      {activeStep === 4 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Grand Line Voyage Simulator Console (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 rounded-3xl bg-stone-900/80 border border-stone-800 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xl">🌊</span>
                  <div>
                    <h3 className="text-lg font-serif font-bold text-stone-100">
                      Grand Line Voyage Simulator
                    </h3>
                    <p className="text-xs text-stone-400">
                      Test your custom fleet through the 4 perilous Grand Line trials!
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={isSimulating}
                  onClick={handleStartVoyageSimulation}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-stone-950 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 disabled:opacity-50 transition flex items-center gap-2 shadow-lg shadow-amber-950/50"
                >
                  <Play className="w-3.5 h-3.5 fill-stone-950" />
                  <span>{isSimulating ? 'Sailing...' : 'Launch Voyage'}</span>
                </button>
              </div>

              {/* Terminal Simulation Log Window */}
              <div className="h-64 rounded-2xl bg-stone-950 border border-stone-800/80 p-4 font-mono text-xs overflow-y-auto space-y-2">
                {simulationLogs.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-stone-500 text-center">
                    <Ship className="w-8 h-8 mb-2 stroke-[1.5] text-stone-600" />
                    <span>Press "Launch Voyage" to test [${shipConfig.name}] and its ${crewMembers.length} officers.</span>
                  </div>
                ) : (
                  simulationLogs.map((log, idx) => (
                    <div key={idx} className="animate-fadeIn leading-relaxed text-stone-300">
                      {log}
                    </div>
                  ))
                )}
              </div>

              {simulationResult === 'success' && (
                <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/50 text-emerald-200 text-xs flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Voyage Completed! Your crew demonstrated supreme Grand Line mastery.</span>
                  </div>
                  <span className="font-mono font-bold text-amber-400">Allied Victory</span>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleDownloadNotice}
                className="px-6 py-3.5 rounded-2xl text-xs font-bold text-stone-950 bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 hover:from-amber-300 transition shadow-xl shadow-amber-950/60 flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Download Official Navy Fleet Notice (PNG)</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveStep(2)}
                className="px-4 py-3.5 rounded-2xl text-xs font-semibold text-stone-300 bg-stone-900 hover:bg-stone-800 border border-stone-800 transition"
              >
                Reconfigure Officers
              </button>
            </div>
          </div>

          {/* Wanted Fleet Commission Card (5 Cols) */}
          <div className="lg:col-span-5 space-y-4 sticky top-24">
            <div className="rounded-3xl bg-[#f5e6c8] text-stone-950 p-6 shadow-2xl border-4 border-[#3e2723] space-y-4">
              <div className="text-center border-b-2 border-stone-900 pb-2">
                <span className="text-[10px] font-serif font-black tracking-widest text-blue-900 uppercase block">
                  World Government Marine Headquarters
                </span>
                <h4 className="text-2xl font-serif font-black tracking-tight text-stone-950 uppercase mt-0.5">
                  FLEET COMMISSION NOTICE
                </h4>
              </div>

              {/* Fleet Title */}
              <div className="bg-red-800 text-white py-2 px-3 text-center rounded-lg">
                <span className="text-base font-black tracking-wide font-sans uppercase">
                  {crewName}
                </span>
              </div>

              {/* Ship & Captain Details */}
              <div className="text-xs font-mono space-y-1 border-b border-stone-800/20 pb-3">
                <div>Flagship: <strong>{shipConfig.name}</strong> ({shipConfig.hullType})</div>
                <div>Figurehead: <strong>{shipConfig.figurehead}</strong></div>
                <div>Captain: <strong>{recruitedCrew.Captain?.name || 'Unassigned'}</strong></div>
              </div>

              {/* Crew Mini Table */}
              <div className="space-y-1 text-[11px] font-mono">
                <span className="font-bold uppercase text-stone-700 block">Recruited Officers ({crewMembers.length}/10):</span>
                <div className="grid grid-cols-2 gap-x-2 gap-y-1">
                  {crewMembers.map((m) => (
                    <div key={m.role} className="truncate">
                      <span className="text-stone-600">{m.role}:</span> <strong>{m.char.name}</strong>
                    </div>
                  ))}
                </div>
              </div>

              {/* Total Bounty Strip */}
              <div className="bg-stone-950 text-amber-300 p-3 rounded-xl text-center shadow-inner">
                <span className="text-[10px] font-mono text-stone-400 block tracking-wider uppercase">
                  Combined Fleet Bounty
                </span>
                <span className="text-2xl font-mono font-black">
                  ฿{totalBounty.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= RECRUITER MODAL (Canonical Character Picker) ================= */}
      {selectingRole && (
        <div className="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-stone-900 border border-stone-800 w-full max-w-4xl rounded-3xl p-6 shadow-2xl space-y-4 max-h-[85vh] flex flex-col">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-stone-800 pb-3 flex-shrink-0">
              <div className="flex items-center gap-2">
                <span className="text-xl">👑</span>
                <h3 className="text-lg font-serif font-bold text-stone-100">
                  Recruit Officer for {selectingRole}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectingRole(null)}
                className="p-1 rounded-lg text-stone-400 hover:text-stone-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={recruiterSearch}
                  onChange={(e) => setRecruiterSearch(e.target.value)}
                  placeholder="Search by character name, Devil Fruit, or epithet..."
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl pl-9 pr-3 py-2 text-xs text-stone-200 focus:outline-none focus:border-amber-400"
                />
              </div>

              <select
                value={recruiterFaction}
                onChange={(e) => setRecruiterFaction(e.target.value)}
                className="bg-stone-950 border border-stone-800 rounded-xl px-3 py-2 text-xs text-stone-300 focus:outline-none"
              >
                <option value="all">All Organizations ({ALL_CHARACTERS.length})</option>
                <option value="pirates">Pirates</option>
                <option value="marines">Marines & SWORD</option>
                <option value="revolution">Revolutionaries</option>
                <option value="allies">Wano & Grand Fleet</option>
                <option value="world-government">World Government</option>
              </select>
            </div>

            {/* Characters Grid */}
            <div className="flex-1 overflow-y-auto pr-1 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {ALL_CHARACTERS.filter((c) => {
                const query = recruiterSearch.toLowerCase().trim();
                const matchesSearch =
                  !query ||
                  c.name.toLowerCase().includes(query) ||
                  c.epithet.toLowerCase().includes(query) ||
                  (c.devilFruit?.name || '').toLowerCase().includes(query);

                const matchesFaction =
                  recruiterFaction === 'all' || c.organizationCategory === recruiterFaction;

                return matchesSearch && matchesFaction;
              }).map((char) => (
                <div
                  key={char.id}
                  onClick={() => handleSelectCharacterForRole(char)}
                  className="p-2.5 rounded-2xl bg-stone-950/70 border border-stone-800 hover:border-amber-400 cursor-pointer transition group flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="aspect-[3/4] rounded-xl overflow-hidden bg-stone-900 border border-stone-800 relative">
                      <img
                        src={char.photoUrl}
                        alt={char.name}
                        loading="lazy"
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform"
                        onError={(e) => {
                          const target = e.currentTarget;
                          if (!target.dataset.triedProxy && target.src.startsWith('http')) {
                            target.dataset.triedProxy = 'true';
                            target.src = `/api/image-proxy?url=${encodeURIComponent(char.photoUrl)}`;
                          }
                        }}
                      />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-stone-200 block truncate group-hover:text-amber-400">
                        {char.name}
                      </span>
                      <span className="text-[10px] text-stone-500 font-serif italic block truncate">
                        {char.epithet}
                      </span>
                    </div>
                  </div>

                  <div className="mt-2 pt-2 border-t border-stone-800/60 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-amber-400 font-bold">
                      {char.bounty}
                    </span>
                    <button
                      type="button"
                      className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 group-hover:bg-amber-500 group-hover:text-stone-950 transition"
                    >
                      Assign
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

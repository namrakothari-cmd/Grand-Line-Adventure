import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  ShieldAlert,
  Flame,
  Volume2,
  VolumeX,
  RotateCcw,
  Play,
  Pause,
  Crosshair,
  Radio,
  Anchor,
  Compass,
  Ship,
  Skull,
  AlertTriangle,
  ChevronRight,
  Info,
  Maximize2,
  Layers,
  Sparkles,
  Check,
  X,
  Target,
  Plus,
  Trash2,
  HelpCircle,
  Eye,
  Sliders,
  Wind
} from 'lucide-react';
import { ALL_CHARACTERS } from '../../data/onePieceData';

// Warship class definitions
export interface WarshipClass {
  id: string;
  name: string;
  kanji: string;
  description: string;
  firepower: number;
  caliber: string;
  fireIntervalMs: number;
  crewComplement: number;
  icon: string;
  color: string;
  tier: 'Flagship' | 'Heavy Battleship' | 'Dreadnought' | 'Super Dreadnought' | 'Support Vessel';
}

export const WARSHIP_CLASSES: WarshipClass[] = [
  {
    id: 'vice-admiral-flagship',
    name: 'Vice Admiral Heavy Flagship',
    kanji: '中将専用大型軍艦',
    description: 'Supreme command warship equipped with Seastone hull-plating to sail Calm Belt waters. Fitted with quadruple heavy-caliber naval cannons.',
    firepower: 240,
    caliber: '406mm Heavy Triple Batteries',
    fireIntervalMs: 550,
    crewComplement: 1200,
    icon: '⚓',
    color: '#3b82f6',
    tier: 'Flagship',
  },
  {
    id: 'standard-battleship',
    name: 'Standard Marine Battleship',
    kanji: '海軍標準軍艦',
    description: 'The backbone of World Government naval deterrence. Features dual broadside cannon decks carrying 80 heavy artillery pieces.',
    firepower: 160,
    caliber: '280mm Twin Naval Cannons',
    fireIntervalMs: 700,
    crewComplement: 800,
    icon: '🚢',
    color: '#0ea5e9',
    tier: 'Heavy Battleship',
  },
  {
    id: 'giant-dreadnought',
    name: 'Giant Squad Siege Dreadnought',
    kanji: '巨人部隊超大型艦',
    description: 'Reinforced ultra-heavy hull built to transport Vice Admiral Giants (John Giant, Ronse, Lacroix). Equipped with coastal-demolition mortars.',
    firepower: 320,
    caliber: '520mm Coastal Siege Mortars',
    fireIntervalMs: 950,
    crewComplement: 1500,
    icon: '🛡️',
    color: '#f59e0b',
    tier: 'Dreadnought',
  },
  {
    id: 'admiral-sovereign',
    name: 'Admiral Sovereign Flagship',
    kanji: '大将専用旗艦',
    description: 'Direct vessel of the Three Marine Admirals. Emblazoned with golden naval eagle figurehead and supreme long-range armor-piercing ordnance.',
    firepower: 450,
    caliber: '600mm Sovereign Buster Cannons',
    fireIntervalMs: 450,
    crewComplement: 2000,
    icon: '⭐',
    color: '#ef4444',
    tier: 'Super Dreadnought',
  },
  {
    id: 'pacifista-escort',
    name: 'Pacifista Escort Support Vessel',
    kanji: 'パシフィスタ護衛艦',
    description: 'Special science division cruiser modified with automated targeting arrays and frontline laser fire suppression.',
    firepower: 280,
    caliber: 'Rapid Heavy Laser Artillery',
    fireIntervalMs: 380,
    crewComplement: 400,
    icon: '⚡',
    color: '#10b981',
    tier: 'Support Vessel',
  },
];

export interface PlacedWarship {
  id: string;
  classId: string;
  name: string;
  x: number; // 0 - 100% on tactical grid
  y: number; // 0 - 100% on tactical grid
  heading: number; // 0 - 360 degrees
  commanderName: string;
  commanderRank: string;
  shotsFired: number;
  lastFiredAt: number;
  isRecoloring?: boolean;
}

export interface TargetIsland {
  id: string;
  name: string;
  japaneseName: string;
  sea: string;
  maxIntegrity: number;
  currentIntegrity: number;
  coordinates: string;
  historicalIncident: string;
  description: string;
  islandGraphic: 'enies-lobby' | 'ohara' | 'egghead' | 'god-valley' | 'hachinosu' | 'sabaody';
  themeColor: string;
}

export const TARGET_ISLANDS: TargetIsland[] = [
  {
    id: 'enies-lobby',
    name: 'Judicial Island Enies Lobby',
    japaneseName: 'エニエス・ロビー (司法の島)',
    sea: 'Paradise (First Half of Grand Line)',
    maxIntegrity: 10000,
    currentIntegrity: 10000,
    coordinates: 'Grid PAR-08 • Tarai Current Apex',
    historicalIncident: 'CP9 Spandam accidentally pressed the Golden Den Den Mushi given by Admiral Aokiji, completely eradicating the Island of No Night.',
    description: 'A daytime fortress hovering above an endless ocean abyss with the Tower of Justice, Courthouse, and the colossal Gates of Justice.',
    islandGraphic: 'enies-lobby',
    themeColor: '#38bdf8',
  },
  {
    id: 'ohara',
    name: 'Ohara (Tree of Knowledge)',
    japaneseName: 'オハラ (全知の樹)',
    sea: 'West Blue',
    maxIntegrity: 8000,
    currentIntegrity: 8000,
    coordinates: 'Grid WB-04 • West Blue Archeology Hub',
    historicalIncident: '22 years ago, Spandine triggered the Buster Call under Fleet Admiral Sengoku to purge the archeologists studying the Void Century Poneglyphs.',
    description: 'Home to the 5,000-year-old Tree of Knowledge and the greatest historical library in human history, incinerated into ash.',
    islandGraphic: 'ohara',
    themeColor: '#22c55e',
  },
  {
    id: 'egghead',
    name: 'Future Island Egghead (Labophase)',
    japaneseName: 'エッグヘッド (未来島)',
    sea: 'New World (Shinsekai)',
    maxIntegrity: 15000,
    currentIntegrity: 15000,
    coordinates: 'Grid NW-19 • Vegapunk Territory',
    historicalIncident: '100 Marine warships including 9 Vice Admirals, Admiral Kizaru, and Saint Jaygarcia Saturn initiated a catastrophic siege to execute Dr. Vegapunk.',
    description: '500 years in the future: Punk Records gigantic egg dome, Fabriophase cybernetic factories, and cloud bubble defense barriers.',
    islandGraphic: 'egghead',
    themeColor: '#ec4899',
  },
  {
    id: 'god-valley',
    name: 'God Valley (Erased from Maps)',
    japaneseName: 'ゴッドバレー (地図から消えた島)',
    sea: 'West Blue',
    maxIntegrity: 12000,
    currentIntegrity: 12000,
    coordinates: 'Grid WB-00 • Purged Records',
    historicalIncident: '38 years ago, the Rocks Pirates clashed with Gol D. Roger and Vice Admiral Garp. Following the battle, the island was eradicated without a trace.',
    description: 'A sovereign island once chosen for the Celestial Dragons’ hunting games, completely erased from all World Government marine charts.',
    islandGraphic: 'god-valley',
    themeColor: '#a855f7',
  },
  {
    id: 'hachinosu',
    name: 'Pirate Island Hachinosu (Beehive)',
    japaneseName: '海賊島ハチノス',
    sea: 'New World',
    maxIntegrity: 14000,
    currentIntegrity: 14000,
    coordinates: 'Grid NW-07 • Blackbeard Stronghold',
    historicalIncident: 'Vice Admiral Monkey D. Garp led SWORD forces in a daring raid against Emperor Marshall D. Teach’s pirate kingdom with Galaxy Impact.',
    description: 'The infamous pirate refuge with the colossal carved skull mountain and treasure vaults.',
    islandGraphic: 'hachinosu',
    themeColor: '#f97316',
  },
  {
    id: 'sabaody',
    name: 'Sabaody Archipelago (Grove 1-79)',
    japaneseName: 'シャボンディ諸島',
    sea: 'Paradise / Red Line Threshold',
    maxIntegrity: 9000,
    currentIntegrity: 9000,
    coordinates: 'Grid PAR-15 • Yarukiman Mangroves',
    historicalIncident: 'Luffy struck World Noble Saint Charlos, summoning Admiral Kizaru, Sentomaru, and Pacifista squads to Grove 1.',
    description: '79 gigantic Yarukiman Mangrove trees with resin bubble domes, theme parks, human auction houses, and naval docks.',
    islandGraphic: 'sabaody',
    themeColor: '#14b8a6',
  },
];

export interface Projectile {
  id: string;
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
  targetX: number;
  targetY: number;
  progress: number; // 0 to 1
  speed: number;
  arcHeight: number;
  color: string;
  size: number;
  damage: number;
}

export interface ImpactExplosion {
  id: string;
  x: number;
  y: number;
  scale: number;
  type: 'flame' | 'shockwave' | 'flash' | 'crater';
  color: string;
  createdAt: number;
  durationMs: number;
}

interface BusterCallSimulationProps {
  onNavigateToMap?: () => void;
}

export const BusterCallSimulation: React.FC<BusterCallSimulationProps> = ({ onNavigateToMap }) => {
  // Target Island Selection
  const [targetIsland, setTargetIsland] = useState<TargetIsland>(TARGET_ISLANDS[0]);
  const [islandIntegrity, setIslandIntegrity] = useState<number>(TARGET_ISLANDS[0].maxIntegrity);

  // Placed Warships on the Tactical Map
  const [placedShips, setPlacedShips] = useState<PlacedWarship[]>([]);
  const [selectedShipId, setSelectedShipId] = useState<string | null>(null);
  const [selectedClassToPlace, setSelectedClassToPlace] = useState<string>('vice-admiral-flagship');

  // Simulation & Bombardment State
  const [isBombarding, setIsBombarding] = useState<boolean>(false);
  const [isLatchingOpen, setIsLatchingOpen] = useState<boolean>(false); // Golden Den Den Mushi cover
  const [goldenSnailPressed, setGoldenSnailPressed] = useState<boolean>(false);
  const [bombardmentIntensity, setBombardmentIntensity] = useState<'standard' | 'heavy' | 'annihilation'>('heavy');
  const [audioMuted, setAudioMuted] = useState<boolean>(false);
  const [radarSweepAngle, setRadarSweepAngle] = useState<number>(0);
  const [screenShake, setScreenShake] = useState<number>(0);

  // Telemetry & Stats
  const [totalShellsFired, setTotalShellsFired] = useState<number>(0);
  const [totalHitsLanded, setTotalHitsLanded] = useState<number>(0);
  const [elapsedBombardmentSeconds, setElapsedBombardmentSeconds] = useState<number>(0);
  const [combatLogs, setCombatLogs] = useState<{ id: string; time: string; text: string; type: 'warn' | 'alert' | 'hit' | 'info' }[]>([]);
  const [showLoreModal, setShowLoreModal] = useState<boolean>(false);
  const [showFormationsMenu, setShowFormationsMenu] = useState<boolean>(false);

  // Active Projectiles & Explosions for Canvas / Animation
  const projectilesRef = useRef<Projectile[]>([]);
  const explosionsRef = useRef<ImpactExplosion[]>([]);
  const [renderTrigger, setRenderTrigger] = useState<number>(0);

  const tacticalGridRef = useRef<HTMLDivElement>(null);
  const draggingShipId = useRef<string | null>(null);

  // Web Audio Synthesizer for Naval Artillery Booms & Transponder Snail
  const playTacticalSound = useCallback((type: 'den-den' | 'alarm' | 'cannon' | 'explosion' | 'click') => {
    if (audioMuted) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;

      if (type === 'den-den') {
        // "Puru-puru-puru" transponder snail golden chime
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(740, now);
        osc.frequency.setValueAtTime(880, now + 0.1);
        osc.frequency.setValueAtTime(740, now + 0.22);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.35);
      } else if (type === 'alarm') {
        // High-low tactical red alert siren
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(850, now);
        osc.frequency.exponentialRampToValueAtTime(450, now + 0.45);
        gain.gain.setValueAtTime(0.25, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.45);
      } else if (type === 'cannon') {
        // Deep naval cannon boom
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(160, now);
        osc.frequency.exponentialRampToValueAtTime(32, now + 0.35);
        gain.gain.setValueAtTime(0.35, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.35);
      } else if (type === 'explosion') {
        // Explosive impact shockwave boom
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(80, now);
        osc.frequency.exponentialRampToValueAtTime(20, now + 0.5);
        gain.gain.setValueAtTime(0.28, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.5);
      } else if (type === 'click') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, now);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.05);
      }
    } catch {
      // AudioContext unavailable
    }
  }, [audioMuted]);

  // Log tactical events
  const addCombatLog = (text: string, type: 'warn' | 'alert' | 'hit' | 'info' = 'info') => {
    const time = new Date().toTimeString().split(' ')[0];
    setCombatLogs((prev) => [
      { id: Math.random().toString(), time, text, type },
      ...prev.slice(0, 39),
    ]);
  };

  // Preset Formations
  const applyPresetFormation = (formationKey: 'enies-lobby' | 'ohara' | 'egghead' | 'pincer' | 'clear') => {
    playTacticalSound('click');
    if (formationKey === 'clear') {
      setPlacedShips([]);
      setSelectedShipId(null);
      addCombatLog('Fleet scrambled. Tactical sea grid cleared of all vessels.', 'info');
      return;
    }

    const commanders = [
      { name: 'Momonga', rank: 'Vice Admiral' },
      { name: 'Doberman', rank: 'Vice Admiral' },
      { name: 'Onigumo', rank: 'Vice Admiral' },
      { name: 'Strawberry', rank: 'Vice Admiral' },
      { name: 'Yamakaji', rank: 'Vice Admiral' },
      { name: 'John Giant', rank: 'Vice Admiral' },
      { name: 'Bastille', rank: 'Vice Admiral' },
      { name: 'Stainless', rank: 'Vice Admiral' },
      { name: 'Smoker', rank: 'Vice Admiral' },
      { name: 'Garp', rank: 'Vice Admiral' },
    ];

    let newShips: PlacedWarship[] = [];

    if (formationKey === 'enies-lobby') {
      // 10 Battleships evenly encircled in 360° ring around target center (50, 50)
      const count = 10;
      const radius = 36; // percent distance from center
      for (let i = 0; i < count; i++) {
        const angleRad = (i / count) * 2 * Math.PI;
        const x = 50 + radius * Math.cos(angleRad);
        const y = 50 + radius * Math.sin(angleRad);
        // Heading points towards center (50, 50)
        const heading = (Math.atan2(50 - y, 50 - x) * 180) / Math.PI;
        const cmdr = commanders[i % commanders.length];
        const isFlag = i % 2 === 0;

        newShips.push({
          id: `ship-el-${i}-${Date.now()}`,
          classId: isFlag ? 'vice-admiral-flagship' : 'standard-battleship',
          name: `${cmdr.rank} ${cmdr.name} Taskforce ${i + 1}`,
          x: Math.round(x),
          y: Math.round(y),
          heading: Math.round(heading),
          commanderName: cmdr.name,
          commanderRank: cmdr.rank,
          shotsFired: 0,
          lastFiredAt: 0,
        });
      }
      addCombatLog('Executed: Classic Enies Lobby Decagon (10 Battleships encircling Judicial Island).', 'alert');
    } else if (formationKey === 'ohara') {
      // Concentrated northern crescent arc of 8 warships
      const count = 8;
      for (let i = 0; i < count; i++) {
        const angleRad = Math.PI * 0.8 + (i / (count - 1)) * Math.PI * 1.4;
        const x = 50 + 38 * Math.cos(angleRad);
        const y = 50 + 32 * Math.sin(angleRad);
        const heading = (Math.atan2(50 - y, 50 - x) * 180) / Math.PI;
        const cmdr = commanders[i % commanders.length];

        newShips.push({
          id: `ship-ohara-${i}-${Date.now()}`,
          classId: i === 0 || i === 7 ? 'giant-dreadnought' : 'vice-admiral-flagship',
          name: `Ohara Purge Squadron ${i + 1}`,
          x: Math.round(x),
          y: Math.round(y),
          heading: Math.round(heading),
          commanderName: cmdr.name,
          commanderRank: cmdr.rank,
          shotsFired: 0,
          lastFiredAt: 0,
        });
      }
      addCombatLog('Executed: Ohara Total Containment Arc (Northern blockade sealing sea egress).', 'alert');
    } else if (formationKey === 'egghead') {
      // 14 heavy warships + Pacifista Support Vessels
      const count = 12;
      for (let i = 0; i < count; i++) {
        const angleRad = (i / count) * 2 * Math.PI;
        const radius = i % 2 === 0 ? 38 : 28;
        const x = 50 + radius * Math.cos(angleRad);
        const y = 50 + radius * Math.sin(angleRad);
        const heading = (Math.atan2(50 - y, 50 - x) * 180) / Math.PI;
        const isAdmiral = i === 0;
        const isPacifista = i === 3 || i === 7 || i === 11;

        newShips.push({
          id: `ship-egg-${i}-${Date.now()}`,
          classId: isAdmiral
            ? 'admiral-sovereign'
            : isPacifista
            ? 'pacifista-escort'
            : 'vice-admiral-flagship',
          name: isAdmiral ? 'Admiral Kizaru Sovereign Flagship' : `Marine Strike Force ${i + 1}`,
          x: Math.round(x),
          y: Math.round(y),
          heading: Math.round(heading),
          commanderName: isAdmiral ? 'Borsalino (Kizaru)' : commanders[i % commanders.length].name,
          commanderRank: isAdmiral ? 'Admiral' : 'Vice Admiral',
          shotsFired: 0,
          lastFiredAt: 0,
        });
      }
      addCombatLog('Executed: Egghead 100-Warship Siege Vanguard (Multi-tier inner & outer perimeter).', 'alert');
    } else if (formationKey === 'pincer') {
      // 2 flanking strike groups left and right
      for (let i = 0; i < 8; i++) {
        const isLeft = i < 4;
        const x = isLeft ? 14 + (i % 2) * 8 : 86 - (i % 2) * 8;
        const y = 25 + (i % 4) * 18;
        const heading = (Math.atan2(50 - y, 50 - x) * 180) / Math.PI;
        const cmdr = commanders[i % commanders.length];

        newShips.push({
          id: `ship-pincer-${i}-${Date.now()}`,
          classId: i === 0 || i === 4 ? 'giant-dreadnought' : 'standard-battleship',
          name: `${isLeft ? 'Port Flank' : 'Starboard Flank'} Division ${i + 1}`,
          x: Math.round(x),
          y: Math.round(y),
          heading: Math.round(heading),
          commanderName: cmdr.name,
          commanderRank: cmdr.rank,
          shotsFired: 0,
          lastFiredAt: 0,
        });
      }
      addCombatLog('Executed: Dual Pincer Naval Encirclement (Crossfire suppression angles).', 'alert');
    }

    setPlacedShips(newShips);
    setShowFormationsMenu(false);
  };

  // Initial default formation
  useEffect(() => {
    applyPresetFormation('enies-lobby');
  }, []);

  // Handle Target Island change
  const handleChangeTargetIsland = (island: TargetIsland) => {
    setTargetIsland(island);
    setIslandIntegrity(island.maxIntegrity);
    addCombatLog(`Tactical Target reassigned to: ${island.name} (${island.sea})`, 'warn');
  };

  // Handle clicking on map to place a new ship
  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!tacticalGridRef.current || draggingShipId.current) return;
    const rect = tacticalGridRef.current.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * 100;
    const clickY = ((e.clientY - rect.top) / rect.height) * 100;

    // Prevent placing directly on top of the central island (radius ~15%)
    const distToCenter = Math.hypot(clickX - 50, clickY - 50);
    if (distToCenter < 14) {
      addCombatLog('Cannot deploy battleship inside target impact zone. Select sea sector coordinates.', 'warn');
      return;
    }

    const shipClass = WARSHIP_CLASSES.find((c) => c.id === selectedClassToPlace) || WARSHIP_CLASSES[0];
    const heading = (Math.atan2(50 - clickY, 50 - clickX) * 180) / Math.PI;

    const newShip: PlacedWarship = {
      id: `ship-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      classId: shipClass.id,
      name: `${shipClass.name} #${placedShips.length + 1}`,
      x: Math.round(clickX),
      y: Math.round(clickY),
      heading: Math.round(heading),
      commanderName: 'Momonga',
      commanderRank: 'Vice Admiral',
      shotsFired: 0,
      lastFiredAt: 0,
    };

    setPlacedShips((prev) => [...prev, newShip]);
    setSelectedShipId(newShip.id);
    playTacticalSound('click');
    addCombatLog(`Deployed ${shipClass.name} at coordinates (${Math.round(clickX)}%, ${Math.round(clickY)}%).`, 'info');
  };

  // Dragging a placed ship
  const handleShipMouseDown = (e: React.MouseEvent, shipId: string) => {
    e.stopPropagation();
    draggingShipId.current = shipId;
    setSelectedShipId(shipId);

    const handleMouseMove = (moveEvent: MouseEvent) => {
      if (!draggingShipId.current || !tacticalGridRef.current) return;
      const rect = tacticalGridRef.current.getBoundingClientRect();
      const newX = Math.max(3, Math.min(97, ((moveEvent.clientX - rect.left) / rect.width) * 100));
      const newY = Math.max(3, Math.min(97, ((moveEvent.clientY - rect.top) / rect.height) * 100));
      const newHeading = (Math.atan2(50 - newY, 50 - newX) * 180) / Math.PI;

      setPlacedShips((prev) =>
        prev.map((s) =>
          s.id === draggingShipId.current
            ? { ...s, x: Math.round(newX), y: Math.round(newY), heading: Math.round(newHeading) }
            : s
        )
      );
    };

    const handleMouseUp = () => {
      draggingShipId.current = null;
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  // Remove a ship
  const handleRemoveShip = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setPlacedShips((prev) => prev.filter((s) => s.id !== id));
    if (selectedShipId === id) setSelectedShipId(null);
    playTacticalSound('click');
  };

  // Rotate a ship
  const handleRotateShip = (id: string, deltaAngle: number) => {
    setPlacedShips((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, heading: (s.heading + deltaAngle + 360) % 360 } : s
      )
    );
  };

  // Change commander of selected ship
  const handleChangeCommander = (shipId: string, cmdrName: string, cmdrRank: string) => {
    setPlacedShips((prev) =>
      prev.map((s) =>
        s.id === shipId ? { ...s, commanderName: cmdrName, commanderRank: cmdrRank } : s
      )
    );
  };

  // Golden Den Den Mushi Authorization Trigger
  const handleTriggerGoldenDenDenMushi = () => {
    if (placedShips.length === 0) {
      addCombatLog('Cannot initiate Buster Call without warships deployed. Place ships first!', 'warn');
      return;
    }

    if (!isBombarding) {
      setGoldenSnailPressed(true);
      playTacticalSound('den-den');
      setTimeout(() => {
        playTacticalSound('alarm');
        setIsBombarding(true);
        addCombatLog('🚨 GOLDEN DEN DEN MUSHI TRANSMISSION CONFIRMED. BUSTER CALL DIRECTIVE EXECUTING!', 'alert');
        addCombatLog(`All ${placedShips.length} warships ordered to unleash continuous blanket artillery fire on ${targetIsland.name}.`, 'alert');
      }, 700);
    } else {
      // Ceasefire
      setIsBombarding(false);
      setGoldenSnailPressed(false);
      addCombatLog('Ceasefire order broadcasted. Naval bombardment paused.', 'info');
    }
  };

  // Reset Island Integrity
  const handleResetIsland = () => {
    setIslandIntegrity(targetIsland.maxIntegrity);
    projectilesRef.current = [];
    explosionsRef.current = [];
    setTotalShellsFired(0);
    setTotalHitsLanded(0);
    setElapsedBombardmentSeconds(0);
    setIsBombarding(false);
    setGoldenSnailPressed(false);
    playTacticalSound('click');
    addCombatLog(`Island defenses restored. Structural integrity at 100%.`, 'info');
  };

  // Radar Sweep & Elapsed Timer Effect
  useEffect(() => {
    const sweepInterval = setInterval(() => {
      setRadarSweepAngle((prev) => (prev + 3) % 360);
    }, 40);

    let secondTimer: any;
    if (isBombarding) {
      secondTimer = setInterval(() => {
        setElapsedBombardmentSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      clearInterval(sweepInterval);
      if (secondTimer) clearInterval(secondTimer);
    };
  }, [isBombarding]);

  // Main Bombardment Game Loop (Artillery projectile spawns, physics & impact explosions)
  useEffect(() => {
    let animationFrameId: number;

    const gameLoop = () => {
      const now = Date.now();
      const fireIntervalMultiplier =
        bombardmentIntensity === 'annihilation' ? 0.45 : bombardmentIntensity === 'heavy' ? 0.75 : 1.1;

      // 1. Check if ships should fire new projectiles
      if (isBombarding && placedShips.length > 0 && islandIntegrity > 0) {
        setPlacedShips((currentShips) => {
          let updated = false;
          const nextShips = currentShips.map((ship) => {
            const shipClass = WARSHIP_CLASSES.find((c) => c.id === ship.classId) || WARSHIP_CLASSES[0];
            const interval = shipClass.fireIntervalMs * fireIntervalMultiplier;

            if (now - ship.lastFiredAt >= interval) {
              updated = true;

              // Random impact dispersion around center (50, 50)
              const spread = 9; // radius of target island
              const targetX = 50 + (Math.random() - 0.5) * spread * 2;
              const targetY = 50 + (Math.random() - 0.5) * spread * 2;

              // Create projectile
              const newProj: Projectile = {
                id: `proj-${now}-${Math.random()}`,
                startX: ship.x,
                startY: ship.y,
                currentX: ship.x,
                currentY: ship.y,
                targetX,
                targetY,
                progress: 0,
                speed: 0.035 + Math.random() * 0.015,
                arcHeight: 18 + Math.random() * 8,
                color: shipClass.id === 'pacifista-escort' ? '#10b981' : '#f59e0b',
                size: shipClass.id === 'admiral-sovereign' ? 6 : shipClass.id === 'giant-dreadnought' ? 5 : 4,
                damage: Math.round(shipClass.firepower * (0.8 + Math.random() * 0.4)),
              };

              projectilesRef.current.push(newProj);
              setTotalShellsFired((prev) => prev + 1);

              // Sound FX occasional boom to avoid browser audio clipping
              if (Math.random() > 0.6) {
                playTacticalSound('cannon');
              }

              return {
                ...ship,
                shotsFired: ship.shotsFired + 1,
                lastFiredAt: now,
                isRecoloring: true,
              };
            }
            return ship;
          });
          return updated ? nextShips : currentShips;
        });
      }

      // 2. Advance existing projectiles
      const activeProjectiles: Projectile[] = [];
      let damageThisFrame = 0;
      let newImpactsCount = 0;

      for (const proj of projectilesRef.current) {
        proj.progress += proj.speed;

        if (proj.progress >= 1) {
          // Impact occurred!
          damageThisFrame += proj.damage;
          newImpactsCount += 1;

          // Spawn explosion shockwave
          const newExp: ImpactExplosion = {
            id: `exp-${now}-${Math.random()}`,
            x: proj.targetX,
            y: proj.targetY,
            scale: 0.8 + Math.random() * 1.4,
            type: Math.random() > 0.5 ? 'flame' : 'shockwave',
            color: proj.color === '#10b981' ? '#34d399' : '#f97316',
            createdAt: now,
            durationMs: 450 + Math.random() * 200,
          };
          explosionsRef.current.push(newExp);

          // Screen shake trigger
          setScreenShake(Math.min(10, Math.max(3, proj.damage / 30)));
          if (Math.random() > 0.7) {
            playTacticalSound('explosion');
          }
        } else {
          // In-flight position with parabolic arc
          proj.currentX = proj.startX + (proj.targetX - proj.startX) * proj.progress;
          // Calculate ballistic drop / altitude
          const heightOffset = Math.sin(proj.progress * Math.PI) * proj.arcHeight;
          proj.currentY = proj.startY + (proj.targetY - proj.startY) * proj.progress - heightOffset * 0.4;
          activeProjectiles.push(proj);
        }
      }

      projectilesRef.current = activeProjectiles;

      // Clean up aged explosions
      explosionsRef.current = explosionsRef.current.filter((e) => now - e.createdAt < e.durationMs);

      // Apply damage to Island Integrity
      if (damageThisFrame > 0 && islandIntegrity > 0) {
        setIslandIntegrity((prev) => {
          const next = Math.max(0, prev - damageThisFrame);
          if (next === 0 && prev > 0) {
            // Island completely destroyed!
            addCombatLog(`⚠️ CRITICAL STATUS: ${targetIsland.name} STRUCTURALLY ERADICATED. Target erased from world charts.`, 'alert');
            playTacticalSound('alarm');
          }
          return next;
        });
        setTotalHitsLanded((prev) => prev + newImpactsCount);
      }

      // Decay screen shake
      setScreenShake((prev) => Math.max(0, prev * 0.85 - 0.1));

      // Trigger re-render of canvas overlays
      setRenderTrigger(now);

      animationFrameId = requestAnimationFrame(gameLoop);
    };

    animationFrameId = requestAnimationFrame(gameLoop);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isBombarding, placedShips, islandIntegrity, bombardmentIntensity, targetIsland, playTacticalSound]);

  const destructionPct = Math.round(((targetIsland.maxIntegrity - islandIntegrity) / targetIsland.maxIntegrity) * 100);

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Top Header & Tactical Operations Banner */}
      <div className="relative rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-stone-950 via-red-950/40 to-stone-950 border border-red-900/60 shadow-2xl overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-1 rounded-full text-xs font-mono font-black uppercase tracking-wider bg-red-950 text-red-300 border border-red-600/70 flex items-center gap-1.5 shadow-inner">
                <ShieldAlert className="w-3.5 h-3.5 text-red-400 animate-pulse" />
                <span>Supreme World Government Directive</span>
              </span>
              <span className="text-xs font-mono text-stone-400">
                Code: BUSTER-CALL-LV5 • Absolute Justice (徹底的な正義)
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-serif font-black text-white tracking-wide flex items-center gap-3">
              <span>Buster Call Tactical Simulator</span>
              <span className="text-xs font-mono font-normal text-amber-400 px-2 py-0.5 rounded bg-amber-950/80 border border-amber-600/50">
                バスターコール戦術シミュレーター
              </span>
            </h1>

            <p className="text-xs sm:text-sm text-stone-300 max-w-3xl leading-relaxed">
              Deploy Marine battleships onto the naval grid, configure fleet encirclements under Vice Admiral command,
              and authorize the legendary Golden Den Den Mushi to unleash devastating animated naval bombardment.
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              type="button"
              onClick={() => setShowLoreModal(true)}
              className="px-3.5 py-2 rounded-xl bg-stone-900/90 hover:bg-stone-800 text-stone-200 border border-stone-700 font-mono text-xs font-bold transition flex items-center gap-1.5 shadow"
            >
              <Info className="w-3.5 h-3.5 text-amber-400" />
              <span>Buster Call Lore & Doctrine</span>
            </button>

            <button
              type="button"
              onClick={() => setAudioMuted(!audioMuted)}
              className={`p-2.5 rounded-xl border font-mono text-xs transition flex items-center gap-1.5 ${
                audioMuted
                  ? 'bg-stone-900 text-stone-400 border-stone-700'
                  : 'bg-red-950/70 text-red-300 border-red-700/80 shadow-md'
              }`}
              title={audioMuted ? 'Unmute Naval Artillery Booms' : 'Mute Tactical Audio FX'}
            >
              {audioMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-red-400 animate-pulse" />}
              <span className="hidden sm:inline">{audioMuted ? 'Muted' : 'Audio Active'}</span>
            </button>

            {onNavigateToMap && (
              <button
                type="button"
                onClick={onNavigateToMap}
                className="px-3.5 py-2 rounded-xl bg-blue-950/60 hover:bg-blue-900/60 text-blue-200 border border-blue-700/60 font-mono text-xs font-bold transition flex items-center gap-1.5"
              >
                <Compass className="w-3.5 h-3.5 text-blue-400" />
                <span>World Marine Map</span>
              </button>
            )}
          </div>
        </div>

        {/* Global Alert Ticker when Bombardment is Active */}
        {isBombarding && (
          <div className="mt-4 pt-3 border-t border-red-800/60 flex items-center justify-between text-xs font-mono text-red-300 animate-pulse">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
              <strong className="tracking-wider">ALERT: CONTINUOUS NAVAL SHELLING IN PROGRESS</strong>
              <span className="text-stone-400 hidden sm:inline">| Target: {targetIsland.name}</span>
            </div>
            <div className="flex items-center gap-3">
              <span>Time: {elapsedBombardmentSeconds}s</span>
              <span>Shells: {totalShellsFired}</span>
              <span className="text-amber-300 font-bold">Purge: {destructionPct}%</span>
            </div>
          </div>
        )}
      </div>

      {/* Target Island Selector & Telemetry Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Target Island Dropdown / Selector */}
        <div className="p-4 rounded-2xl bg-stone-900/90 border border-stone-800 space-y-2 md:col-span-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-mono font-bold text-amber-400 flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5" />
              <span>Designated Purge Coordinates</span>
            </span>
            <span className="text-[10px] font-mono text-stone-400">
              {targetIsland.coordinates}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={targetIsland.id}
              onChange={(e) => {
                const found = TARGET_ISLANDS.find((i) => i.id === e.target.value);
                if (found) handleChangeTargetIsland(found);
              }}
              className="flex-1 px-3 py-2 rounded-xl bg-stone-950 border border-stone-700 text-stone-100 font-serif font-bold text-sm focus:border-amber-500 outline-none"
            >
              {TARGET_ISLANDS.map((isle) => (
                <option key={isle.id} value={isle.id}>
                  {isle.name} ({isle.sea})
                </option>
              ))}
            </select>
          </div>

          <p className="text-[11px] text-stone-400 leading-snug truncate">
            {targetIsland.description}
          </p>
        </div>

        {/* Island Integrity / Damage Progress */}
        <div className="p-4 rounded-2xl bg-stone-900/90 border border-stone-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-mono font-bold text-red-400 flex items-center gap-1">
              <Flame className="w-3 h-3 text-red-500" />
              <span>Target Structural Health</span>
            </span>
            <span className="text-xs font-mono font-bold text-stone-200">
              {islandIntegrity} / {targetIsland.maxIntegrity} HP
            </span>
          </div>

          <div className="w-full h-3 rounded-full bg-stone-950 overflow-hidden border border-stone-800">
            <div
              className={`h-full transition-all duration-300 ${
                destructionPct > 80
                  ? 'bg-gradient-to-r from-red-600 to-black'
                  : destructionPct > 40
                  ? 'bg-gradient-to-r from-amber-500 to-red-600'
                  : 'bg-gradient-to-r from-emerald-500 to-amber-500'
              }`}
              style={{ width: `${Math.max(0, 100 - destructionPct)}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-stone-400">
            <span>Status: {destructionPct >= 100 ? 'ERASED FROM MAP' : destructionPct > 50 ? 'Severe Firestorm' : 'Defenses Intact'}</span>
            <span className="text-red-400 font-bold">{destructionPct}% Destroyed</span>
          </div>
        </div>

        {/* Fleet Deployment Statistics */}
        <div className="p-4 rounded-2xl bg-stone-900/90 border border-stone-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-mono font-bold text-blue-400 flex items-center gap-1">
              <Ship className="w-3 h-3" />
              <span>Naval Armada Strength</span>
            </span>
            <span className="text-xs font-mono font-bold text-blue-300">
              {placedShips.length} Battleships
            </span>
          </div>

          <div className="flex items-center justify-between text-xs font-mono pt-1">
            <div className="text-stone-400">
              <span>Shells Landed:</span>
              <strong className="text-amber-400 ml-1">{totalHitsLanded}</strong>
            </div>
            <div className="text-stone-400">
              <span>Time:</span>
              <strong className="text-stone-200 ml-1">{elapsedBombardmentSeconds}s</strong>
            </div>
          </div>

          <div className="pt-0.5 flex items-center gap-1">
            <button
              type="button"
              onClick={handleResetIsland}
              className="w-full py-1 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 text-[10px] font-mono font-bold transition flex items-center justify-center gap-1"
            >
              <RotateCcw className="w-2.5 h-2.5" />
              <span>Reset Target Island</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Interactive Grid & Sidebar Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* Left / Center: Interactive Tactical Sea Map Canvas (3 Columns) */}
        <div className="lg:col-span-3 space-y-4">
          {/* Tactical Toolbar above map */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-stone-900/80 border border-stone-800">
            {/* Quick Preset Formations Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowFormationsMenu(!showFormationsMenu)}
                className="px-3 py-1.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-mono font-bold border border-stone-700 transition flex items-center gap-1.5 shadow"
              >
                <Layers className="w-3.5 h-3.5 text-blue-400" />
                <span>Preset Formations</span>
              </button>

              {showFormationsMenu && (
                <div className="absolute top-full left-0 mt-2 z-50 w-64 rounded-2xl bg-stone-950 border border-stone-700 shadow-2xl p-2 space-y-1 text-xs">
                  <div className="px-2 py-1 text-[10px] font-mono uppercase text-stone-400 border-b border-stone-800">
                    Select Tactical Formation
                  </div>
                  <button
                    type="button"
                    onClick={() => applyPresetFormation('enies-lobby')}
                    className="w-full p-2 text-left rounded-xl hover:bg-stone-900 text-stone-200 transition flex items-center gap-2"
                  >
                    <span>⚡</span>
                    <div>
                      <div className="font-bold text-amber-300">Enies Lobby Decagon</div>
                      <div className="text-[10px] text-stone-400">10 Battleships evenly encircling island</div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPresetFormation('ohara')}
                    className="w-full p-2 text-left rounded-xl hover:bg-stone-900 text-stone-200 transition flex items-center gap-2"
                  >
                    <span>🌲</span>
                    <div>
                      <div className="font-bold text-emerald-300">Ohara Containment Arc</div>
                      <div className="text-[10px] text-stone-400">8 Battleships blocking sea evacuation</div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPresetFormation('egghead')}
                    className="w-full p-2 text-left rounded-xl hover:bg-stone-900 text-stone-200 transition flex items-center gap-2"
                  >
                    <span>🤖</span>
                    <div>
                      <div className="font-bold text-pink-300">Egghead Siege Vanguard</div>
                      <div className="text-[10px] text-stone-400">12 Ships with Admiral & Pacifista</div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPresetFormation('pincer')}
                    className="w-full p-2 text-left rounded-xl hover:bg-stone-900 text-stone-200 transition flex items-center gap-2"
                  >
                    <span>🎯</span>
                    <div>
                      <div className="font-bold text-cyan-300">Dual Pincer Flank</div>
                      <div className="text-[10px] text-stone-400">8 Ships split port & starboard</div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPresetFormation('clear')}
                    className="w-full p-2 text-left rounded-xl hover:bg-red-950/60 text-red-300 transition flex items-center gap-2 border-t border-stone-800"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-red-400" />
                    <span>Clear All Warships</span>
                  </button>
                </div>
              )}
            </div>

            {/* Warship Class to Place selector */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[10px] font-mono uppercase text-stone-400 hidden sm:inline">
                Click map to deploy:
              </span>
              <div className="flex items-center gap-1 bg-stone-950 p-1 rounded-xl border border-stone-800">
                {WARSHIP_CLASSES.slice(0, 3).map((wClass) => (
                  <button
                    key={wClass.id}
                    type="button"
                    onClick={() => setSelectedClassToPlace(wClass.id)}
                    className={`px-2 py-1 rounded-lg text-[10px] font-mono font-bold transition flex items-center gap-1 ${
                      selectedClassToPlace === wClass.id
                        ? 'bg-blue-600 text-white shadow'
                        : 'text-stone-400 hover:text-stone-200 hover:bg-stone-900'
                    }`}
                  >
                    <span>{wClass.icon}</span>
                    <span className="truncate max-w-[80px]">{wClass.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Bombardment Intensity Selector */}
            <div className="flex items-center gap-1 bg-stone-950 p-1 rounded-xl border border-stone-800">
              <span className="text-[9px] font-mono text-stone-400 px-1 hidden md:inline">Cadence:</span>
              {(['standard', 'heavy', 'annihilation'] as const).map((intensity) => (
                <button
                  key={intensity}
                  type="button"
                  onClick={() => setBombardmentIntensity(intensity)}
                  className={`px-2 py-0.5 rounded-lg text-[10px] font-mono font-bold capitalize transition ${
                    bombardmentIntensity === intensity
                      ? intensity === 'annihilation'
                        ? 'bg-red-600 text-white shadow animate-pulse'
                        : 'bg-amber-600 text-white shadow'
                      : 'text-stone-400 hover:text-stone-200'
                  }`}
                >
                  {intensity}
                </button>
              ))}
            </div>
          </div>

          {/* THE TACTICAL SEA RADAR & PLACEMENT MAP */}
          <div
            ref={tacticalGridRef}
            onClick={handleMapClick}
            className={`relative aspect-square sm:aspect-[4/3] w-full rounded-3xl overflow-hidden bg-gradient-to-b from-[#030914] via-[#051329] to-[#020b18] border-2 shadow-2xl cursor-crosshair select-none transition-transform duration-75 ${
              isBombarding ? 'border-red-600/80 ring-2 ring-red-500/30' : 'border-blue-900/60 ring-1 ring-blue-500/20'
            }`}
            style={{
              transform: `translate(${Math.sin(renderTrigger * 0.1) * screenShake}px, ${Math.cos(renderTrigger * 0.1) * screenShake}px)`,
            }}
          >
            {/* Tactical CRT Radar Grid / Lat-Long Lines */}
            <div
              className="absolute inset-0 pointer-events-none opacity-25"
              style={{
                backgroundImage: `linear-gradient(to right, rgba(59, 130, 246, 0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(59, 130, 246, 0.2) 1px, transparent 1px)`,
                backgroundSize: '8% 8%',
              }}
            />

            {/* Radar Distance Range Rings (5km, 10km, 20km, 30km) */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[24%] h-[24%] rounded-full border border-blue-500/30 border-dashed" />
              <div className="absolute w-[48%] h-[48%] rounded-full border border-blue-500/25" />
              <div className="absolute w-[72%] h-[72%] rounded-full border border-blue-500/20" />
              <div className="absolute w-[92%] h-[92%] rounded-full border border-blue-500/15" />
              {/* Range labels */}
              <span className="absolute top-[37%] left-[51%] text-[8px] font-mono text-blue-400/60">5 KM</span>
              <span className="absolute top-[25%] left-[51%] text-[8px] font-mono text-blue-400/60">10 KM</span>
              <span className="absolute top-[13%] left-[51%] text-[8px] font-mono text-blue-400/60">20 KM</span>
              <span className="absolute top-[3%] left-[51%] text-[8px] font-mono text-blue-400/60">30 KM</span>
            </div>

            {/* Radar Sweeping Line */}
            <div
              className="absolute top-1/2 left-1/2 w-[50%] h-[2px] pointer-events-none origin-left"
              style={{
                transform: `rotate(${radarSweepAngle}deg)`,
                background: 'linear-gradient(to right, rgba(56, 189, 248, 0.8), transparent)',
                boxShadow: '0 0 10px rgba(56, 189, 248, 0.6)',
              }}
            />

            {/* Ocean Current Vectors / Waves subtle animated particles */}
            <div className="absolute inset-0 pointer-events-none opacity-40">
              <svg className="w-full h-full">
                <circle cx="50%" cy="50%" r="48%" fill="none" stroke="rgba(30, 58, 138, 0.3)" strokeWidth="1" strokeDasharray="6 6" />
                <line x1="50%" y1="0" x2="50%" y2="100%" stroke="rgba(30, 58, 138, 0.3)" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="0" y1="50%" x2="100%" y2="50%" stroke="rgba(30, 58, 138, 0.3)" strokeWidth="1" strokeDasharray="4 4" />
              </svg>
            </div>

            {/* CENTER TARGET ISLAND VISUAL GRAPHIC */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none flex flex-col items-center justify-center transition-all duration-300"
              style={{ width: '22%', height: '22%' }}
            >
              {/* Island Sea Ripple Base */}
              <div
                className={`absolute inset-0 rounded-full blur-sm transition-all duration-500 ${
                  destructionPct > 80
                    ? 'bg-red-950/90 ring-4 ring-red-600/60 animate-pulse'
                    : destructionPct > 40
                    ? 'bg-amber-950/70 ring-2 ring-amber-500/40'
                    : 'bg-emerald-950/60 ring-2 ring-emerald-500/30'
                }`}
              />

              {/* Island Landmark Graphic */}
              <div className="relative z-10 flex flex-col items-center justify-center text-center p-2">
                {targetIsland.islandGraphic === 'enies-lobby' && (
                  <div className="relative">
                    {/* Tower of Justice & Gates */}
                    <span className="text-3xl sm:text-4xl filter drop-shadow-[0_0_12px_rgba(56,189,248,0.8)]">
                      {destructionPct >= 100 ? '💥' : destructionPct > 60 ? '🔥' : '⚖️'}
                    </span>
                    {destructionPct < 100 && (
                      <span className="absolute -bottom-1 -right-2 text-xs">🏛️</span>
                    )}
                  </div>
                )}

                {targetIsland.islandGraphic === 'ohara' && (
                  <div className="relative">
                    {/* Tree of Knowledge */}
                    <span className="text-3xl sm:text-4xl filter drop-shadow-[0_0_12px_rgba(34,197,94,0.8)]">
                      {destructionPct >= 100 ? '🌋' : destructionPct > 60 ? '🔥' : '🌳'}
                    </span>
                    {destructionPct < 100 && (
                      <span className="absolute -bottom-1 -right-2 text-xs">📜</span>
                    )}
                  </div>
                )}

                {targetIsland.islandGraphic === 'egghead' && (
                  <div className="relative">
                    {/* Punk Records Egg & Future Lab */}
                    <span className="text-3xl sm:text-4xl filter drop-shadow-[0_0_12px_rgba(236,72,153,0.8)]">
                      {destructionPct >= 100 ? '💥' : destructionPct > 60 ? '🔥' : '🥚'}
                    </span>
                    {destructionPct < 100 && (
                      <span className="absolute -bottom-1 -right-2 text-xs">🤖</span>
                    )}
                  </div>
                )}

                {(targetIsland.islandGraphic === 'god-valley' ||
                  targetIsland.islandGraphic === 'hachinosu' ||
                  targetIsland.islandGraphic === 'sabaody') && (
                  <div className="relative">
                    <span className="text-3xl sm:text-4xl">
                      {destructionPct >= 100 ? '💥' : destructionPct > 60 ? '🔥' : '🏝️'}
                    </span>
                  </div>
                )}

                {/* Target Name Label */}
                <div className="mt-1 px-2 py-0.5 rounded-md bg-black/80 backdrop-blur border border-white/20 text-[9px] font-mono font-bold text-white shadow whitespace-nowrap">
                  {targetIsland.name.split(' ')[0]}
                </div>

                {/* Destruction Badge */}
                {destructionPct > 0 && (
                  <div className="mt-0.5 text-[8px] font-mono font-extrabold text-red-400">
                    {destructionPct >= 100 ? 'TOTAL ANNIHILATION' : `Damage: ${destructionPct}%`}
                  </div>
                )}
              </div>

              {/* Raging Fire & Smoke Overlay when Damaged */}
              {destructionPct > 20 && (
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                  <div className="w-full h-full rounded-full bg-gradient-to-t from-red-600/40 via-amber-500/30 to-transparent animate-pulse" />
                  <span className="absolute -top-3 text-lg animate-bounce">🔥</span>
                  {destructionPct > 50 && (
                    <>
                      <span className="absolute -bottom-2 -left-2 text-base animate-pulse">🔥</span>
                      <span className="absolute -top-2 -right-2 text-base animate-pulse">💨</span>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* ARTILLERY PROJECTILES IN FLIGHT */}
            {projectilesRef.current.map((proj) => (
              <div
                key={proj.id}
                className="absolute pointer-events-none rounded-full z-30 transition-transform"
                style={{
                  left: `${proj.currentX}%`,
                  top: `${proj.currentY}%`,
                  width: `${proj.size}px`,
                  height: `${proj.size}px`,
                  backgroundColor: proj.color,
                  boxShadow: `0 0 10px ${proj.color}, 0 0 4px #ffffff`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                {/* Smoke trail dot */}
                <div
                  className="absolute w-2 h-2 rounded-full opacity-40 bg-orange-300 blur-xs -left-1 -top-1"
                />
              </div>
            ))}

            {/* EXPLOSION BLASTS ON IMPACT */}
            {explosionsRef.current.map((exp) => (
              <div
                key={exp.id}
                className="absolute pointer-events-none z-35 animate-in fade-in zoom-in-50"
                style={{
                  left: `${exp.x}%`,
                  top: `${exp.y}%`,
                  transform: `translate(-50%, -50%) scale(${exp.scale})`,
                }}
              >
                <div
                  className="w-10 h-10 rounded-full animate-ping opacity-75"
                  style={{
                    backgroundColor: exp.color,
                    boxShadow: `0 0 20px ${exp.color}`,
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs font-black text-white">💥</span>
                </div>
              </div>
            ))}

            {/* PLACED WARSHIPS ON MAP */}
            {placedShips.map((ship) => {
              const shipClass = WARSHIP_CLASSES.find((c) => c.id === ship.classId) || WARSHIP_CLASSES[0];
              const isSelected = selectedShipId === ship.id;

              return (
                <div
                  key={ship.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedShipId(ship.id);
                    playTacticalSound('click');
                  }}
                  onMouseDown={(e) => handleShipMouseDown(e, ship.id)}
                  className={`absolute z-30 group cursor-move transition-transform duration-75 select-none ${
                    isSelected ? 'ring-2 ring-amber-400 shadow-amber-950/80 scale-110' : 'hover:scale-105'
                  }`}
                  style={{
                    left: `${ship.x}%`,
                    top: `${ship.y}%`,
                    transform: `translate(-50%, -50%)`,
                  }}
                >
                  {/* Warship Icon with Heading Rotation */}
                  <div
                    className="relative flex items-center justify-center transition-transform duration-200"
                    style={{ transform: `rotate(${ship.heading}deg)` }}
                  >
                    {/* Ship Base Frame */}
                    <div
                      className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shadow-2xl border transition-all"
                      style={{
                        backgroundColor: isSelected ? '#1e293b' : '#0f172a',
                        borderColor: isSelected ? '#f59e0b' : shipClass.color,
                        boxShadow: `0 0 12px ${shipClass.color}40`,
                      }}
                    >
                      <span className="text-base sm:text-lg">{shipClass.icon}</span>

                      {/* Broadside Firing Muzzle Flash */}
                      {isBombarding && (
                        <div
                          className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-amber-400 blur-xs animate-ping opacity-80 pointer-events-none"
                        />
                      )}
                    </div>

                    {/* Ship Prow / Forward Direction Pointer */}
                    <div
                      className="absolute -top-1 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[6px]"
                      style={{ borderBottomColor: shipClass.color }}
                    />
                  </div>

                  {/* Commander Rank Label on Hover / Selected */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 pointer-events-none whitespace-nowrap z-40">
                    <span className="px-1.5 py-0.5 rounded text-[8px] font-mono font-bold bg-black/90 text-stone-200 border border-stone-700 shadow flex items-center gap-1">
                      <span>{ship.commanderName}</span>
                      {ship.shotsFired > 0 && (
                        <span className="text-amber-400">({ship.shotsFired})</span>
                      )}
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Target Crosshair on center */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <Crosshair className="w-12 h-12 text-red-500/40 animate-spin" style={{ animationDuration: '24s' }} />
            </div>

            {/* Instruction tooltip on canvas */}
            {placedShips.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="px-4 py-3 rounded-2xl bg-black/85 backdrop-blur border border-blue-500/40 text-center space-y-1 shadow-2xl">
                  <div className="text-xs font-mono font-bold text-blue-300">
                    ⚓ NO WARSHIPS DEPLOYED
                  </div>
                  <div className="text-[11px] text-stone-300">
                    Click anywhere on the sea to deploy battleships, or select a Preset Formation above.
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Golden Den Den Mushi Controller & Ship Customizer (1 Column) */}
        <div className="space-y-4">
          {/* THE GOLDEN DEN DEN MUSHI (ゴールデン電伝虫) AUTHORIZATION DEVICE */}
          <div className="p-5 rounded-3xl bg-gradient-to-b from-stone-900 via-amber-950/30 to-stone-950 border-2 border-amber-500/60 shadow-2xl space-y-4 relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-amber-900/40 pb-2">
              <div className="flex items-center gap-2">
                <span className="text-2xl filter drop-shadow-[0_0_8px_rgba(245,158,11,0.8)]">
                  🐌
                </span>
                <div>
                  <h3 className="font-serif font-black text-sm text-amber-200">
                    Golden Den Den Mushi
                  </h3>
                  <span className="text-[10px] font-mono text-amber-400/80">
                    ゴールデン電伝虫 • Buster Call Key
                  </span>
                </div>
              </div>
              <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                isBombarding ? 'bg-red-950 text-red-300 border border-red-600 animate-pulse' : 'bg-amber-950 text-amber-300 border border-amber-600/40'
              }`}>
                {isBombarding ? 'TRANSMITTING' : 'LOCKED'}
              </span>
            </div>

            <p className="text-[11px] text-stone-300 leading-snug">
              Unilateral military authorization granted only to Marine Admirals or delegated World Government agents.
            </p>

            {/* Interactive Safety Latch & Push Button */}
            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between text-[10px] font-mono text-stone-400">
                <span>1. Safety Lock:</span>
                <button
                  type="button"
                  onClick={() => {
                    setIsLatchingOpen(!isLatchingOpen);
                    playTacticalSound('click');
                  }}
                  className={`px-2 py-0.5 rounded font-bold transition ${
                    isLatchingOpen
                      ? 'bg-red-950 text-red-300 border border-red-700'
                      : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
                  }`}
                >
                  {isLatchingOpen ? '🔓 Latch Open' : '🔒 Safety Latch Closed'}
                </button>
              </div>

              {/* The Big Red/Gold Button */}
              <button
                type="button"
                disabled={!isLatchingOpen}
                onClick={handleTriggerGoldenDenDenMushi}
                className={`w-full py-4 px-4 rounded-2xl font-mono font-black text-sm tracking-wide shadow-2xl transition-all flex flex-col items-center justify-center gap-1 text-center ${
                  !isLatchingOpen
                    ? 'bg-stone-800 text-stone-500 cursor-not-allowed opacity-60 border border-stone-700'
                    : isBombarding
                    ? 'bg-gradient-to-r from-red-600 via-orange-600 to-red-600 hover:from-red-500 hover:to-orange-500 text-white border-2 border-red-400 animate-pulse shadow-red-950/80'
                    : 'bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 hover:from-amber-400 hover:to-yellow-400 text-stone-950 border-2 border-amber-300 shadow-amber-950/80 active:scale-95'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Radio className={`w-5 h-5 ${isBombarding ? 'animate-ping' : ''}`} />
                  <span>{isBombarding ? 'CEASEFIRE / HALT SHELLING' : 'AUTHORIZE BUSTER CALL'}</span>
                </div>
                <span className="text-[10px] font-normal tracking-normal opacity-90">
                  {isBombarding ? 'Press to recall naval fleet' : 'Press golden transmitter to initiate'}
                </span>
              </button>
            </div>
          </div>

          {/* Selected Ship Inspector & Controls */}
          {selectedShipId && (
            <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800 space-y-3">
              {(() => {
                const ship = placedShips.find((s) => s.id === selectedShipId);
                if (!ship) return null;
                const shipClass = WARSHIP_CLASSES.find((c) => c.id === ship.classId) || WARSHIP_CLASSES[0];

                return (
                  <>
                    <div className="flex items-center justify-between border-b border-stone-800 pb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{shipClass.icon}</span>
                        <div>
                          <h4 className="font-serif font-bold text-xs text-white">
                            {ship.name}
                          </h4>
                          <span className="text-[10px] font-mono text-stone-400">
                            {shipClass.tier} • {shipClass.caliber}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => handleRemoveShip(ship.id, e)}
                        className="p-1 rounded-lg bg-red-950/60 hover:bg-red-900 text-red-300 border border-red-800 transition"
                        title="Remove Ship"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Ship Details */}
                    <div className="space-y-1.5 text-[11px] text-stone-300">
                      <div className="flex justify-between">
                        <span className="text-stone-500 font-mono">Location:</span>
                        <span className="font-mono text-stone-200">X: {ship.x}% | Y: {ship.y}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-500 font-mono">Shells Fired:</span>
                        <span className="font-mono text-amber-400 font-bold">{ship.shotsFired}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-500 font-mono">Crew Complement:</span>
                        <span className="font-mono text-stone-200">{shipClass.crewComplement} Marines</span>
                      </div>
                    </div>

                    {/* Assign Commander */}
                    <div className="space-y-1 pt-1">
                      <span className="text-[10px] font-mono uppercase text-stone-400 block">
                        Assigned Flagship Officer:
                      </span>
                      <select
                        value={ship.commanderName}
                        onChange={(e) => handleChangeCommander(ship.id, e.target.value, 'Vice Admiral')}
                        className="w-full px-2.5 py-1.5 rounded-xl bg-stone-950 border border-stone-700 text-xs font-mono text-stone-200 outline-none"
                      >
                        {['Momonga', 'Doberman', 'Onigumo', 'Strawberry', 'Yamakaji', 'John Giant', 'Bastille', 'Smoker', 'Garp', 'Kuzan (Aokiji)', 'Sakazuki (Akainu)'].map((cmdr) => (
                          <option key={cmdr} value={cmdr}>
                            Vice Admiral {cmdr}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Heading Angle Adjuster */}
                    <div className="space-y-1 pt-1">
                      <div className="flex justify-between text-[10px] font-mono text-stone-400">
                        <span>Heading Direction:</span>
                        <span className="text-amber-400">{ship.heading}°</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleRotateShip(ship.id, -15)}
                          className="px-2 py-1 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-mono font-bold"
                        >
                          ↺ -15°
                        </button>
                        <input
                          type="range"
                          min="0"
                          max="360"
                          value={ship.heading}
                          onChange={(e) => handleRotateShip(ship.id, Number(e.target.value) - ship.heading)}
                          className="flex-1 accent-amber-500"
                        />
                        <button
                          type="button"
                          onClick={() => handleRotateShip(ship.id, 15)}
                          className="px-2 py-1 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-mono font-bold"
                        >
                          +15° ↻
                        </button>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {/* Real-time Rolling Combat Log */}
          <div className="p-4 rounded-2xl bg-stone-900/90 border border-stone-800 space-y-2">
            <div className="flex items-center justify-between border-b border-stone-800 pb-1.5">
              <span className="text-[10px] uppercase font-mono font-bold text-stone-400 flex items-center gap-1.5">
                <Radio className="w-3 h-3 text-cyan-400" />
                <span>Naval Operations Log</span>
              </span>
              <span className="text-[9px] font-mono text-stone-500">Live Telemetry</span>
            </div>

            <div className="h-44 overflow-y-auto space-y-1.5 pr-1 font-mono text-[10px] scrollbar-thin scrollbar-thumb-stone-700">
              {combatLogs.length === 0 ? (
                <div className="text-stone-500 italic py-4 text-center">
                  Awaiting operational orders. Standby.
                </div>
              ) : (
                combatLogs.map((log) => (
                  <div
                    key={log.id}
                    className={`p-1.5 rounded-lg border leading-tight ${
                      log.type === 'alert'
                        ? 'bg-red-950/40 text-red-200 border-red-800/60'
                        : log.type === 'warn'
                        ? 'bg-amber-950/40 text-amber-200 border-amber-800/50'
                        : 'bg-stone-950/60 text-stone-300 border-stone-800'
                    }`}
                  >
                    <span className="text-stone-500 mr-1.5">[{log.time}]</span>
                    <span>{log.text}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Buster Call Lore & History Dossier Modal */}
      {showLoreModal && (
        <div
          onClick={() => setShowLoreModal(false)}
          className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-2xl w-full rounded-3xl bg-stone-900 border border-stone-700 shadow-2xl p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🚨</span>
                <div>
                  <h3 className="font-serif font-black text-lg text-white">
                    Buster Call (バスターコール) Military Canon
                  </h3>
                  <span className="text-xs font-mono text-amber-400">
                    Highest Military Sanction of the World Government
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowLoreModal(false)}
                className="p-1 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-stone-300 leading-relaxed">
              <div className="p-3 rounded-xl bg-red-950/30 border border-red-900/50 space-y-1">
                <strong className="text-red-400 font-mono uppercase block text-[10px]">
                  Naval Composition Doctrine:
                </strong>
                <p>
                  A standard Buster Call consists of <strong>10 of the heaviest Marine battleships</strong> commanded directly by <strong>5 elite Vice Admirals</strong>. The order grants supreme military discretion to annihilate any designated geographic target off the face of the Earth.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-serif font-bold text-sm text-amber-300">
                  Canonical Buster Call Incidents:
                </h4>
                <ul className="space-y-2">
                  <li className="p-2.5 rounded-xl bg-stone-950 border border-stone-800 space-y-1">
                    <div className="flex justify-between font-bold text-stone-200">
                      <span>1. The Ohara Incident (22 Years Ago)</span>
                      <span className="font-mono text-amber-400">West Blue</span>
                    </div>
                    <p className="text-[11px] text-stone-400">
                      Spandine invoked the Golden Den Den Mushi provided by Fleet Admiral Sengoku. Vice Admirals Sakazuki (Akainu) and Kuzan (Aokiji) led the bombardment. The Tree of Knowledge was burned, and Sakazuki ordered the destruction of a civilian evacuation ship under Absolute Justice.
                    </p>
                  </li>

                  <li className="p-2.5 rounded-xl bg-stone-950 border border-stone-800 space-y-1">
                    <div className="flex justify-between font-bold text-stone-200">
                      <span>2. Judicial Island Enies Lobby (Water 7 Saga)</span>
                      <span className="font-mono text-amber-400">Paradise</span>
                    </div>
                    <p className="text-[11px] text-stone-400">
                      CP9 Chief Spandam accidentally pressed the golden transmitter given by Admiral Aokiji. Vice Admirals Momonga, Doberman, Onigumo, Strawberry, and Yamakaji laid waste to Enies Lobby, demolishing the Courthouse and Tower of Justice.
                    </p>
                  </li>

                  <li className="p-2.5 rounded-xl bg-stone-950 border border-stone-800 space-y-1">
                    <div className="flex justify-between font-bold text-stone-200">
                      <span>3. Future Island Egghead Siege (Final Saga)</span>
                      <span className="font-mono text-amber-400">New World</span>
                    </div>
                    <p className="text-[11px] text-stone-400">
                      The largest naval mobilization in human history: 100 warships including 9 Vice Admirals, Admiral Kizaru, and Five Elders member Saint Jaygarcia Saturn encircled Dr. Vegapunk’s laboratory to prevent the broadcast of the Void Century truth.
                    </p>
                  </li>
                </ul>
              </div>

              <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-900/40 text-[11px] text-amber-200/90 italic">
                "Justice will prevail, you say? But of course it will! Whoever wins becomes Justice!" — Donquixote Doflamingo at Marineford
              </div>
            </div>

            <div className="text-right pt-2 border-t border-stone-800">
              <button
                type="button"
                onClick={() => setShowLoreModal(false)}
                className="px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-white font-mono text-xs font-bold transition"
              >
                Close Intel Dossier
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

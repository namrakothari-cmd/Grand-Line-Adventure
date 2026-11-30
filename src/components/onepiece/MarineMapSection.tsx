import React, { useState, useRef, useEffect } from 'react';
import {
  Compass,
  Shield,
  Anchor,
  Skull,
  Radio,
  AlertTriangle,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Eye,
  Crosshair,
  Flame,
  Volume2,
  VolumeX,
  ExternalLink,
  ChevronRight,
  Info,
  Ship,
  Navigation,
  Sparkles,
  MapPin,
  X
} from 'lucide-react';
import {
  MARINE_LOCATIONS,
  ACTIVE_MARINE_FLEETS,
  BUSTER_CALL_STEPS,
  WORLD_SEAS,
  MarineLocation,
  MarineFleetPatrol,
} from '../../data/marineMapData';
import { ALL_CHARACTERS, PirateCharacter } from '../../data/onePieceData';
import { BusterCallSimulation } from './BusterCallSimulation';

interface MarineMapSectionProps {
  onSelectCharacter?: (char: PirateCharacter) => void;
}

export const MarineMapSection: React.FC<MarineMapSectionProps> = ({ onSelectCharacter }) => {
  // View mode: Tactical Nautical Chart vs Interactive Warship Placement & Bombardment Simulator
  const [viewMode, setViewMode] = useState<'chart' | 'simulation'>('chart');

  // Navigation & Filtering
  const [selectedSea, setSelectedSea] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedLocation, setSelectedLocation] = useState<MarineLocation | null>(
    MARINE_LOCATIONS.find((l) => l.id === 'marineford-new') || MARINE_LOCATIONS[0]
  );
  const [selectedFleet, setSelectedFleet] = useState<MarineFleetPatrol | null>(null);

  // Zoom and Pan
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Map Layer Toggles
  const [showFleets, setShowFleets] = useState<boolean>(true);
  const [showTaraiCurrent, setShowTaraiCurrent] = useState<boolean>(true);
  const [showCalmBelt, setShowCalmBelt] = useState<boolean>(true);
  const [showGridCoords, setShowGridCoords] = useState<boolean>(true);

  // Buster Call Simulation State
  const [isBusterCallActive, setIsBusterCallActive] = useState<boolean>(false);
  const [busterCallTarget, setBusterCallTarget] = useState<MarineLocation | null>(null);
  const [busterCallStep, setBusterCallStep] = useState<number>(0);
  const [audioMuted, setAudioMuted] = useState<boolean>(false);

  const mapContainerRef = useRef<HTMLDivElement>(null);

  // Web Audio Synthesizer for Tactical Den Den Mushi & Siren FX
  const playSynthesizedTone = (type: 'den-den' | 'alarm' | 'cannon' | 'click') => {
    if (audioMuted) return;
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      const now = ctx.currentTime;

      if (type === 'den-den') {
        // "Puru-puru-puru" transponder snail ring tone
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(660, now);
        osc.frequency.setValueAtTime(780, now + 0.1);
        osc.frequency.setValueAtTime(660, now + 0.2);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.35);
      } else if (type === 'alarm') {
        // Red alert warble
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(400, now + 0.4);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.4);
      } else if (type === 'cannon') {
        // Deep boom for naval artillery
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.exponentialRampToValueAtTime(30, now + 0.5);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.5);
      }
    } catch {
      // AudioContext unavailable in silent environments
    }
  };

  // Buster Call Step Sequencer
  useEffect(() => {
    let timer: any;
    if (isBusterCallActive) {
      playSynthesizedTone('alarm');
      timer = setInterval(() => {
        setBusterCallStep((prev) => {
          if (prev < BUSTER_CALL_STEPS.length - 1) {
            playSynthesizedTone('cannon');
            return prev + 1;
          }
          return prev;
        });
      }, 4500);
    } else {
      setBusterCallStep(0);
    }
    return () => clearInterval(timer);
  }, [isBusterCallActive]);

  const handleStartBusterCall = (location: MarineLocation) => {
    setBusterCallTarget(location);
    setIsBusterCallActive(true);
    setBusterCallStep(0);
    playSynthesizedTone('den-den');
  };

  const handleCancelBusterCall = () => {
    setIsBusterCallActive(false);
    setBusterCallTarget(null);
    setBusterCallStep(0);
  };

  // Filter Locations
  const filteredLocations = MARINE_LOCATIONS.filter((loc) => {
    const matchesSea = selectedSea === 'all' || loc.sea === selectedSea;
    const matchesCategory =
      selectedCategory === 'all' ||
      (selectedCategory === 'marine' && (loc.category === 'marine-hq' || loc.category === 'marine-base')) ||
      (selectedCategory === 'government' && loc.category === 'world-government') ||
      (selectedCategory === 'pirates' && loc.category === 'pirate-stronghold') ||
      (selectedCategory === 'incidents' && loc.category === 'historical-incident');
    return matchesSea && matchesCategory;
  });

  // Zoom Controls
  const handleZoomIn = () => setZoomLevel((z) => Math.min(z + 0.3, 2.5));
  const handleZoomOut = () => setZoomLevel((z) => Math.max(z - 0.3, 0.7));
  const handleResetZoom = () => {
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
  };

  // Mouse Drag to Pan
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - panOffset.x, y: e.clientY - panOffset.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPanOffset({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => setIsDragging(false);

  // Jump presets
  const handleJumpToSector = (x: number, y: number) => {
    setZoomLevel(1.6);
    // Center pan offset on target location relative to 50, 50 center
    setPanOffset({
      x: (50 - x) * 8,
      y: (50 - y) * 6,
    });
  };

  if (viewMode === 'simulation') {
    return (
      <section className="space-y-6 animate-in fade-in">
        <div className="flex items-center justify-between border-b border-stone-800 pb-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setViewMode('chart')}
              className="px-3.5 py-1.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-stone-200 border border-stone-700 font-mono text-xs font-bold transition flex items-center gap-1.5 shadow"
            >
              <span>← Return to World Nautical Chart</span>
            </button>
            <span className="text-stone-600 hidden sm:inline">•</span>
            <span className="text-xs font-mono text-amber-400 font-bold hidden sm:inline">
              Interactive Warship Placement & Bombardment Simulation
            </span>
          </div>
        </div>
        <BusterCallSimulation onNavigateToMap={() => setViewMode('chart')} />
      </section>
    );
  }

  return (
    <section className="space-y-6">
      {/* Header and Tactical Alert Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">⚓</span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black tracking-tight text-stone-100 flex items-center gap-2">
              <span>Marine Headquarters Tactical Nautical Chart</span>
            </h2>
          </div>
          <p className="text-xs text-stone-400 mt-1">
            Global maritime surveillance grid • Fleet Admiral Sakazuki Command • Grand Line, 4 Blues & Red Line
          </p>
        </div>

        {/* Global Alert, Mode Switcher & Audio Toggle */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            type="button"
            onClick={() => setViewMode('simulation')}
            className="px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold bg-gradient-to-r from-red-600 via-red-700 to-amber-700 hover:from-red-500 hover:to-amber-600 text-white shadow-lg shadow-red-950/60 border border-red-500/60 transition flex items-center gap-1.5"
          >
            <Flame className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            <span>Launch Buster Call Simulator</span>
          </button>

          <button
            type="button"
            onClick={() => setAudioMuted(!audioMuted)}
            className="px-3 py-1.5 rounded-xl text-xs font-mono bg-stone-900 border border-stone-800 text-stone-400 hover:text-stone-200 transition flex items-center gap-1.5"
            title={audioMuted ? 'Unmute Tactical Audio' : 'Mute Tactical Audio'}
          >
            {audioMuted ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5 text-amber-400" />}
            <span>{audioMuted ? 'Audio Off' : 'Audio On'}</span>
          </button>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-950/60 border border-blue-500/40 text-blue-200 text-xs font-mono">
            <Radio className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
            <span>HQ STATUS: DEFCON 1</span>
          </div>
        </div>
      </div>

      {/* Cross Guild Target Intelligence Ticker */}
      <div className="bg-red-950/40 border border-red-800/50 rounded-2xl p-3 text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-inner">
        <div className="flex items-center gap-2 text-red-300 font-semibold">
          <AlertTriangle className="w-4 h-4 text-red-400 flex-shrink-0 animate-bounce" />
          <span className="uppercase tracking-wider font-mono text-[11px] text-red-400">
            Cross Guild Bounty Alert:
          </span>
          <span className="text-stone-300">
            Bounties active on Fleet Admiral Sakazuki (฿5B), Admirals Kizaru/Fujitora/Ryokugyu (฿3B), Hero Garp (฿3B), Captain Koby (5 Stars / ฿500M).
          </span>
        </div>
        <div className="text-[11px] font-mono text-amber-400/90 whitespace-nowrap">
          Order: Neutralize Buggy, Mihawk, & Crocodile
        </div>
      </div>

      {/* Map Control Toolbar: Seas & Categories */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-stone-900/60 backdrop-blur-md p-3 rounded-2xl border border-stone-800">
        {/* Sea Sector Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1">
          {WORLD_SEAS.map((sea) => (
            <button
              key={sea.id}
              type="button"
              onClick={() => setSelectedSea(sea.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition flex items-center gap-1.5 border ${
                selectedSea === sea.id
                  ? 'bg-blue-600 text-white border-blue-400 shadow-md shadow-blue-950/40'
                  : 'bg-stone-950/60 text-stone-400 hover:text-stone-200 border-stone-800'
              }`}
            >
              <span>{sea.icon}</span>
              <span>{sea.name}</span>
            </button>
          ))}
        </div>

        {/* Tactical Layer Toggles */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowFleets(!showFleets)}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-mono transition flex items-center gap-1.5 border ${
              showFleets ? 'bg-amber-950/80 text-amber-300 border-amber-500/50' : 'bg-stone-950 text-stone-500 border-stone-800'
            }`}
          >
            <Ship className="w-3.5 h-3.5" />
            <span>Admirals ({ACTIVE_MARINE_FLEETS.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setShowTaraiCurrent(!showTaraiCurrent)}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-mono transition flex items-center gap-1.5 border ${
              showTaraiCurrent ? 'bg-cyan-950/80 text-cyan-300 border-cyan-500/50' : 'bg-stone-950 text-stone-500 border-stone-800'
            }`}
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>Tarai Current</span>
          </button>

          <button
            type="button"
            onClick={() => setShowCalmBelt(!showCalmBelt)}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-mono transition flex items-center gap-1.5 border ${
              showCalmBelt ? 'bg-purple-950/80 text-purple-300 border-purple-500/50' : 'bg-stone-950 text-stone-500 border-stone-800'
            }`}
          >
            <span>🐉</span>
            <span>Calm Belt</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Interactive Map + Intel Dossier Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ================= MAP CANVAS CONTAINER (8 Cols) ================= */}
        <div className="lg:col-span-8 flex flex-col space-y-3">
          <div
            ref={mapContainerRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            className={`relative w-full h-[620px] rounded-3xl overflow-hidden border border-amber-900/40 bg-gradient-to-br from-[#030914] via-[#051126] to-[#020610] shadow-2xl select-none ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            {/* Nautical Compass Rose Background */}
            <div className="absolute top-6 left-6 pointer-events-none opacity-20 text-blue-300">
              <Compass className="w-36 h-36 stroke-[1]" />
            </div>

            {/* Scale & Coordinate Header Overlay */}
            <div className="absolute top-4 left-4 z-20 flex items-center gap-3 bg-stone-950/85 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-stone-800 text-[11px] font-mono text-stone-300 shadow-lg">
              <div className="flex items-center gap-1.5 text-blue-400 font-bold">
                <Crosshair className="w-3.5 h-3.5" />
                <span>GRID: {selectedLocation?.gridCode || 'GLOBAL'}</span>
              </div>
              <span className="text-stone-600">|</span>
              <span className="text-stone-400">ZOOM: {Math.round(zoomLevel * 100)}%</span>
              <span className="text-stone-600">|</span>
              <span className="text-amber-400">{filteredLocations.length} SECTORS</span>
            </div>

            {/* Map Action Tools (Zoom in / out / reset) */}
            <div className="absolute top-4 right-4 z-20 flex flex-col gap-1.5 bg-stone-950/85 backdrop-blur-md p-1.5 rounded-2xl border border-stone-800 shadow-xl">
              <button
                type="button"
                onClick={handleZoomIn}
                className="w-8 h-8 rounded-xl bg-stone-900 hover:bg-stone-800 text-stone-200 flex items-center justify-center transition"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleZoomOut}
                className="w-8 h-8 rounded-xl bg-stone-900 hover:bg-stone-800 text-stone-200 flex items-center justify-center transition"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleResetZoom}
                className="w-8 h-8 rounded-xl bg-stone-900 hover:bg-stone-800 text-stone-200 flex items-center justify-center transition"
                title="Reset Map Position"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Sector Jump Buttons (Bottom Left Overlay) */}
            <div className="absolute bottom-4 left-4 z-20 flex items-center gap-1.5 bg-stone-950/85 backdrop-blur-md px-3 py-2 rounded-2xl border border-stone-800 text-xs shadow-xl overflow-x-auto max-w-[85%] scrollbar-none">
              <span className="text-[10px] font-mono text-stone-500 uppercase tracking-wider">Fast Jump:</span>
              <button
                type="button"
                onClick={() => handleJumpToSector(55, 50)}
                className="px-2 py-1 rounded-lg bg-blue-950 text-blue-200 border border-blue-800 hover:bg-blue-900 text-[11px] font-mono whitespace-nowrap"
              >
                New Marineford
              </button>
              <button
                type="button"
                onClick={() => handleJumpToSector(44, 49)}
                className="px-2 py-1 rounded-lg bg-stone-900 text-stone-200 border border-stone-700 hover:bg-stone-800 text-[11px] font-mono whitespace-nowrap"
              >
                Old Marineford
              </button>
              <button
                type="button"
                onClick={() => handleJumpToSector(82, 48)}
                className="px-2 py-1 rounded-lg bg-emerald-950 text-emerald-200 border border-emerald-800 hover:bg-emerald-900 text-[11px] font-mono whitespace-nowrap"
              >
                Egghead
              </button>
              <button
                type="button"
                onClick={() => handleJumpToSector(75, 52)}
                className="px-2 py-1 rounded-lg bg-purple-950 text-purple-200 border border-purple-800 hover:bg-purple-900 text-[11px] font-mono whitespace-nowrap"
              >
                Wano
              </button>
              <button
                type="button"
                onClick={() => handleJumpToSector(50, 46)}
                className="px-2 py-1 rounded-lg bg-yellow-950 text-yellow-200 border border-yellow-800 hover:bg-yellow-900 text-[11px] font-mono whitespace-nowrap"
              >
                Mary Geoise
              </button>
              <button
                type="button"
                onClick={() => handleJumpToSector(70, 47)}
                className="px-2 py-1 rounded-lg bg-violet-950 text-violet-200 border border-violet-800 hover:bg-violet-900 text-[11px] font-mono whitespace-nowrap"
              >
                Hachinosu
              </button>
            </div>

            {/* ================= SVG TRANSFORMED LAYER ================= */}
            <div
              style={{
                transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoomLevel})`,
                transformOrigin: '50% 50%',
                transition: isDragging ? 'none' : 'transform 0.25s ease-out',
                width: '100%',
                height: '100%',
              }}
              className="absolute inset-0 w-full h-full"
            >
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  {/* Grid Pattern */}
                  <pattern id="marine-grid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(56, 189, 248, 0.07)" strokeWidth="0.2" />
                  </pattern>

                  {/* Red Line Gradient */}
                  <linearGradient id="redline-grad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#7f1d1d" stopOpacity="0.85" />
                    <stop offset="50%" stopColor="#b91c1c" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#7f1d1d" stopOpacity="0.85" />
                  </linearGradient>

                  {/* Grand Line Ocean Flow Gradient */}
                  <linearGradient id="grandline-flow" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#0369a1" stopOpacity="0.2" />
                    <stop offset="50%" stopColor="#0284c7" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#0369a1" stopOpacity="0.2" />
                  </linearGradient>

                  {/* Calm Belt Shadow */}
                  <linearGradient id="calm-belt-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#581c87" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#3b0764" stopOpacity="0.3" />
                  </linearGradient>
                </defs>

                {/* Ocean Grid Background */}
                <rect width="100" height="100" fill="url(#marine-grid)" />

                {/* 4 Blues Geographical Labels */}
                <text x="20" y="25" fill="#38bdf8" fontSize="2.8" opacity="0.35" fontFamily="monospace" fontWeight="bold">
                  NORTH BLUE
                </text>
                <text x="20" y="78" fill="#38bdf8" fontSize="2.8" opacity="0.35" fontFamily="monospace" fontWeight="bold">
                  WEST BLUE
                </text>
                <text x="75" y="25" fill="#38bdf8" fontSize="2.8" opacity="0.35" fontFamily="monospace" fontWeight="bold">
                  SOUTH BLUE
                </text>
                <text x="75" y="78" fill="#38bdf8" fontSize="2.8" opacity="0.35" fontFamily="monospace" fontWeight="bold">
                  EAST BLUE
                </text>

                {/* CALM BELT (Upper and Lower Strips flanking Grand Line) */}
                {showCalmBelt && (
                  <>
                    {/* Northern Calm Belt */}
                    <rect x="0" y="38" width="100" height="5" fill="url(#calm-belt-grad)" stroke="#a855f7" strokeWidth="0.1" strokeDasharray="0.5 0.5" />
                    <text x="3" y="41.5" fill="#c084fc" fontSize="1.6" opacity="0.6" fontFamily="monospace">
                      CALM BELT (SEA KING NEST - SEASTONE KEELS REQUIRED)
                    </text>

                    {/* Southern Calm Belt */}
                    <rect x="0" y="57" width="100" height="5" fill="url(#calm-belt-grad)" stroke="#a855f7" strokeWidth="0.1" strokeDasharray="0.5 0.5" />
                    <text x="3" y="60.5" fill="#c084fc" fontSize="1.6" opacity="0.6" fontFamily="monospace">
                      CALM BELT (SEA KING TERRITORY - NO WIND OR OCEAN CURRENTS)
                    </text>
                  </>
                )}

                {/* GRAND LINE HIGHWAY (Horizontal Belt y: 43 to 57) */}
                <rect x="0" y="43" width="100" height="14" fill="url(#grandline-flow)" stroke="rgba(56, 189, 248, 0.3)" strokeWidth="0.2" />

                {/* Grand Line Sub-Labels */}
                <text x="24" y="45.5" fill="#38bdf8" fontSize="2.2" opacity="0.75" fontFamily="monospace" fontWeight="bold">
                  PARADISE (FIRST HALF)
                </text>
                <text x="65" y="45.5" fill="#f59e0b" fontSize="2.2" opacity="0.75" fontFamily="monospace" fontWeight="bold">
                  NEW WORLD (SHINSEKAI - SECOND HALF)
                </text>

                {/* RED LINE CONTINENTAL BARRIER (Vertical Strip x: 48 to 52) */}
                <rect x="48.5" y="0" width="3" height="100" fill="url(#redline-grad)" stroke="#ef4444" strokeWidth="0.3" filter="drop-shadow(0 0 2px rgba(239, 68, 68, 0.4))" />
                <text x="50" y="15" fill="#fecaca" fontSize="2" opacity="0.85" fontFamily="serif" fontWeight="bold" textAnchor="middle" transform="rotate(-90, 50, 15)">
                  RED LINE (10,000 METERS HIGH)
                </text>
                <text x="50" y="85" fill="#fecaca" fontSize="2" opacity="0.85" fontFamily="serif" fontWeight="bold" textAnchor="middle" transform="rotate(-90, 50, 85)">
                  RED LINE CONTINENT
                </text>

                {/* TARAI CURRENT (Whirlpool Triangle connecting Enies Lobby, Impel Down, Marineford) */}
                {showTaraiCurrent && (
                  <g className="opacity-75">
                    {/* Path connecting Enies Lobby (35, 47), Impel Down (38, 53), Marineford (44, 49) */}
                    <polygon
                      points="35,47 38,53 44,49"
                      fill="rgba(6, 182, 212, 0.08)"
                      stroke="#06b6d4"
                      strokeWidth="0.4"
                      strokeDasharray="1.2 0.8"
                      className="animate-pulse"
                    />
                    <text x="39" y="50" fill="#22d3ee" fontSize="1.3" opacity="0.8" fontFamily="monospace" textAnchor="middle">
                      TARAI CURRENT (GATES OF JUSTICE)
                    </text>
                  </g>
                )}

                {/* Active Admiral Fleet Patrol Vectors */}
                {showFleets &&
                  ACTIVE_MARINE_FLEETS.map((fleet) => {
                    const pointsStr = fleet.routePoints.map((p) => `${p.x},${p.y}`).join(' ');
                    return (
                      <g key={fleet.id}>
                        <polygon
                          points={pointsStr}
                          fill="rgba(234, 179, 8, 0.05)"
                          stroke={fleet.alertLevel === 'Code Red' ? '#ef4444' : '#eab308'}
                          strokeWidth="0.3"
                          strokeDasharray="0.8 0.5"
                          opacity="0.7"
                        />
                        {/* Current Fleet Flagship Position */}
                        <circle
                          cx={fleet.routePoints[0].x}
                          cy={fleet.routePoints[0].y}
                          r="1.1"
                          fill={fleet.alertLevel === 'Code Red' ? '#ef4444' : '#eab308'}
                          className="animate-ping opacity-60"
                        />
                        <circle
                          cx={fleet.routePoints[0].x}
                          cy={fleet.routePoints[0].y}
                          r="0.9"
                          fill="#1e293b"
                          stroke={fleet.alertLevel === 'Code Red' ? '#ef4444' : '#eab308'}
                          strokeWidth="0.3"
                          cursor="pointer"
                          onClick={() => setSelectedFleet(fleet)}
                        />
                      </g>
                    );
                  })}

                {/* Buster Call Active Target Bombardment Rings */}
                {isBusterCallActive && busterCallTarget && (
                  <g>
                    <circle
                      cx={busterCallTarget.coordinates.x}
                      cy={busterCallTarget.coordinates.y}
                      r="4.5"
                      fill="none"
                      stroke="#ef4444"
                      strokeWidth="0.4"
                      className="animate-ping"
                    />
                    <circle
                      cx={busterCallTarget.coordinates.x}
                      cy={busterCallTarget.coordinates.y}
                      r="7.5"
                      fill="rgba(239, 68, 68, 0.15)"
                      stroke="#dc2626"
                      strokeWidth="0.5"
                      strokeDasharray="1 1"
                    />
                    <text
                      x={busterCallTarget.coordinates.x}
                      y={busterCallTarget.coordinates.y - 4}
                      fill="#f87171"
                      fontSize="1.6"
                      fontFamily="monospace"
                      fontWeight="bold"
                      textAnchor="middle"
                    >
                      ⚠️ BUSTER CALL ZONE ({busterCallTarget.name})
                    </text>
                  </g>
                )}
              </svg>

              {/* ================= LOCATION HTML MARKERS OVERLAY ================= */}
              {filteredLocations.map((loc) => {
                const isSelected = selectedLocation?.id === loc.id;
                const isBusterTarget = isBusterCallActive && busterCallTarget?.id === loc.id;

                let iconSymbol = '📍';
                if (loc.category === 'marine-hq') iconSymbol = '⚓';
                else if (loc.category === 'marine-base') iconSymbol = '🛡️';
                else if (loc.category === 'world-government') iconSymbol = '👑';
                else if (loc.category === 'pirate-stronghold') iconSymbol = '☠️';
                else if (loc.category === 'historical-incident') iconSymbol = '💥';
                else if (loc.category === 'civilian-nation') iconSymbol = '🏝️';

                return (
                  <div
                    key={loc.id}
                    onClick={() => {
                      setSelectedLocation(loc);
                      playSynthesizedTone('click');
                    }}
                    style={{
                      left: `${loc.coordinates.x}%`,
                      top: `${loc.coordinates.y}%`,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all z-10 group ${
                      isSelected ? 'scale-125 z-30' : 'hover:scale-115'
                    }`}
                  >
                    {/* Outer Pulse Glow */}
                    <div
                      style={{ backgroundColor: loc.badgeColor }}
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs shadow-lg transition-all ${
                        isSelected
                          ? 'ring-4 ring-white shadow-xl shadow-amber-500/50 scale-110'
                          : isBusterTarget
                          ? 'ring-4 ring-red-500 animate-pulse'
                          : 'ring-1 ring-stone-900 group-hover:ring-2 group-hover:ring-amber-400'
                      }`}
                    >
                      <span className="text-[11px] leading-none drop-shadow">{iconSymbol}</span>
                    </div>

                    {/* Marker Tooltip Label */}
                    <div
                      className={`absolute top-full left-1/2 -translate-x-1/2 mt-1 px-2 py-0.5 rounded-md text-[10px] font-mono whitespace-nowrap pointer-events-none transition-all ${
                        isSelected
                          ? 'bg-amber-400 text-stone-950 font-bold opacity-100 shadow-md'
                          : 'bg-stone-950/90 text-stone-300 border border-stone-800 opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      {loc.name.split(' (')[0]}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Map Legend & Sector Categories */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs bg-stone-900/50 p-3 rounded-2xl border border-stone-800/80">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-stone-400 font-mono text-[11px] uppercase tracking-wider">Legend:</span>
              <div className="flex items-center gap-1.5 text-blue-400">
                <span>⚓</span>
                <span>Marine HQ</span>
              </div>
              <div className="flex items-center gap-1.5 text-sky-400">
                <span>🛡️</span>
                <span>Bases (G-1 to G-14)</span>
              </div>
              <div className="flex items-center gap-1.5 text-amber-400">
                <span>👑</span>
                <span>World Gov / Mary Geoise</span>
              </div>
              <div className="flex items-center gap-1.5 text-purple-400">
                <span>☠️</span>
                <span>Pirate / Emperor Strongholds</span>
              </div>
              <div className="flex items-center gap-1.5 text-red-400">
                <span>💥</span>
                <span>Buster Call Incident Sites</span>
              </div>
            </div>

            <div className="text-[11px] font-mono text-stone-400">
              Drag to pan • Scroll/buttons to zoom
            </div>
          </div>
        </div>

        {/* ================= INTEL DOSSIER & BUSTER CALL DRAWER (4 Cols) ================= */}
        <div className="lg:col-span-4 space-y-4">
          {/* Buster Call Status / Trigger Panel */}
          {isBusterCallActive && busterCallTarget ? (
            <div className="rounded-3xl p-5 bg-gradient-to-b from-red-950 via-stone-900 to-stone-950 border-2 border-red-500 shadow-2xl shadow-red-950/80 space-y-4 animate-pulse">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-red-400 font-bold font-mono text-xs uppercase tracking-wider">
                  <Flame className="w-4 h-4 text-red-500 animate-bounce" />
                  <span>BUSTER CALL IN PROGRESS</span>
                </div>
                <button
                  type="button"
                  onClick={handleCancelBusterCall}
                  className="p-1 rounded-lg text-stone-400 hover:text-stone-200 hover:bg-stone-800 transition"
                  title="Abort Directive"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div>
                <h3 className="text-lg font-serif font-bold text-stone-100">
                  Target: {busterCallTarget.name}
                </h3>
                <p className="text-xs font-mono text-red-300 mt-0.5">
                  Sector: {busterCallTarget.gridCode} ({busterCallTarget.sea})
                </p>
              </div>

              {/* Progress Steps */}
              <div className="space-y-2">
                {BUSTER_CALL_STEPS.map((step, idx) => {
                  const isCurrent = busterCallStep === idx;
                  const isCompleted = busterCallStep > idx;

                  return (
                    <div
                      key={step.step}
                      className={`p-2.5 rounded-xl border text-xs transition ${
                        isCurrent
                          ? 'bg-red-900/60 border-red-500 text-stone-100 shadow-md ring-1 ring-red-400/50'
                          : isCompleted
                          ? 'bg-stone-950/60 border-emerald-500/40 text-stone-300'
                          : 'bg-stone-950/40 border-stone-800/80 text-stone-500'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span className="font-bold">
                          Phase {step.step}: {step.title}
                        </span>
                        <span>{isCompleted ? '✓ EXECUTED' : isCurrent ? '⚠️ ENGAGED' : 'PENDING'}</span>
                      </div>
                      <p className="text-[11px] text-stone-300 mt-1 leading-snug">
                        {step.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={handleCancelBusterCall}
                  className="w-full py-2.5 rounded-xl text-xs font-bold text-stone-200 bg-stone-800 hover:bg-stone-700 transition"
                >
                  Cease Bombardment Directive
                </button>
              </div>
            </div>
          ) : null}

          {/* Active Fleet Information if selected */}
          {selectedFleet && (
            <div className="p-4 rounded-3xl bg-amber-950/30 border border-amber-500/50 shadow-lg space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-amber-400 font-bold flex items-center gap-1.5 uppercase">
                  <Ship className="w-3.5 h-3.5" />
                  <span>Fleet Deployment Dispatch</span>
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedFleet(null)}
                  className="text-stone-400 hover:text-stone-200"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div>
                <h4 className="text-sm font-serif font-bold text-stone-100">
                  {selectedFleet.fleetName}
                </h4>
                <p className="text-xs text-amber-300/80 font-mono mt-0.5">
                  Commander: {selectedFleet.commander} ({selectedFleet.commanderTitle})
                </p>
              </div>

              <div className="text-xs text-stone-300 space-y-1 font-mono text-[11px]">
                <div>Flagship: <span className="text-stone-100">{selectedFleet.flagship}</span></div>
                <div>Vessels: <span className="text-stone-100">{selectedFleet.shipCount} Heavy Battleships</span></div>
                <div>Mission: <span className="text-stone-200">{selectedFleet.assignedMission}</span></div>
                <div>Status: <span className="text-emerald-400 font-bold">{selectedFleet.status}</span></div>
              </div>
            </div>
          )}

          {/* Selected Location Intel Dossier */}
          {selectedLocation ? (
            <div className="rounded-3xl p-5 bg-stone-900/80 backdrop-blur-md border border-stone-800 shadow-xl space-y-4">
              {/* Dossier Header */}
              <div className="flex items-start justify-between gap-3 border-b border-stone-800 pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      style={{ backgroundColor: selectedLocation.badgeColor }}
                      className="w-2.5 h-2.5 rounded-full inline-block"
                    />
                    <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400">
                      Sector {selectedLocation.gridCode} • {selectedLocation.sea}
                    </span>
                  </div>
                  <h3 className="text-xl font-serif font-bold text-stone-100 mt-1">
                    {selectedLocation.name}
                  </h3>
                  <div className="text-xs text-amber-400/90 font-serif italic">
                    {selectedLocation.japaneseName}
                  </div>
                </div>

                <span
                  style={{
                    backgroundColor: `${selectedLocation.badgeColor}22`,
                    borderColor: `${selectedLocation.badgeColor}66`,
                    color: selectedLocation.badgeColor,
                  }}
                  className="px-2.5 py-1 rounded-xl text-[10px] font-mono font-bold border whitespace-nowrap"
                >
                  {selectedLocation.threatLevel}
                </span>
              </div>

              {/* Description */}
              <p className="text-xs text-stone-300 leading-relaxed">
                {selectedLocation.description}
              </p>

              {/* Stationed Forces & Defenses */}
              <div className="p-3 rounded-2xl bg-stone-950/70 border border-stone-800/80 space-y-2 text-xs">
                <div>
                  <span className="text-stone-500 font-mono text-[11px] block">Commanding Officer / Authority:</span>
                  <span className="text-stone-200 font-semibold">{selectedLocation.commanderOrRuler}</span>
                </div>
                <div>
                  <span className="text-stone-500 font-mono text-[11px] block">Garrison Forces:</span>
                  <span className="text-stone-300">{selectedLocation.stationedForces}</span>
                </div>
                <div>
                  <span className="text-stone-500 font-mono text-[11px] block">Fortifications & Defenses:</span>
                  <span className="text-stone-400">{selectedLocation.defenses}</span>
                </div>
              </div>

              {/* Historical Incidents */}
              <div className="space-y-2">
                <span className="text-[11px] font-mono text-stone-400 uppercase tracking-wider block">
                  Major Historical Incidents:
                </span>
                <ul className="space-y-1.5 text-xs text-stone-300">
                  {selectedLocation.historicalIncidents.map((inc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-amber-500 text-[10px] mt-0.5">⚔️</span>
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Notable Characters Stationed or Encountered */}
              {selectedLocation.notableCharacters && selectedLocation.notableCharacters.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-stone-800/80">
                  <span className="text-[11px] font-mono text-stone-400 uppercase tracking-wider block">
                    Notable Characters in Sector:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedLocation.notableCharacters.map((charName) => {
                      const matchedChar = ALL_CHARACTERS.find(
                        (c) =>
                          c.name.toLowerCase().includes(charName.toLowerCase()) ||
                          charName.toLowerCase().includes(c.name.toLowerCase())
                      );

                      return (
                        <button
                          key={charName}
                          type="button"
                          onClick={() => matchedChar && onSelectCharacter?.(matchedChar)}
                          className={`px-2.5 py-1 rounded-xl text-xs font-mono transition flex items-center gap-1 border ${
                            matchedChar
                              ? 'bg-blue-950/50 text-blue-200 border-blue-800 hover:bg-blue-900/60'
                              : 'bg-stone-950 text-stone-400 border-stone-800 cursor-default'
                          }`}
                        >
                          <span>{charName}</span>
                          {matchedChar && <ExternalLink className="w-3 h-3 text-blue-400 ml-0.5" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Buster Call Directive Trigger Button */}
              {selectedLocation.busterCallEligible && !isBusterCallActive && (
                <div className="pt-2 space-y-2">
                  <button
                    type="button"
                    onClick={() => handleStartBusterCall(selectedLocation)}
                    className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-red-600 via-red-700 to-amber-700 hover:from-red-500 hover:to-amber-600 transition shadow-lg shadow-red-950/60 flex items-center justify-center gap-2 border border-red-500/50"
                  >
                    <Radio className="w-4 h-4 text-amber-300 animate-pulse" />
                    <span>Authorize Golden Den Den Mushi Buster Call</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setViewMode('simulation')}
                    className="w-full py-2 px-3 rounded-xl text-xs font-mono font-bold text-amber-300 bg-stone-900 hover:bg-stone-800 border border-amber-600/50 transition flex items-center justify-center gap-2"
                  >
                    <Flame className="w-3.5 h-3.5 text-amber-400" />
                    <span>Deploy Warships in Tactical Bombardment Simulator</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="p-8 rounded-3xl bg-stone-900/40 border border-stone-800 text-center text-stone-400 text-xs">
              Select any island or naval fortress on the nautical chart to access classified World Government intelligence.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

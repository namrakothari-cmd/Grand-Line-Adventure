import React, { useState, useEffect, useRef, useCallback } from 'react';
import * as THREE from 'three';
import {
  Shield,
  Heart,
  Volume2,
  VolumeX,
  Play,
  RotateCcw,
  Trophy,
  Skull,
  Crosshair,
  Car,
  Layers,
  Sparkles,
  Maximize2,
  Minimize2,
  HelpCircle,
  Eye,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { CHARACTER_IMAGES } from '../../data/characterImages';

// ================= TYPES & DEFINITIONS =================

export type Rarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'mythic';

export interface WeaponData {
  id: string;
  name: string;
  type: 'pickaxe' | 'ar' | 'shotgun' | 'sniper' | 'smg' | 'shield_mini' | 'chug';
  rarity: Rarity;
  damage: number;
  fireRate: number; // shots per sec
  magSize: number;
  currentAmmo: number;
  maxAmmo: number;
  reloadTimeMs: number;
  range: number;
  spread: number;
  icon: string;
  colorHex: string;
}

export interface PlayerSkin {
  id: string;
  name: string;
  title: string;
  photoUrl: string;
  shirtColor: number;
  pantsColor: number;
  skinColor: number;
  hatColor?: number;
  hasHat?: boolean;
}

export const SKINS: PlayerSkin[] = [
  {
    id: 'luffy',
    name: 'Monkey D. Luffy',
    title: 'Sun God Nika • Straw Hat Captain',
    photoUrl: CHARACTER_IMAGES.luffy || '/characters/luffy.jpg',
    shirtColor: 0xef4444, // Red vest
    pantsColor: 0x0284c7, // Blue shorts
    skinColor: 0xffd2a6,
    hatColor: 0xfacc15,
    hasHat: true,
  },
  {
    id: 'zoro',
    name: 'Roronoa Zoro',
    title: 'King of Hell • Master Swordsman',
    photoUrl: CHARACTER_IMAGES.zoro || '/characters/zoro.jpg',
    shirtColor: 0x10b981, // Green robe
    pantsColor: 0x1e293b, // Dark pants
    skinColor: 0xffd2a6,
    hasHat: false,
  },
  {
    id: 'shanks',
    name: 'Red-Haired Shanks',
    title: 'Four Emperors • Conqueror Supreme',
    photoUrl: CHARACTER_IMAGES.shanks || '/characters/shanks.jpg',
    shirtColor: 0xdc2626, // Red shirt
    pantsColor: 0x78716c, // Brown trousers
    skinColor: 0xffd2a6,
    hasHat: false,
  },
  {
    id: 'enel',
    name: 'God Enel (Eneru)',
    title: 'Rumble-Rumble God of Skypiea',
    photoUrl: CHARACTER_IMAGES.enel || '/characters/enel.jpg',
    shirtColor: 0xeab308, // Gold ornaments
    pantsColor: 0x3b82f6, // Blue trousers
    skinColor: 0xffdfba,
    hasHat: false,
  },
  {
    id: 'ace',
    name: 'Portgas D. Ace',
    title: 'Fire Fist • Second Commander',
    photoUrl: CHARACTER_IMAGES.ace || '/characters/ace.jpg',
    shirtColor: 0xf97316, // Orange beads/hat
    pantsColor: 0x1e293b,
    skinColor: 0xffd2a6,
    hatColor: 0xd97706,
    hasHat: true,
  },
];

export const RARITY_THEMES: Record<Rarity, { text: string; bg: string; border: string; hex: number }> = {
  common: { text: '#94a3b8', bg: '#1e293b', border: '#475569', hex: 0x94a3b8 },
  uncommon: { text: '#22c55e', bg: '#052e16', border: '#15803d', hex: 0x22c55e },
  rare: { text: '#38bdf8', bg: '#082f49', border: '#0284c7', hex: 0x38bdf8 },
  epic: { text: '#c084fc', bg: '#3b0764', border: '#7e22ce', hex: 0xc084fc },
  legendary: { text: '#fbbf24', bg: '#451a03', border: '#d97706', hex: 0xfbbf24 },
  mythic: { text: '#f43f5e', bg: '#4c0519', border: '#e11d48', hex: 0xf43f5e },
};

function createInitialLoadout(): WeaponData[] {
  return [
    {
      id: 'pickaxe',
      name: 'Default Pickaxe',
      type: 'pickaxe',
      rarity: 'common',
      damage: 25,
      fireRate: 2.2,
      magSize: 0,
      currentAmmo: 0,
      maxAmmo: 0,
      reloadTimeMs: 0,
      range: 5.5,
      spread: 0,
      icon: '⛏️',
      colorHex: '#94a3b8',
    },
    {
      id: 'ar-scar',
      name: 'Gold SCAR Rifle',
      type: 'ar',
      rarity: 'legendary',
      damage: 38,
      fireRate: 6.5,
      magSize: 30,
      currentAmmo: 30,
      maxAmmo: 180,
      reloadTimeMs: 1800,
      range: 150,
      spread: 0.018,
      icon: '🔫',
      colorHex: '#fbbf24',
    },
    {
      id: 'shotgun-pump',
      name: 'Pump Shotgun',
      type: 'shotgun',
      rarity: 'rare',
      damage: 110,
      fireRate: 0.9,
      magSize: 5,
      currentAmmo: 5,
      maxAmmo: 35,
      reloadTimeMs: 2700,
      range: 35,
      spread: 0.07,
      icon: '💥',
      colorHex: '#38bdf8',
    },
    {
      id: 'sniper-bolt',
      name: 'Bolt Action Sniper',
      type: 'sniper',
      rarity: 'epic',
      damage: 125,
      fireRate: 0.45,
      magSize: 1,
      currentAmmo: 1,
      maxAmmo: 15,
      reloadTimeMs: 2600,
      range: 300,
      spread: 0.002,
      icon: '🎯',
      colorHex: '#c084fc',
    },
    {
      id: 'chug-jug',
      name: 'Chug Jug Potion',
      type: 'chug',
      rarity: 'legendary',
      damage: 0,
      fireRate: 0,
      magSize: 2,
      currentAmmo: 2,
      maxAmmo: 2,
      reloadTimeMs: 0,
      range: 0,
      spread: 0,
      icon: '🥤',
      colorHex: '#fbbf24',
    },
  ];
}

// Procedural Canvas Textures for Three.js
function createProceduralTexture(type: 'grass' | 'wood' | 'brick' | 'metal'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  if (type === 'grass') {
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(0, 0, 256, 256);
    // Blades
    for (let i = 0; i < 400; i++) {
      ctx.fillStyle = Math.random() < 0.5 ? '#16a34a' : '#4ade80';
      ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 4);
    }
  } else if (type === 'wood') {
    ctx.fillStyle = '#b45309';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 4;
    for (let y = 32; y < 256; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(256, y);
      ctx.stroke();
    }
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 1;
    for (let i = 0; i < 15; i++) {
      ctx.beginPath();
      ctx.moveTo(0, Math.random() * 256);
      ctx.bezierCurveTo(80, Math.random() * 256, 160, Math.random() * 256, 256, Math.random() * 256);
      ctx.stroke();
    }
  } else if (type === 'brick') {
    ctx.fillStyle = '#78716c';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = '#44403c';
    ctx.lineWidth = 3;
    for (let y = 24; y < 256; y += 24) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(256, y);
      ctx.stroke();
    }
  } else {
    // Metal
    ctx.fillStyle = '#475569';
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#334155';
    ctx.strokeRect(4, 4, 248, 248);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

// Bot entity data representation
interface BotEntity {
  id: string;
  group: THREE.Group;
  health: number;
  shield: number;
  isDead: boolean;
  color: number;
  speed: number;
  dirTimer: number;
  targetDir: THREE.Vector3;
  shootCooldown: number;
  buildCooldown: number;
}

// Chest entity data representation
interface ChestEntity {
  id: string;
  group: THREE.Group;
  lidMesh: THREE.Mesh;
  beamMesh: THREE.Mesh;
  isOpened: boolean;
  position: THREE.Vector3;
}

// Destructible World Resource Object
interface HarvestableEntity {
  id: string;
  type: 'tree' | 'rock' | 'building' | 'car';
  group: THREE.Group;
  health: number;
  maxHealth: number;
  position: THREE.Vector3;
}

export const PirateColosseumGame: React.FC = () => {
  // Game Lifecycle States
  const [gameState, setGameState] = useState<'lobby' | 'bus' | 'skydive' | 'playing' | 'game_over' | 'victory'>('lobby');
  const [selectedSkin, setSelectedSkin] = useState<PlayerSkin>(SKINS[0]);
  const [soundMuted, setSoundMuted] = useState<boolean>(false);
  const [isPointerLocked, setIsPointerLocked] = useState<boolean>(false);
  const [showKeybinds, setShowKeybinds] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // HUD Metrics
  const [playerHealth, setPlayerHealth] = useState<number>(100);
  const [playerShield, setPlayerShield] = useState<number>(50);
  const [playerWood, setPlayerWood] = useState<number>(200);
  const [playerStone, setPlayerStone] = useState<number>(120);
  const [playerMetal, setPlayerMetal] = useState<number>(60);
  const [activeSlot, setActiveSlot] = useState<number>(1);
  const [inventory, setInventory] = useState<WeaponData[]>(createInitialLoadout());
  const [isInVehicle, setIsInVehicle] = useState<boolean>(false);
  const [vehicleSpeed, setVehicleSpeed] = useState<number>(0);
  const [playersAlive, setPlayersAlive] = useState<number>(16);
  const [eliminations, setEliminations] = useState<number>(0);
  const [stormPhase, setStormPhase] = useState<number>(1);
  const [stormTimer, setStormTimer] = useState<number>(45);
  const [isInsideStorm, setIsInsideStorm] = useState<boolean>(false);
  const [interactPrompt, setInteractPrompt] = useState<string | null>(null);
  const [altitude, setAltitude] = useState<number>(140);
  const [killFeed, setKillFeed] = useState<{ id: string; text: string }[]>([]);
  const [floatingDamage, setFloatingDamage] = useState<{ id: string; val: number | string; x: number; y: number; isCrit?: boolean }[]>([]);
  const [isReloading, setIsReloading] = useState<boolean>(false);
  const [isDrinkingShield, setIsDrinkingShield] = useState<boolean>(false);
  const [selectedBuildMaterial, setSelectedBuildMaterial] = useState<'wood' | 'stone' | 'metal'>('wood');
  const [isAdsActive, setIsAdsActive] = useState<boolean>(false);

  // Match statistics for Game Over / Victory
  const [matchStats, setMatchStats] = useState({
    kills: 0,
    damageDealt: 0,
    materialsGathered: 0,
    structuresBuilt: 0,
    placement: 1,
  });

  // Three.js References
  const mountRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const minimapCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Player Entity & 3D Model
  const playerGroupRef = useRef<THREE.Group | null>(null);
  const gliderMeshRef = useRef<THREE.Group | null>(null);
  const playerPosRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 1.2, 0));
  const playerVelRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 0, 0));
  const playerYawRef = useRef<number>(0);
  const playerPitchRef = useRef<number>(0);
  const isGliderDeployedRef = useRef<boolean>(false);
  const isGroundedRef = useRef<boolean>(true);
  const isAdsRef = useRef<boolean>(false);
  const lastShootTimeRef = useRef<number>(0);

  // Battle Bus Entity
  const busGroupRef = useRef<THREE.Group | null>(null);
  const busPosRef = useRef<THREE.Vector3>(new THREE.Vector3(-180, 130, -180));

  // 3D Drivable 4x4 Jeep
  const vehicleGroupRef = useRef<THREE.Group | null>(null);
  const vehiclePosRef = useRef<THREE.Vector3>(new THREE.Vector3(14, 0.9, -12));
  const vehicleYawRef = useRef<number>(0);
  const vehicleSpeedRef = useRef<number>(0);

  // World Structure Collections
  const structuresGroupRef = useRef<THREE.Group>(new THREE.Group());
  const chestsListRef = useRef<ChestEntity[]>([]);
  const harvestablesListRef = useRef<HarvestableEntity[]>([]);
  const botsListRef = useRef<BotEntity[]>([]);
  const stormMeshRef = useRef<THREE.Mesh | null>(null);
  const stormRadiusRef = useRef<number>(200);
  const stormTargetRadiusRef = useRef<number>(130);
  const stormCenterRef = useRef<THREE.Vector2>(new THREE.Vector2(0, 0));

  // Audio Context & Synthesizer
  const audioCtxRef = useRef<AudioContext | null>(null);
  const keysRef = useRef<{ [key: string]: boolean }>({});

  // Web Audio Procedural Sound Engine
  const playSfx = useCallback((type: 'shot' | 'shotgun' | 'sniper' | 'pickaxe' | 'build' | 'chest' | 'car' | 'chug' | 'elim' | 'victory' | 'storm_alarm' | 'hit_marker') => {
    if (soundMuted) return;
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume();
      const now = ctx.currentTime;

      if (type === 'shot') {
        // Crisp AR Shotgun/Burst with noise
        const bufferSize = ctx.sampleRate * 0.08;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1200, now);
        filter.frequency.exponentialRampToValueAtTime(100, now + 0.08);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.4, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        noise.start(now);

        // Sub thud
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(180, now);
        osc.frequency.exponentialRampToValueAtTime(30, now + 0.1);
        oscGain.gain.setValueAtTime(0.3, now);
        oscGain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
        osc.connect(oscGain);
        oscGain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.1);
      } else if (type === 'shotgun') {
        // Deep shotgun boom
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(160, now);
        osc.frequency.exponentialRampToValueAtTime(20, now + 0.32);
        gain.gain.setValueAtTime(0.6, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.32);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.32);
      } else if (type === 'sniper') {
        // High-velocity sniper crack and echo
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(1100, now);
        osc.frequency.exponentialRampToValueAtTime(45, now + 0.45);
        gain.gain.setValueAtTime(0.55, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.45);
      } else if (type === 'hit_marker') {
        // Fortnite hit tick sound
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(300, now + 0.05);
        gain.gain.setValueAtTime(0.35, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.05);
      } else if (type === 'build') {
        // Thumping wood construction sound
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(70, now + 0.12);
        gain.gain.setValueAtTime(0.35, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.12);
      } else if (type === 'pickaxe') {
        // Metal/wood harvest clink
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(90, now + 0.1);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.1);
      } else if (type === 'car') {
        // Engine ignition & acceleration
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(75, now);
        osc.frequency.linearRampToValueAtTime(220, now + 0.25);
        gain.gain.setValueAtTime(0.25, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.25);
      } else if (type === 'chest') {
        // Angelic golden chest chime arpeggio
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now + idx * 0.07);
          gain.gain.setValueAtTime(0.25, now + idx * 0.07);
          gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.07 + 0.3);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.07);
          osc.stop(now + idx * 0.07 + 0.3);
        });
      } else if (type === 'chug') {
        // Potion slurp & recharge
        [300, 420, 560, 720].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.15);
          gain.gain.setValueAtTime(0.3, now + idx * 0.15);
          gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.15 + 0.25);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.15);
          osc.stop(now + idx * 0.15 + 0.25);
        });
      } else if (type === 'elim') {
        // Triumphant 3-tone elimination cue
        [440, 554.37, 659.25, 880].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now + i * 0.08);
          gain.gain.setValueAtTime(0.35, now + i * 0.08);
          gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.08 + 0.4);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + i * 0.08);
          osc.stop(now + i * 0.08 + 0.4);
        });
      } else if (type === 'storm_alarm') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(260, now);
        osc.frequency.linearRampToValueAtTime(200, now + 0.3);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.3);
      } else if (type === 'victory') {
        // Epic #1 Victory Royale Brass Fanfare
        const chords = [523.25, 659.25, 783.99, 1046.5, 1174.66, 1318.51];
        chords.forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now + i * 0.1);
          gain.gain.setValueAtTime(0.4, now + i * 0.1);
          gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.1 + 1.2);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + i * 0.1);
          osc.stop(now + i * 0.1 + 1.2);
        });
      }
    } catch {
      // AudioContext unavailable
    }
  }, [soundMuted]);

  // Request Pointer Lock for Full 360° TPS Aiming
  const requestPointerLock = () => {
    const canvas = rendererRef.current?.domElement;
    if (canvas && document.pointerLockElement !== canvas) {
      canvas.requestPointerLock();
    }
  };

  // Launch Battle Bus Drop
  const handleLaunchBus = () => {
    setGameState('bus');
    busPosRef.current.set(-180, 130, -180);
    setPlayerHealth(100);
    setPlayerShield(50);
    setPlayersAlive(16);
    setEliminations(0);
    setStormPhase(1);
    setStormTimer(45);
    stormRadiusRef.current = 200;
    stormTargetRadiusRef.current = 130;
    playSfx('chest');
  };

  // Jump from Bus into 3D Skydiving
  const handleJumpFromBus = () => {
    if (gameState !== 'bus') return;
    setGameState('skydive');
    playerPosRef.current.copy(busPosRef.current);
    playerVelRef.current.set(0, -12, 0);
    isGliderDeployedRef.current = false;
    playSfx('build');
  };

  // Build Structure in 3D (Wall, Ramp, Floor)
  const place3DStructure = (pieceType: 'wall' | 'ramp' | 'floor') => {
    let matCost = 10;
    if (selectedBuildMaterial === 'wood' && playerWood < matCost) return;
    if (selectedBuildMaterial === 'stone' && playerStone < matCost) return;
    if (selectedBuildMaterial === 'metal' && playerMetal < matCost) return;

    if (selectedBuildMaterial === 'wood') setPlayerWood((prev) => prev - matCost);
    else if (selectedBuildMaterial === 'stone') setPlayerStone((prev) => prev - matCost);
    else setPlayerMetal((prev) => prev - matCost);

    setMatchStats((prev) => ({ ...prev, structuresBuilt: prev.structuresBuilt + 1 }));
    playSfx('build');

    const scene = sceneRef.current;
    if (!scene) return;

    const yaw = playerYawRef.current;
    const distance = 4.2;
    const posX = playerPosRef.current.x - Math.sin(yaw) * distance;
    const posZ = playerPosRef.current.z - Math.cos(yaw) * distance;
    const posY = playerPosRef.current.y;

    const texture = createProceduralTexture(selectedBuildMaterial === 'wood' ? 'wood' : selectedBuildMaterial === 'stone' ? 'brick' : 'metal');
    const mat = new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.85,
    });

    let mesh: THREE.Mesh;
    if (pieceType === 'wall') {
      const geo = new THREE.BoxGeometry(4.8, 3.8, 0.3);
      mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(posX, posY + 1.9, posZ);
      mesh.rotation.y = yaw;
    } else if (pieceType === 'ramp') {
      const geo = new THREE.BoxGeometry(4.5, 0.3, 5.8);
      mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(posX, posY + 1.8, posZ);
      mesh.rotation.y = yaw;
      mesh.rotation.x = -Math.PI / 5.5; // Incline ramp
    } else {
      // Floor
      const geo = new THREE.BoxGeometry(4.8, 0.3, 4.8);
      mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(posX, posY + 0.15, posZ);
      mesh.rotation.y = yaw;
    }

    mesh.castShadow = true;
    mesh.receiveShadow = true;
    structuresGroupRef.current.add(mesh);
  };

  // Open Golden Chest
  const openNearestChest = () => {
    const pPos = playerPosRef.current;
    for (const chest of chestsListRef.current) {
      if (!chest.isOpened && pPos.distanceTo(chest.position) < 4.5) {
        chest.isOpened = true;
        chest.lidMesh.rotation.x = -Math.PI / 2.5; // Open lid
        chest.beamMesh.visible = false;
        playSfx('chest');

        // Grant loot: +60 Wood, full shield / ammo bonus
        setPlayerWood((prev) => Math.min(999, prev + 60));
        setPlayerShield((prev) => Math.min(100, prev + 50));
        setKillFeed((prev) => [
          { id: Math.random().toString(), text: `✨ Opened Golden Chest: +60 Wood, +50 Shield, SCAR Ammo!` },
          ...prev.slice(0, 3),
        ]);
        break;
      }
    }
  };

  // Main Three.js Scene Setup & Render Loop
  useEffect(() => {
    if (!mountRef.current) return;
    const container = mountRef.current;

    // 1. Scene & Atmosphere
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x38bdf8); // Vibrant cartoon sky blue
    scene.fog = new THREE.FogExp2(0x38bdf8, 0.004);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(72, container.clientWidth / container.clientHeight, 0.1, 1000);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // 2. Sunlight & Ambient Lighting
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 0.95);
    hemiLight.position.set(0, 150, 0);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfffbeb, 1.4);
    sunLight.position.set(80, 160, 80);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.left = -160;
    sunLight.shadow.camera.right = 160;
    sunLight.shadow.camera.top = 160;
    sunLight.shadow.camera.bottom = -160;
    sunLight.shadow.camera.near = 0.5;
    sunLight.shadow.camera.far = 400;
    scene.add(sunLight);

    // 3. Terrain: Rolling Grass Island & Blue Ocean
    const grassTex = createProceduralTexture('grass');
    grassTex.repeat.set(36, 36);
    const groundGeo = new THREE.PlaneGeometry(500, 500, 32, 32);
    const groundMat = new THREE.MeshStandardMaterial({
      map: grassTex,
      roughness: 0.9,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    const oceanGeo = new THREE.PlaneGeometry(1600, 1600);
    const oceanMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      roughness: 0.2,
      metalness: 0.2,
    });
    const ocean = new THREE.Mesh(oceanGeo, oceanMat);
    ocean.rotation.x = -Math.PI / 2;
    ocean.position.y = -0.6;
    scene.add(ocean);

    // 4. World Structure Groups
    scene.add(structuresGroupRef.current);

    // 5. Stylized 3D Buildings & Landmarks (Tilted Towers POIs)
    const brickTex = createProceduralTexture('brick');
    brickTex.repeat.set(4, 4);
    const houseWallMat = new THREE.MeshStandardMaterial({ map: brickTex, roughness: 0.8 });
    const houseRoofMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.5 });

    const buildingCoords = [
      [-45, -45], [0, -45], [45, -45],
      [-45, 45], [0, 45], [45, 45],
      [-80, 0], [80, 0]
    ];

    chestsListRef.current = [];
    harvestablesListRef.current = [];

    buildingCoords.forEach(([hx, hz], bIndex) => {
      const houseGroup = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(15, 8.5, 17), houseWallMat);
      body.position.y = 4.25;
      body.castShadow = true;
      body.receiveShadow = true;
      houseGroup.add(body);

      const roof = new THREE.Mesh(new THREE.ConeGeometry(13, 5.5, 4), houseRoofMat);
      roof.position.y = 11;
      roof.rotation.y = Math.PI / 4;
      roof.castShadow = true;
      houseGroup.add(roof);

      houseGroup.position.set(hx, 0, hz);
      scene.add(houseGroup);

      // Register building as harvestable brick structure
      harvestablesListRef.current.push({
        id: `building-${bIndex}`,
        type: 'building',
        group: houseGroup,
        health: 250,
        maxHealth: 250,
        position: new THREE.Vector3(hx, 0, hz),
      });

      // Golden Loot Chest with Rising Light Beam
      const chestGroup = new THREE.Group();
      const chestBase = new THREE.Mesh(
        new THREE.BoxGeometry(1.8, 0.9, 1.2),
        new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.6, roughness: 0.3 })
      );
      chestBase.position.y = 0.45;
      chestBase.castShadow = true;
      chestGroup.add(chestBase);

      const chestLid = new THREE.Mesh(
        new THREE.BoxGeometry(1.8, 0.4, 1.2),
        new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.7, roughness: 0.2 })
      );
      chestLid.position.set(0, 0.9, 0);
      chestLid.castShadow = true;
      chestGroup.add(chestLid);

      // Vertical Gold Aura Beam
      const beamGeo = new THREE.CylinderGeometry(0.7, 0.7, 35, 8);
      const beamMat = new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.28 });
      const beam = new THREE.Mesh(beamGeo, beamMat);
      beam.position.y = 17.5;
      chestGroup.add(beam);

      chestGroup.position.set(hx, 0, hz + 10);
      scene.add(chestGroup);

      chestsListRef.current.push({
        id: `chest-${bIndex}`,
        group: chestGroup,
        lidMesh: chestLid,
        beamMesh: beam,
        isOpened: false,
        position: chestGroup.position.clone(),
      });
    });

    // 6. Forest Trees (Destructible Wood Harvest)
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x78350f });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.6 });
    for (let t = 0; t < 70; t++) {
      const tx = (Math.random() - 0.5) * 400;
      const tz = (Math.random() - 0.5) * 400;
      if (Math.hypot(tx, tz) < 28) continue; // Keep city center clear

      const tree = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.75, 4.2, 6), trunkMat);
      trunk.position.y = 2.1;
      trunk.castShadow = true;
      tree.add(trunk);

      const foliage = new THREE.Mesh(new THREE.ConeGeometry(3.5, 7.5, 7), leafMat);
      foliage.position.y = 6.2;
      foliage.castShadow = true;
      tree.add(foliage);

      tree.position.set(tx, 0, tz);
      scene.add(tree);

      harvestablesListRef.current.push({
        id: `tree-${t}`,
        type: 'tree',
        group: tree,
        health: 120,
        maxHealth: 120,
        position: new THREE.Vector3(tx, 0, tz),
      });
    }

    // 7. Quarry Rocks (Destructible Stone Harvest)
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x57534e, roughness: 0.9 });
    for (let r = 0; r < 25; r++) {
      const rx = (Math.random() - 0.5) * 380;
      const rz = (Math.random() - 0.5) * 380;
      if (Math.hypot(rx, rz) < 30) continue;

      const rock = new THREE.Group();
      const rockMesh = new THREE.Mesh(new THREE.DodecahedronGeometry(1.8, 1), rockMat);
      rockMesh.position.y = 1.3;
      rockMesh.castShadow = true;
      rock.add(rockMesh);
      rock.position.set(rx, 0, rz);
      scene.add(rock);

      harvestablesListRef.current.push({
        id: `rock-${r}`,
        type: 'rock',
        group: rock,
        health: 150,
        maxHealth: 150,
        position: new THREE.Vector3(rx, 0, rz),
      });
    }

    // 8. Battle Bus 3D Entity (High Altitude Zeppelin / Bus)
    const busGroup = new THREE.Group();
    const balloonGeo = new THREE.SphereGeometry(7.5, 16, 16);
    const balloonMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.3 });
    const balloon = new THREE.Mesh(balloonGeo, balloonMat);
    balloon.position.y = 10.5;
    balloon.castShadow = true;
    busGroup.add(balloon);

    const busBodyGeo = new THREE.BoxGeometry(6, 4, 14);
    const busBodyMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.4 });
    const busBody = new THREE.Mesh(busBodyGeo, busBodyMat);
    busBody.position.y = 2;
    busBody.castShadow = true;
    busGroup.add(busBody);

    busGroup.position.copy(busPosRef.current);
    scene.add(busGroup);
    busGroupRef.current = busGroup;

    // 9. 3D Drivable 4x4 Jeep (Fortzone Style)
    const carGroup = new THREE.Group();
    const jeepBody = new THREE.Mesh(
      new THREE.BoxGeometry(4.2, 1.4, 6.2),
      new THREE.MeshStandardMaterial({ color: 0x2563eb, metalness: 0.5, roughness: 0.3 })
    );
    jeepBody.position.y = 0.9;
    jeepBody.castShadow = true;
    carGroup.add(jeepBody);

    // Roll Cage
    const rollCage = new THREE.Mesh(
      new THREE.BoxGeometry(3.6, 1.6, 3.2),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5 })
    );
    rollCage.position.set(0, 2.2, -0.4);
    carGroup.add(rollCage);

    // 4 Big All-Terrain Tires
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.9 });
    const tireCoords = [
      [-2.2, 0.7, 1.8], [2.2, 0.7, 1.8],
      [-2.2, 0.7, -1.8], [2.2, 0.7, -1.8]
    ];
    tireCoords.forEach(([cx, cy, cz]) => {
      const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.7, 14), tireMat);
      tire.rotation.z = Math.PI / 2;
      tire.position.set(cx, cy, cz);
      tire.castShadow = true;
      carGroup.add(tire);
    });

    carGroup.position.copy(vehiclePosRef.current);
    scene.add(carGroup);
    vehicleGroupRef.current = carGroup;

    // 10. 3D Player Character Model & Foldable Glider
    const playerGroup = new THREE.Group();
    const pBodyMat = new THREE.MeshStandardMaterial({ color: selectedSkin.shirtColor });
    const pPantsMat = new THREE.MeshStandardMaterial({ color: selectedSkin.pantsColor });
    const pSkinMat = new THREE.MeshStandardMaterial({ color: selectedSkin.skinColor });

    // Torso
    const torso = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.3, 0.6), pBodyMat);
    torso.position.y = 1.35;
    torso.castShadow = true;
    playerGroup.add(torso);

    // Head
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 14), pSkinMat);
    head.position.y = 2.3;
    head.castShadow = true;
    playerGroup.add(head);

    // Legs
    const legL = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.1, 0.45), pPantsMat);
    legL.position.set(-0.25, 0.55, 0);
    legL.castShadow = true;
    playerGroup.add(legL);

    const legR = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.1, 0.45), pPantsMat);
    legR.position.set(0.25, 0.55, 0);
    legR.castShadow = true;
    playerGroup.add(legR);

    // Hat
    if (selectedSkin.hasHat && selectedSkin.hatColor) {
      const hat = new THREE.Mesh(
        new THREE.CylinderGeometry(0.85, 0.85, 0.12, 16),
        new THREE.MeshStandardMaterial({ color: selectedSkin.hatColor })
      );
      hat.position.y = 2.58;
      hat.castShadow = true;
      playerGroup.add(hat);
    }

    // 3D Gun in Hand
    const gunMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.25, 0.25, 1.6),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6, roughness: 0.4 })
    );
    gunMesh.position.set(0.65, 1.35, -0.7);
    playerGroup.add(gunMesh);

    // 3D Foldable Glider
    const gliderGroup = new THREE.Group();
    const gliderWings = new THREE.Mesh(
      new THREE.BoxGeometry(6.5, 0.1, 2.8),
      new THREE.MeshStandardMaterial({ color: selectedSkin.shirtColor, roughness: 0.3 })
    );
    gliderWings.position.y = 3.6;
    gliderGroup.add(gliderWings);
    gliderGroup.visible = false;
    playerGroup.add(gliderGroup);
    gliderMeshRef.current = gliderGroup;

    playerGroup.position.copy(playerPosRef.current);
    scene.add(playerGroup);
    playerGroupRef.current = playerGroup;

    // 11. 3D Enemy Bots (15 Active Bots with Combat, Movement, & Panic-Building)
    botsListRef.current = [];
    const botColors = [0xef4444, 0x10b981, 0x3b82f6, 0xa855f7, 0xf97316];
    for (let b = 0; b < 15; b++) {
      const bGroup = new THREE.Group();
      const bMesh = new THREE.Mesh(
        new THREE.BoxGeometry(1.0, 2.2, 0.6),
        new THREE.MeshStandardMaterial({ color: botColors[b % botColors.length] })
      );
      bMesh.position.y = 1.1;
      bMesh.castShadow = true;
      bGroup.add(bMesh);

      // Bot Gun
      const bGun = new THREE.Mesh(
        new THREE.BoxGeometry(0.2, 0.2, 1.2),
        new THREE.MeshStandardMaterial({ color: 0x0f172a })
      );
      bGun.position.set(0.55, 1.1, -0.6);
      bGroup.add(bGun);

      const bAngle = (Math.PI * 2 * b) / 15;
      const bRadius = 55 + Math.random() * 85;
      bGroup.position.set(Math.cos(bAngle) * bRadius, 0, Math.sin(bAngle) * bRadius);
      scene.add(bGroup);

      botsListRef.current.push({
        id: `bot-${b}`,
        group: bGroup,
        health: 100,
        shield: 50,
        isDead: false,
        color: botColors[b % botColors.length],
        speed: 4.5 + Math.random() * 2.5,
        dirTimer: Math.random() * 3,
        targetDir: new THREE.Vector3((Math.random() - 0.5) * 2, 0, (Math.random() - 0.5) * 2).normalize(),
        shootCooldown: 2 + Math.random() * 3,
        buildCooldown: 0,
      });
    }

    // 12. 3D Purple Storm Cylinder Wall
    const stormGeo = new THREE.CylinderGeometry(stormRadiusRef.current, stormRadiusRef.current, 120, 48, 1, true);
    const stormMat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.38,
      side: THREE.BackSide,
    });
    const stormMesh = new THREE.Mesh(stormGeo, stormMat);
    stormMesh.position.y = 60;
    scene.add(stormMesh);
    stormMeshRef.current = stormMesh;

    // 13. Pointer Lock & Mouse Look Listeners
    const handlePointerLockChange = () => {
      const isLocked = document.pointerLockElement === renderer.domElement;
      setIsPointerLocked(isLocked);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (document.pointerLockElement !== renderer.domElement) return;

      const sens = isAdsRef.current ? 0.0012 : 0.0024;
      playerYawRef.current -= e.movementX * sens;
      playerPitchRef.current -= e.movementY * sens;
      playerPitchRef.current = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, playerPitchRef.current));
    };

    const handleMouseDown = (e: MouseEvent) => {
      if (document.pointerLockElement !== renderer.domElement) return;

      if (e.button === 0) {
        // Left Click: Shoot or Swing Pickaxe
        const curItem = inventory[activeSlot] || inventory[0];
        const nowMs = performance.now();
        if (nowMs - lastShootTimeRef.current < (1000 / (curItem.fireRate || 2))) return;
        lastShootTimeRef.current = nowMs;

        if (curItem.type === 'shotgun') playSfx('shotgun');
        else if (curItem.type === 'sniper') playSfx('sniper');
        else if (curItem.type === 'pickaxe') playSfx('pickaxe');
        else if (curItem.type === 'chug') {
          // Drink Chug Jug
          playSfx('chug');
          setIsDrinkingShield(true);
          setTimeout(() => {
            setPlayerHealth(100);
            setPlayerShield(100);
            setIsDrinkingShield(false);
            setKillFeed((prev) => [{ id: Math.random().toString(), text: `🥤 Chug Jug consumed: 100 HP & 100 Shield restored!` }, ...prev.slice(0, 3)]);
          }, 1200);
          return;
        } else {
          playSfx('shot');
        }

        // Raycasting for bullet / pickaxe hit detection
        const raycaster = new THREE.Raycaster();
        const origin = new THREE.Vector3().copy(playerPosRef.current).add(new THREE.Vector3(0, 1.5, 0));
        const forward = new THREE.Vector3(
          -Math.sin(playerYawRef.current) * Math.cos(playerPitchRef.current),
          Math.sin(playerPitchRef.current),
          -Math.cos(playerYawRef.current) * Math.cos(playerPitchRef.current)
        ).normalize();

        // Apply spread
        if (curItem.spread > 0) {
          forward.x += (Math.random() - 0.5) * curItem.spread;
          forward.y += (Math.random() - 0.5) * curItem.spread;
          forward.z += (Math.random() - 0.5) * curItem.spread;
          forward.normalize();
        }

        raycaster.set(origin, forward);

        // A. Pickaxe Harvesting of Trees, Rocks, Buildings
        if (curItem.type === 'pickaxe') {
          for (const item of harvestablesListRef.current) {
            if (item.health <= 0) continue;
            if (playerPosRef.current.distanceTo(item.position) < 7.0) {
              item.health -= 40;
              playSfx('hit_marker');
              let matAmt = 15;
              if (item.type === 'tree') {
                setPlayerWood((p) => Math.min(999, p + matAmt));
                setFloatingDamage((p) => [...p.slice(-4), { id: Math.random().toString(), val: `+${matAmt} Wood`, x: window.innerWidth / 2, y: window.innerHeight / 2 - 20 }]);
              } else if (item.type === 'rock') {
                setPlayerStone((p) => Math.min(999, p + matAmt));
                setFloatingDamage((p) => [...p.slice(-4), { id: Math.random().toString(), val: `+${matAmt} Stone`, x: window.innerWidth / 2, y: window.innerHeight / 2 - 20 }]);
              } else {
                setPlayerStone((p) => Math.min(999, p + 10));
                setFloatingDamage((p) => [...p.slice(-4), { id: Math.random().toString(), val: `+10 Brick`, x: window.innerWidth / 2, y: window.innerHeight / 2 - 20 }]);
              }

              if (item.health <= 0) {
                item.group.visible = false;
              }
              break;
            }
          }
          return;
        }

        // B. Weapon Hitscan against Enemy Bots
        for (const bot of botsListRef.current) {
          if (bot.isDead) continue;
          const dist = playerPosRef.current.distanceTo(bot.group.position);
          if (dist > curItem.range) continue;

          // Check cone / line towards bot
          const toBot = new THREE.Vector3().subVectors(bot.group.position, origin).normalize();
          const dot = forward.dot(toBot);
          if (dot > 0.985) {
            // Hit confirmed!
            playSfx('hit_marker');
            const isCrit = dot > 0.998;
            const dmg = Math.round(curItem.damage * (isCrit ? 1.8 : 1.0));

            setFloatingDamage((prev) => [
              ...prev.slice(-4),
              { id: Math.random().toString(), val: dmg, x: window.innerWidth / 2, y: window.innerHeight / 2 - 30, isCrit }
            ]);

            setMatchStats((prev) => ({ ...prev, damageDealt: prev.damageDealt + dmg }));

            if (bot.shield > 0) {
              bot.shield = Math.max(0, bot.shield - dmg);
            } else {
              bot.health = Math.max(0, bot.health - dmg);
            }

            // Bot Panic-Build: place wooden wall if attacked!
            if (bot.health < 60 && bot.buildCooldown <= 0) {
              bot.buildCooldown = 4.0;
              const woodTex = createProceduralTexture('wood');
              const wallMesh = new THREE.Mesh(
                new THREE.BoxGeometry(4.8, 3.8, 0.3),
                new THREE.MeshStandardMaterial({ map: woodTex })
              );
              wallMesh.position.copy(bot.group.position).add(new THREE.Vector3(0, 1.9, 2.5));
              structuresGroupRef.current.add(wallMesh);
              playSfx('build');
            }

            // Check if Bot Eliminated
            if (bot.health <= 0) {
              bot.isDead = true;
              bot.group.visible = false;
              playSfx('elim');
              setEliminations((prev) => prev + 1);
              setMatchStats((prev) => ({ ...prev, kills: prev.kills + 1 }));
              setPlayersAlive((prev) => {
                const updated = Math.max(1, prev - 1);
                if (updated === 1) {
                  // Victory Royale!
                  setTimeout(() => {
                    setGameState('victory');
                    playSfx('victory');
                  }, 800);
                }
                return updated;
              });

              setKillFeed((prev) => [
                { id: Math.random().toString(), text: `☠️ You eliminated Player with ${curItem.name} (${Math.round(dist)}m)` },
                ...prev.slice(0, 3)
              ]);
            }
            break;
          }
        }
      } else if (e.button === 2) {
        // Right Click: ADS Zoom
        isAdsRef.current = true;
        setIsAdsActive(true);
        if (cameraRef.current) {
          const curItem = inventory[activeSlot] || inventory[0];
          cameraRef.current.fov = curItem.type === 'sniper' ? 22 : 48;
          cameraRef.current.updateProjectionMatrix();
        }
      }
    };

    const handleMouseUp = (e: MouseEvent) => {
      if (e.button === 2) {
        isAdsRef.current = false;
        setIsAdsActive(false);
        if (cameraRef.current) {
          cameraRef.current.fov = 72;
          cameraRef.current.updateProjectionMatrix();
        }
      }
    };

    document.addEventListener('pointerlockchange', handlePointerLockChange);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    // Keyboard Listeners
    const handleKeyDown = (e: KeyboardEvent) => {
      keysRef.current[e.code] = true;

      // In Bus Phase: Space to Jump
      if (gameState === 'bus' && e.code === 'Space') {
        handleJumpFromBus();
        return;
      }

      // Space to toggle Glider while skydiving/falling
      if ((gameState === 'skydive' || !isGroundedRef.current) && e.code === 'Space') {
        isGliderDeployedRef.current = !isGliderDeployedRef.current;
        if (gliderMeshRef.current) {
          gliderMeshRef.current.visible = isGliderDeployedRef.current;
        }
      }

      // Open Chest with [E]
      if (e.code === 'KeyE' && gameState === 'playing' && !isInVehicle) {
        openNearestChest();
      }

      // Enter/Exit Vehicle with [F]
      if (e.code === 'KeyF' && gameState === 'playing') {
        const distCar = playerPosRef.current.distanceTo(vehiclePosRef.current);
        if (isInVehicle) {
          setIsInVehicle(false);
          playerPosRef.current.x = vehiclePosRef.current.x + 3.2;
          playerPosRef.current.y = 1.2;
          playSfx('build');
        } else if (distCar < 6.0) {
          setIsInVehicle(true);
          playSfx('car');
        }
      }

      // Real-time 3D Building Hotkeys
      if (e.code === 'KeyQ') place3DStructure('wall');
      if (e.code === 'KeyR' && !isInVehicle) place3DStructure('ramp');
      if (e.code === 'KeyC') place3DStructure('floor');

      // Slot Switching [1] - [5]
      if (e.code === 'Digit1') setActiveSlot(0);
      if (e.code === 'Digit2') setActiveSlot(1);
      if (e.code === 'Digit3') setActiveSlot(2);
      if (e.code === 'Digit4') setActiveSlot(3);
      if (e.code === 'Digit5') setActiveSlot(4);
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.code] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    // 14. High-Performance 60 FPS Render Loop
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const delta = Math.min(0.05, clock.getDelta());

      // A. BATTLE BUS FLYOVER PHASE
      if (gameState === 'bus' && busGroupRef.current) {
        const bus = busGroupRef.current;
        bus.position.x += delta * 20.0;
        bus.position.z += delta * 20.0;
        busPosRef.current.copy(bus.position);

        camera.position.set(bus.position.x - 22, bus.position.y + 12, bus.position.z - 22);
        camera.lookAt(bus.position.x, bus.position.y, bus.position.z);
      }

      // B. 3D SKYDIVING & GLIDING PHASE
      else if (gameState === 'skydive') {
        const fallSpeed = isGliderDeployedRef.current ? 7.5 : 28.0;
        playerPosRef.current.y -= fallSpeed * delta;
        setAltitude(Math.max(0, Math.round(playerPosRef.current.y)));

        // Steer horizontal velocity with WASD
        const yaw = playerYawRef.current;
        const steerSpeed = isGliderDeployedRef.current ? 18.0 : 25.0;
        if (keysRef.current['KeyW']) {
          playerPosRef.current.x -= Math.sin(yaw) * steerSpeed * delta;
          playerPosRef.current.z -= Math.cos(yaw) * steerSpeed * delta;
        }

        // Landed on ground!
        if (playerPosRef.current.y <= 1.2) {
          playerPosRef.current.y = 1.2;
          isGroundedRef.current = true;
          isGliderDeployedRef.current = false;
          if (gliderMeshRef.current) gliderMeshRef.current.visible = false;
          setGameState('playing');
          playSfx('build');
        }

        if (playerGroupRef.current) {
          playerGroupRef.current.position.copy(playerPosRef.current);
          playerGroupRef.current.rotation.y = yaw;
        }

        // Camera trails falling player
        const camDist = isGliderDeployedRef.current ? 8.5 : 6.0;
        camera.position.set(
          playerPosRef.current.x + Math.sin(yaw) * camDist,
          playerPosRef.current.y + 3.5,
          playerPosRef.current.z + Math.cos(yaw) * camDist
        );
        camera.lookAt(playerPosRef.current.x, playerPosRef.current.y + 1.2, playerPosRef.current.z);
      }

      // C. GROUND COMBAT & DRIVING PHASE
      else if (gameState === 'playing') {
        // Storm countdown & shrinking
        stormTimerRef.current -= delta;
        setStormTimer(Math.max(0, Math.ceil(stormTimerRef.current)));

        if (stormTimerRef.current <= 0) {
          stormTimerRef.current = 40;
          setStormPhase((p) => p + 1);
          playSfx('storm_alarm');
          stormTargetRadiusRef.current = Math.max(25, stormTargetRadiusRef.current * 0.65);
        }

        if (stormRadiusRef.current > stormTargetRadiusRef.current) {
          stormRadiusRef.current -= delta * 3.8;
          if (stormMeshRef.current) {
            const scale = stormRadiusRef.current / 200;
            stormMeshRef.current.scale.set(scale, 1, scale);
          }
        }

        // Check if Player is Outside Storm
        const playerDistCenter = Math.hypot(
          playerPosRef.current.x - stormCenterRef.current.x,
          playerPosRef.current.z - stormCenterRef.current.y
        );

        if (playerDistCenter > stormRadiusRef.current) {
          setIsInsideStorm(true);
          // Apply tick damage
          setPlayerHealth((h) => {
            const nextH = Math.max(0, h - delta * 3.5);
            if (nextH <= 0) {
              setGameState('game_over');
              setMatchStats((s) => ({ ...s, placement: playersAlive }));
            }
            return nextH;
          });
        } else {
          setIsInsideStorm(false);
        }

        // Update Bot AI (Move, Aim, Shoot, Simulate Bot vs Bot)
        botsListRef.current.forEach((bot) => {
          if (bot.isDead) return;

          bot.dirTimer -= delta;
          if (bot.dirTimer <= 0) {
            bot.dirTimer = 2 + Math.random() * 3;
            // Guide towards storm center
            const toCenter = new THREE.Vector3(-bot.group.position.x, 0, -bot.group.position.z).normalize();
            bot.targetDir.copy(toCenter).add(new THREE.Vector3((Math.random() - 0.5) * 0.8, 0, (Math.random() - 0.5) * 0.8)).normalize();
          }

          // Move bot
          bot.group.position.x += bot.targetDir.x * bot.speed * delta;
          bot.group.position.z += bot.targetDir.z * bot.speed * delta;
          bot.group.lookAt(bot.group.position.x + bot.targetDir.x, 1.1, bot.group.position.z + bot.targetDir.z);

          // Bot combat vs player
          const distToPlayer = bot.group.position.distanceTo(playerPosRef.current);
          if (distToPlayer < 45 && !isInVehicle) {
            bot.shootCooldown -= delta;
            if (bot.shootCooldown <= 0) {
              bot.shootCooldown = 2.2 + Math.random() * 1.5;
              playSfx('shot');

              // 40% hit chance on player
              if (Math.random() < 0.42) {
                playSfx('hit_marker');
                const dmg = 15 + Math.round(Math.random() * 10);
                setPlayerShield((sh) => {
                  if (sh > 0) {
                    return Math.max(0, sh - dmg);
                  } else {
                    setPlayerHealth((hp) => {
                      const nextHp = Math.max(0, hp - dmg);
                      if (nextHp <= 0) {
                        setGameState('game_over');
                        setMatchStats((s) => ({ ...s, placement: playersAlive }));
                      }
                      return nextHp;
                    });
                    return 0;
                  }
                });
              }
            }
          }

          // Bot cooldowns
          if (bot.buildCooldown > 0) bot.buildCooldown -= delta;
        });

        // In Vehicle (4x4 Jeep)
        if (isInVehicle && vehicleGroupRef.current) {
          const car = vehicleGroupRef.current;
          let accel = 0;
          let steer = 0;

          if (keysRef.current['KeyW']) accel += 34.0;
          if (keysRef.current['KeyS']) accel -= 18.0;
          if (keysRef.current['KeyA']) steer += 2.0;
          if (keysRef.current['KeyD']) steer -= 2.0;

          vehicleSpeedRef.current += accel * delta;
          vehicleSpeedRef.current *= 0.95; // friction
          vehicleYawRef.current += steer * (vehicleSpeedRef.current / 22.0) * delta;

          car.rotation.y = vehicleYawRef.current;
          car.position.x -= Math.sin(vehicleYawRef.current) * vehicleSpeedRef.current * delta;
          car.position.z -= Math.cos(vehicleYawRef.current) * vehicleSpeedRef.current * delta;
          vehiclePosRef.current.copy(car.position);

          playerPosRef.current.copy(car.position).add(new THREE.Vector3(0, 1.2, 0));
          setVehicleSpeed(Math.round(Math.abs(vehicleSpeedRef.current * 3.6)));

          // Check if vehicle rams enemy bots!
          botsListRef.current.forEach((bot) => {
            if (bot.isDead) return;
            if (car.position.distanceTo(bot.group.position) < 3.2 && Math.abs(vehicleSpeedRef.current) > 8) {
              bot.isDead = true;
              bot.group.visible = false;
              playSfx('elim');
              setEliminations((prev) => prev + 1);
              setPlayersAlive((prev) => Math.max(1, prev - 1));
              setKillFeed((prev) => [
                { id: Math.random().toString(), text: `🚗 Rammed and eliminated Player with 4x4 Jeep!` },
                ...prev.slice(0, 3)
              ]);
            }
          });

          // Third-person vehicle chase camera
          camera.position.set(
            car.position.x + Math.sin(vehicleYawRef.current) * 9.5,
            car.position.y + 4.2,
            car.position.z + Math.cos(vehicleYawRef.current) * 9.5
          );
          camera.lookAt(car.position.x, car.position.y + 1.2, car.position.z);
        } else {
          // On Foot TPS Movement
          const moveSpeed = keysRef.current['ShiftLeft'] ? 13.5 : 7.8;
          const yaw = playerYawRef.current;
          const moveVec = new THREE.Vector3();

          if (keysRef.current['KeyW']) {
            moveVec.x -= Math.sin(yaw);
            moveVec.z -= Math.cos(yaw);
          }
          if (keysRef.current['KeyS']) {
            moveVec.x += Math.sin(yaw);
            moveVec.z += Math.cos(yaw);
          }
          if (keysRef.current['KeyA']) {
            moveVec.x -= Math.cos(yaw);
            moveVec.z += Math.sin(yaw);
          }
          if (keysRef.current['KeyD']) {
            moveVec.x += Math.cos(yaw);
            moveVec.z -= Math.sin(yaw);
          }

          if (moveVec.lengthSq() > 0) {
            moveVec.normalize();
            playerPosRef.current.x += moveVec.x * moveSpeed * delta;
            playerPosRef.current.z += moveVec.z * moveSpeed * delta;
          }

          // Jump
          if (keysRef.current['Space'] && isGroundedRef.current) {
            playerVelRef.current.y = 8.8;
            isGroundedRef.current = false;
          }

          playerVelRef.current.y -= 22.0 * delta;
          playerPosRef.current.y += playerVelRef.current.y * delta;

          if (playerPosRef.current.y <= 1.2) {
            playerPosRef.current.y = 1.2;
            playerVelRef.current.y = 0;
            isGroundedRef.current = true;
          }

          if (playerGroupRef.current) {
            playerGroupRef.current.position.copy(playerPosRef.current);
            playerGroupRef.current.rotation.y = yaw;
          }

          // Over-the-shoulder Third Person TPS Camera
          const camDist = isAdsRef.current ? 2.5 : 4.8;
          const camHeight = isAdsRef.current ? 1.6 : 2.1;
          const shoulderOffset = 0.85;

          const forward = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
          const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));

          camera.position.copy(playerPosRef.current)
            .add(new THREE.Vector3(0, camHeight, 0))
            .addScaledVector(forward, -camDist)
            .addScaledVector(right, shoulderOffset);

          const lookTarget = new THREE.Vector3()
            .copy(playerPosRef.current)
            .add(new THREE.Vector3(0, 1.6, 0))
            .addScaledVector(forward, 25);
          camera.lookAt(lookTarget);

          // Interaction Prompt distance checks
          const distCar = playerPosRef.current.distanceTo(vehiclePosRef.current);
          let foundChest = false;
          for (const ch of chestsListRef.current) {
            if (!ch.isOpened && playerPosRef.current.distanceTo(ch.position) < 4.5) {
              setInteractPrompt('Press [E] to Open Golden Chest');
              foundChest = true;
              break;
            }
          }

          if (!foundChest) {
            if (distCar < 5.5) {
              setInteractPrompt('Press [F] to Drive 4x4 Jeep');
            } else {
              setInteractPrompt(null);
            }
          }
        }

        // Draw Real-time Radar Minimap
        if (minimapCanvasRef.current) {
          const cvs = minimapCanvasRef.current;
          const mctx = cvs.getContext('2d');
          if (mctx) {
            const size = cvs.width;
            const center = size / 2;
            const mapScale = size / 400; // 400m island mapped to size

            mctx.clearRect(0, 0, size, size);

            // Island background
            mctx.fillStyle = '#15803d';
            mctx.beginPath();
            mctx.arc(center, center, center - 2, 0, Math.PI * 2);
            mctx.fill();

            // Safe Zone Target Circle (White)
            const targetR = stormTargetRadiusRef.current * mapScale;
            mctx.strokeStyle = '#ffffff';
            mctx.lineWidth = 2;
            mctx.beginPath();
            mctx.arc(center + stormCenterRef.current.x * mapScale, center + stormCenterRef.current.y * mapScale, targetR, 0, Math.PI * 2);
            mctx.stroke();

            // Shrinking Purple Storm Wall
            const stormR = stormRadiusRef.current * mapScale;
            mctx.strokeStyle = '#a855f7';
            mctx.lineWidth = 3;
            mctx.beginPath();
            mctx.arc(center, center, stormR, 0, Math.PI * 2);
            mctx.stroke();

            // Chests (Yellow dots)
            mctx.fillStyle = '#facc15';
            chestsListRef.current.forEach((ch) => {
              if (!ch.isOpened) {
                const cx = center + ch.position.x * mapScale;
                const cy = center + ch.position.z * mapScale;
                mctx.beginPath();
                mctx.arc(cx, cy, 3, 0, Math.PI * 2);
                mctx.fill();
              }
            });

            // Enemy Bots (Red dots within range)
            mctx.fillStyle = '#ef4444';
            botsListRef.current.forEach((b) => {
              if (!b.isDead) {
                const bx = center + b.group.position.x * mapScale;
                const by = center + b.group.position.z * mapScale;
                mctx.beginPath();
                mctx.arc(bx, by, 3, 0, Math.PI * 2);
                mctx.fill();
              }
            });

            // Player Icon (White arrow pointing forward)
            const px = center + playerPosRef.current.x * mapScale;
            const py = center + playerPosRef.current.z * mapScale;
            mctx.save();
            mctx.translate(px, py);
            mctx.rotate(playerYawRef.current);
            mctx.fillStyle = '#38bdf8';
            mctx.beginPath();
            mctx.moveTo(0, -6);
            mctx.lineTo(4, 5);
            mctx.lineTo(-4, 5);
            mctx.closePath();
            mctx.fill();
            mctx.restore();
          }
        }
      }

      renderer.render(scene, camera);
    };

    const stormTimerRef = { current: 45 };
    animate();

    const handleResize = () => {
      if (!mountRef.current || !rendererRef.current || !cameraRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      document.removeEventListener('pointerlockchange', handlePointerLockChange);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      renderer.dispose();
    };
  }, [gameState, selectedSkin, isInVehicle, inventory, activeSlot, playerWood, playerStone, playerMetal, selectedBuildMaterial]);

  const activeWeapon = inventory[activeSlot] || inventory[0];

  return (
    <div className={`relative w-full rounded-3xl overflow-hidden bg-stone-950 border-2 border-stone-800 shadow-2xl select-none ${isFullscreen ? 'fixed inset-0 z-50 rounded-none h-screen min-h-screen' : 'min-h-[720px] flex flex-col justify-between'}`}>
      {/* ================= 1. LOBBY SCREEN (FORTZONE / FORTNITE STYLE LOCKER) ================= */}
      {gameState === 'lobby' && (
        <div className="p-8 sm:p-12 max-w-4xl mx-auto space-y-8 animate-in fade-in my-auto text-center">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-mono font-bold">
              <span>🚗 3D Third-Person Shooter • Fortzone Battle Royale</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black font-serif text-amber-400 tracking-wider uppercase drop-shadow-[0_0_35px_rgba(245,158,11,0.8)]">
              FORTZONE BATTLE ROYALE
            </h1>
            <p className="text-xs sm:text-sm text-stone-300 max-w-2xl mx-auto font-sans leading-relaxed">
              Full 3D browser Battle Royale: Board the Flying Battle Bus, skydive onto the island, drive 4x4 off-road vehicles, harvest trees & rocks with your pickaxe, place instant 3D walls & ramps, and eliminate 15 bots to claim the <strong>#1 Victory Royale</strong>!
            </p>
          </div>

          {/* Skin Selection Grid */}
          <div className="space-y-3">
            <span className="text-xs font-mono text-stone-400 font-bold block uppercase tracking-wider">
              Choose Your 3D Battle Skin:
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {SKINS.map((skin) => {
                const isSelected = selectedSkin.id === skin.id;
                return (
                  <button
                    key={skin.id}
                    type="button"
                    onClick={() => setSelectedSkin(skin)}
                    className={`p-3 rounded-2xl border text-center transition flex flex-col items-center ${
                      isSelected
                        ? 'bg-amber-500/20 border-amber-400 shadow-xl ring-2 ring-amber-400/60 scale-105'
                        : 'bg-stone-900 border-stone-800 hover:border-stone-700 text-stone-400'
                    }`}
                  >
                    <div className="w-16 h-16 rounded-xl overflow-hidden border border-stone-700 bg-black mb-2 shadow">
                      <img src={skin.photoUrl} alt={skin.name} className="w-full h-full object-cover" />
                    </div>
                    <span className="font-serif font-black text-xs text-white truncate block">{skin.name}</span>
                    <span className="text-[10px] text-stone-400 truncate block">{skin.title.split('•')[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Controls Quick Reference */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono text-stone-300 max-w-2xl mx-auto bg-stone-900/80 p-3.5 rounded-2xl border border-stone-800">
            <div><strong className="text-amber-400">WASD:</strong> Move / Drive</div>
            <div><strong className="text-amber-400">Mouse:</strong> 3D TPS Aim / Shoot</div>
            <div><strong className="text-amber-400">Q / R / C:</strong> Wall / Ramp / Floor</div>
            <div><strong className="text-amber-400">F / E:</strong> Drive Jeep / Open Chest</div>
          </div>

          {/* Board Battle Bus Button */}
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={handleLaunchBus}
              className="px-12 py-4 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:to-yellow-300 text-stone-950 font-serif font-black text-lg tracking-wider transition shadow-2xl shadow-amber-950/80 flex items-center gap-3 border-2 border-yellow-200 ring-4 ring-amber-500/40 hover:scale-105 cursor-pointer"
            >
              <Play className="w-6 h-6 fill-current" />
              <span>BOARD BATTLE BUS & DROP IN!</span>
            </button>
          </div>
        </div>
      )}

      {/* ================= 2. ACTIVE 3D GAMEPLAY VIEWPORT ================= */}
      {(gameState === 'bus' || gameState === 'skydive' || gameState === 'playing') && (
        <div className={`relative w-full ${isFullscreen ? 'h-full' : 'h-[720px]'} overflow-hidden`} onClick={requestPointerLock}>
          {/* Three.js Canvas Container */}
          <div ref={mountRef} className="absolute inset-0 w-full h-full" />

          {/* Purple Storm Vignette Overlay when Outside Zone */}
          {isInsideStorm && (
            <div className="absolute inset-0 pointer-events-none z-20 border-[24px] border-purple-600/60 shadow-[inset_0_0_120px_rgba(168,85,247,0.8)] animate-pulse flex items-center justify-center">
              <div className="px-6 py-2 rounded-2xl bg-purple-950/90 border border-purple-400 text-purple-200 font-mono text-sm font-black tracking-widest uppercase">
                ⚠️ YOU ARE TAKING STORM DAMAGE! RUN TO SAFE ZONE!
              </div>
            </div>
          )}

          {/* Sniper Scope Overlay (Right Click ADS with Sniper) */}
          {isAdsActive && activeWeapon.type === 'sniper' && (
            <div className="absolute inset-0 pointer-events-none z-30 flex items-center justify-center bg-black/85">
              {/* Circular Scope Aperture */}
              <div className="relative w-[500px] h-[500px] rounded-full border-4 border-stone-800 shadow-[0_0_0_9999px_rgba(0,0,0,0.95)] flex items-center justify-center overflow-hidden">
                {/* Crosshairs & Mil-dots */}
                <div className="absolute inset-x-0 h-[2px] bg-red-500" />
                <div className="absolute inset-y-0 w-[2px] bg-red-500" />
                <div className="w-4 h-4 rounded-full border border-red-500/60" />
                <div className="w-12 h-12 rounded-full border border-red-500/30" />
                <div className="absolute bottom-6 font-mono text-xs text-red-400 font-bold">4.0x BOLT-ACTION SCOPE</div>
              </div>
            </div>
          )}

          {/* Pointer Lock Overlay */}
          {!isPointerLocked && (
            <div className="absolute inset-0 z-40 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4">
              <div className="bg-stone-900/95 border border-amber-500/60 rounded-3xl p-6 text-center space-y-4 max-w-md shadow-2xl animate-in zoom-in-95">
                <div className="w-14 h-14 rounded-full bg-amber-500/20 border border-amber-400 flex items-center justify-center mx-auto text-2xl text-amber-300">
                  🎯
                </div>
                <h3 className="font-serif font-black text-xl text-white uppercase tracking-wider">CLICK TO PLAY (3D MOUSE LOOK)</h3>
                <p className="text-xs font-mono text-stone-300 leading-relaxed">
                  Click inside the game window to lock mouse look. Move mouse to aim crosshair, <strong>WASD</strong> to run/drive, <strong>[Q/R/C]</strong> to build, and <strong>[F]</strong> to drive the 4x4 Jeep!
                </p>
                <button
                  type="button"
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-400 text-stone-950 font-serif font-black text-sm tracking-wide shadow-lg hover:brightness-110 cursor-pointer"
                >
                  ENTER 3D WORLD
                </button>
              </div>
            </div>
          )}

          {/* Center Crosshair (Reticle) */}
          {gameState === 'playing' && !(isAdsActive && activeWeapon.type === 'sniper') && (
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-20">
              <div className="relative w-7 h-7 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-white shadow-sm ring-1 ring-black/60" />
                <div className="absolute top-0 w-0.5 h-2 bg-white/90 shadow-sm" />
                <div className="absolute bottom-0 w-0.5 h-2 bg-white/90 shadow-sm" />
                <div className="absolute left-0 h-0.5 w-2 bg-white/90 shadow-sm" />
                <div className="absolute right-0 h-0.5 w-2 bg-white/90 shadow-sm" />
              </div>
            </div>
          )}

          {/* Floating Damage & Material Popups */}
          <div className="absolute inset-0 pointer-events-none z-25 overflow-hidden">
            {floatingDamage.map((d) => (
              <div
                key={d.id}
                className={`absolute animate-bounce font-black text-lg ${
                  d.isCrit ? 'text-yellow-300 scale-125' : typeof d.val === 'string' ? 'text-amber-300' : 'text-white'
                }`}
                style={{ left: `${d.x}px`, top: `${d.y}px` }}
              >
                {d.val}
              </div>
            ))}
          </div>

          {/* TOP HUD: Alive Count, Storm Timer, Killfeed, Minimap */}
          <div className="absolute top-4 inset-x-4 z-30 flex items-start justify-between pointer-events-none">
            {/* Top Left: Status & Jeep metrics */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs">
                <div className="px-3 py-1.5 rounded-xl bg-black/85 border border-stone-700 text-white flex items-center gap-1.5 shadow-md">
                  <span className="text-amber-400">🪖</span>
                  <span className="font-bold">{playersAlive} ALIVE</span>
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-black/85 border border-stone-700 text-white flex items-center gap-1.5 shadow-md">
                  <Skull className="w-3.5 h-3.5 text-red-400" />
                  <span className="font-bold">{eliminations} KILLS</span>
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-purple-950/85 border border-purple-500 text-purple-200 flex items-center gap-1.5 shadow-md">
                  <span>⚡ STORM: 0:{stormTimer < 10 ? `0${stormTimer}` : stormTimer}</span>
                </div>
              </div>

              {isInVehicle && (
                <div className="px-4 py-2 rounded-2xl bg-blue-950/90 border border-blue-400 text-blue-200 font-mono text-xs font-bold flex items-center gap-2 shadow-lg animate-pulse">
                  <Car className="w-4 h-4 text-blue-400" />
                  <span>4x4 OFF-ROAD JEEP: {vehicleSpeed} KM/H • PRESS [F] TO EXIT</span>
                </div>
              )}
            </div>

            {/* Top Right: Radar Minimap & Killfeed */}
            <div className="flex flex-col items-end gap-2">
              <div className="relative w-32 h-32 rounded-2xl border-2 border-stone-700 bg-black/80 overflow-hidden shadow-2xl">
                <canvas ref={minimapCanvasRef} width={128} height={128} className="w-full h-full" />
                <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/80 text-[8px] font-mono text-stone-300">
                  RADAR
                </div>
              </div>

              {/* Killfeed */}
              <div className="space-y-1 font-mono text-[10px] text-right max-w-xs">
                {killFeed.map((kf) => (
                  <div key={kf.id} className="px-2.5 py-1 rounded-lg bg-black/80 border border-stone-800 text-stone-200 shadow">
                    {kf.text}
                  </div>
                ))}
              </div>

              {/* Screen Mode & Sound Buttons */}
              <div className="flex items-center gap-1 pointer-events-auto">
                <button
                  type="button"
                  onClick={() => setIsFullscreen(!isFullscreen)}
                  className="p-1.5 rounded-lg bg-black/70 hover:bg-black border border-stone-700 text-stone-300 hover:text-white"
                  title="Toggle Fullscreen"
                >
                  {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => setSoundMuted(!soundMuted)}
                  className="p-1.5 rounded-lg bg-black/70 hover:bg-black border border-stone-700 text-stone-300 hover:text-white"
                  title="Mute Sound"
                >
                  {soundMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
                </button>
              </div>
            </div>
          </div>

          {/* Bus Jump Prompt */}
          {gameState === 'bus' && (
            <div className="absolute inset-x-0 bottom-24 flex justify-center z-30 pointer-events-none">
              <button
                type="button"
                onClick={handleJumpFromBus}
                className="px-10 py-4 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-stone-950 font-mono font-black text-base uppercase tracking-wider shadow-2xl animate-pulse pointer-events-auto hover:scale-105 transition cursor-pointer border-2 border-yellow-200"
              >
                🪂 JUMP FROM BATTLE BUS [SPACE]
              </button>
            </div>
          )}

          {/* Skydiving Altitude HUD */}
          {gameState === 'skydive' && (
            <div className="absolute inset-x-0 bottom-24 flex justify-center z-30 pointer-events-none">
              <div className="px-6 py-2.5 rounded-2xl bg-black/85 border border-cyan-400 text-cyan-300 font-mono text-xs font-bold animate-pulse shadow-xl">
                ALTITUDE: {altitude}m • PRESS [SPACE] TO TOGGLE GLIDER
              </div>
            </div>
          )}

          {/* Interaction Prompt (e.g. [E] Open Chest / [F] Drive Jeep) */}
          {interactPrompt && !isInVehicle && gameState === 'playing' && (
            <div className="absolute bottom-28 inset-x-0 flex justify-center z-30 pointer-events-none">
              <span className="px-5 py-2.5 rounded-2xl bg-black/90 border border-amber-400 text-amber-300 font-mono text-xs font-bold shadow-2xl animate-bounce">
                {interactPrompt}
              </span>
            </div>
          )}

          {/* BOTTOM HUD: Shield/Health Bars, Materials, 5-Slot Inventory & 3D Building Bar */}
          {gameState === 'playing' && (
            <div className="absolute bottom-4 inset-x-4 z-30 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pointer-events-none">
              {/* Health (Green) & Shield (Blue) + Materials */}
              <div className="space-y-1.5 max-w-xs w-full pointer-events-auto">
                {/* Shield */}
                <div className="space-y-0.5">
                  <div className="flex justify-between text-[11px] font-mono font-bold text-cyan-300">
                    <span className="flex items-center gap-1"><Shield className="w-3.5 h-3.5 fill-current" /> SHIELD</span>
                    <span>{Math.round(playerShield)} / 100</span>
                  </div>
                  <div className="h-3.5 rounded-lg bg-stone-950/90 border border-cyan-600 p-0.5 shadow-inner">
                    <div className="h-full rounded bg-gradient-to-r from-cyan-600 to-sky-400 transition-all duration-200" style={{ width: `${playerShield}%` }} />
                  </div>
                </div>

                {/* Health */}
                <div className="space-y-0.5">
                  <div className="flex justify-between text-[11px] font-mono font-bold text-emerald-300">
                    <span className="flex items-center gap-1"><Heart className="w-3.5 h-3.5 fill-current" /> HEALTH</span>
                    <span>{Math.round(playerHealth)} / 100</span>
                  </div>
                  <div className="h-3.5 rounded-lg bg-stone-950/90 border border-emerald-600 p-0.5 shadow-inner">
                    <div className="h-full rounded bg-gradient-to-r from-emerald-600 to-green-400 transition-all duration-200" style={{ width: `${playerHealth}%` }} />
                  </div>
                </div>

                {/* Materials Selector */}
                <div className="grid grid-cols-3 gap-1 text-[11px] font-mono">
                  <button
                    type="button"
                    onClick={() => setSelectedBuildMaterial('wood')}
                    className={`px-2 py-1 rounded-xl border flex justify-between items-center transition cursor-pointer ${
                      selectedBuildMaterial === 'wood' ? 'bg-amber-950/80 border-amber-400 text-amber-300 font-bold' : 'bg-black/80 border-stone-800 text-stone-400'
                    }`}
                  >
                    <span>🪵 Wood</span>
                    <span>{playerWood}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedBuildMaterial('stone')}
                    className={`px-2 py-1 rounded-xl border flex justify-between items-center transition cursor-pointer ${
                      selectedBuildMaterial === 'stone' ? 'bg-stone-800 border-stone-300 text-stone-200 font-bold' : 'bg-black/80 border-stone-800 text-stone-400'
                    }`}
                  >
                    <span>🪨 Stone</span>
                    <span>{playerStone}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedBuildMaterial('metal')}
                    className={`px-2 py-1 rounded-xl border flex justify-between items-center transition cursor-pointer ${
                      selectedBuildMaterial === 'metal' ? 'bg-slate-800 border-slate-300 text-slate-200 font-bold' : 'bg-black/80 border-stone-800 text-stone-400'
                    }`}
                  >
                    <span>🔩 Metal</span>
                    <span>{playerMetal}</span>
                  </button>
                </div>
              </div>

              {/* 5-Slot Weapon Inventory */}
              <div className="flex items-center gap-1.5 pointer-events-auto">
                {inventory.map((item, idx) => {
                  const isActive = activeSlot === idx;
                  const rTheme = RARITY_THEMES[item.rarity];
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveSlot(idx)}
                      className={`w-14 h-16 rounded-2xl border-2 flex flex-col justify-between p-1 transition cursor-pointer ${
                        isActive ? 'border-yellow-300 scale-105 ring-2 ring-yellow-400 shadow-xl' : 'border-stone-700'
                      }`}
                      style={{ backgroundColor: rTheme.bg, borderColor: isActive ? '#fde047' : rTheme.border }}
                    >
                      <span className="text-[10px] font-mono font-bold text-stone-400">[{idx + 1}]</span>
                      <span className="text-xl text-center">{item.icon}</span>
                      <span className="text-[9px] font-mono text-stone-300 truncate text-center">{item.name.split(' ')[0]}</span>
                    </button>
                  );
                })}
              </div>

              {/* 3D Instant Building Hotbar (Q: Wall, R: Ramp, C: Floor) */}
              <div className="flex items-center gap-1.5 pointer-events-auto">
                {[
                  { key: 'Q', type: 'wall' as const, label: 'Wall', icon: '🧱' },
                  { key: 'R', type: 'ramp' as const, label: 'Ramp', icon: '📐' },
                  { key: 'C', type: 'floor' as const, label: 'Floor', icon: '⬜' },
                ].map((b) => (
                  <button
                    key={b.key}
                    type="button"
                    onClick={() => place3DStructure(b.type)}
                    className="px-3 py-2 rounded-2xl bg-black/85 border border-sky-400 text-sky-300 hover:bg-sky-950/80 font-mono text-xs font-bold flex flex-col items-center shadow-lg transition hover:scale-105 cursor-pointer"
                  >
                    <span className="text-[10px] text-amber-300">[{b.key}]</span>
                    <span>{b.icon} {b.label}</span>
                    <span className="text-[8px] text-stone-400">10 Mat</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================= 3. VICTORY ROYALE SCREEN ================= */}
      {gameState === 'victory' && (
        <div className="p-8 sm:p-12 max-w-2xl mx-auto space-y-6 animate-in zoom-in-95 my-auto text-center">
          <div className="space-y-3">
            <div className="inline-flex p-3 rounded-3xl bg-amber-500/20 border-2 border-amber-400 shadow-2xl animate-bounce">
              <Trophy className="w-16 h-16 text-yellow-300 fill-current" />
            </div>
            <h1 className="text-5xl sm:text-7xl font-black font-serif text-yellow-300 uppercase tracking-widest drop-shadow-[0_0_40px_rgba(250,204,21,0.9)]">
              #1 VICTORY ROYALE
            </h1>
            <p className="text-sm font-mono text-amber-200">
              You are the Last Survivor Standing on the Grand Line!
            </p>
          </div>

          {/* Match Statistics Card */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-stone-900/90 border border-amber-500/40 p-4 rounded-3xl font-mono text-center">
            <div>
              <span className="text-[10px] text-stone-400 uppercase block">Eliminations</span>
              <span className="text-2xl font-black text-yellow-300">{eliminations}</span>
            </div>
            <div>
              <span className="text-[10px] text-stone-400 uppercase block">Damage Dealt</span>
              <span className="text-2xl font-black text-amber-400">{matchStats.damageDealt}</span>
            </div>
            <div>
              <span className="text-[10px] text-stone-400 uppercase block">Forts Built</span>
              <span className="text-2xl font-black text-sky-400">{matchStats.structuresBuilt}</span>
            </div>
            <div>
              <span className="text-[10px] text-stone-400 uppercase block">Rank</span>
              <span className="text-2xl font-black text-emerald-400">#1 / 16</span>
            </div>
          </div>

          <div className="flex justify-center gap-4 pt-4">
            <button
              type="button"
              onClick={handleLaunchBus}
              className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-stone-950 font-serif font-black text-base uppercase tracking-wider transition shadow-2xl cursor-pointer"
            >
              PLAY AGAIN & DROP IN
            </button>
            <button
              type="button"
              onClick={() => setGameState('lobby')}
              className="px-6 py-3.5 rounded-2xl bg-stone-800 hover:bg-stone-700 text-stone-200 font-mono text-sm uppercase tracking-wider transition cursor-pointer"
            >
              BACK TO LOCKER
            </button>
          </div>
        </div>
      )}

      {/* ================= 4. GAME OVER SCREEN ================= */}
      {gameState === 'game_over' && (
        <div className="p-8 sm:p-12 max-w-xl mx-auto space-y-6 animate-in zoom-in-95 my-auto text-center">
          <div className="space-y-2">
            <div className="w-16 h-16 rounded-full bg-red-500/20 border-2 border-red-500 flex items-center justify-center mx-auto text-3xl">
              💀
            </div>
            <h2 className="text-4xl font-black font-serif text-red-500 uppercase tracking-wider">
              ELIMINATED
            </h2>
            <p className="text-sm font-mono text-stone-400">
              Placed #{matchStats.placement || 4} of 16 Players
            </p>
          </div>

          <div className="flex justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={handleLaunchBus}
              className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-red-600 to-orange-600 text-white font-serif font-black text-base uppercase tracking-wider transition shadow-2xl hover:scale-105 cursor-pointer"
            >
              RESPAWN & TRY AGAIN
            </button>
            <button
              type="button"
              onClick={() => setGameState('lobby')}
              className="px-6 py-3.5 rounded-2xl bg-stone-800 hover:bg-stone-700 text-stone-200 font-mono text-sm uppercase tracking-wider transition cursor-pointer"
            >
              LOCKER
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

import React from 'react';

export interface DevilFruitVisualProps {
  name?: string;
  japaneseName?: string;
  type?: string;
  appearance?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  animate?: boolean;
}

interface FruitColorPalette {
  primary: string;
  secondary: string;
  accent: string;
  glow: string;
  stem: string;
  shape: 'round' | 'heart' | 'spiked' | 'teardrop' | 'crystalline' | 'star';
  auraType: 'flame' | 'lightning' | 'frost' | 'darkness' | 'room' | 'golden' | 'cosmic' | 'seismic';
}

function getFruitVisualTheme(name = '', japaneseName = '', type = '', appearance = ''): FruitColorPalette {
  const combined = `${name} ${japaneseName} ${type} ${appearance}`.toLowerCase();

  // 1. Specific Canonical Fruits
  if (combined.includes('nika') || combined.includes('gomu gomu')) {
    return {
      primary: '#8b5cf6', // Violet
      secondary: '#6d28d9',
      accent: '#fbbf24', // Sun God gold
      glow: 'rgba(251, 191, 36, 0.45)',
      stem: '#15803d',
      shape: 'round',
      auraType: 'golden',
    };
  }
  if (combined.includes('mera mera') || combined.includes('flame') || combined.includes('fire') || combined.includes('solar')) {
    return {
      primary: '#f97316', // Orange
      secondary: '#dc2626', // Red
      accent: '#facc15', // Yellow
      glow: 'rgba(249, 115, 22, 0.55)',
      stem: '#d97706',
      shape: 'round',
      auraType: 'flame',
    };
  }
  if (combined.includes('ope ope') || combined.includes('op-op') || combined.includes('heart')) {
    return {
      primary: '#ef4444', // Heart Red
      secondary: '#b91c1c',
      accent: '#38bdf8', // Blue ROOM
      glow: 'rgba(56, 189, 248, 0.45)',
      stem: '#65a30d',
      shape: 'heart',
      auraType: 'room',
    };
  }
  if (combined.includes('yami yami') || combined.includes('dark') || combined.includes('void') || combined.includes('shadow')) {
    return {
      primary: '#3b0764', // Deep Violet Obsidian
      secondary: '#1e1b4b',
      accent: '#c084fc',
      glow: 'rgba(192, 132, 252, 0.4)',
      stem: '#475569',
      shape: 'teardrop',
      auraType: 'darkness',
    };
  }
  if (combined.includes('gura gura') || combined.includes('tremor') || combined.includes('earthquake')) {
    return {
      primary: '#e2e8f0', // Pale seismic crystal
      secondary: '#94a3b8',
      accent: '#38bdf8',
      glow: 'rgba(226, 232, 240, 0.5)',
      stem: '#64748b',
      shape: 'round',
      auraType: 'seismic',
    };
  }
  if (combined.includes('goro goro') || combined.includes('rumble') || combined.includes('thunder') || combined.includes('lightning')) {
    return {
      primary: '#facc15', // Lightning Gold
      secondary: '#eab308',
      accent: '#60a5fa', // Blue sparks
      glow: 'rgba(250, 204, 21, 0.55)',
      stem: '#ca8a04',
      shape: 'round',
      auraType: 'lightning',
    };
  }
  if (combined.includes('hie hie') || combined.includes('ice') || combined.includes('frost') || combined.includes('permafrost') || combined.includes('glacier')) {
    return {
      primary: '#38bdf8', // Icy Cyan
      secondary: '#0284c7',
      accent: '#e0f2fe',
      glow: 'rgba(56, 189, 248, 0.5)',
      stem: '#0369a1',
      shape: 'crystalline',
      auraType: 'frost',
    };
  }
  if (combined.includes('magu magu') || combined.includes('magma')) {
    return {
      primary: '#7f1d1d', // Volcanic Char
      secondary: '#450a0a',
      accent: '#ea580c', // Molten Orange
      glow: 'rgba(234, 88, 12, 0.55)',
      stem: '#292524',
      shape: 'round',
      auraType: 'flame',
    };
  }
  if (combined.includes('pika pika') || combined.includes('glint') || combined.includes('light')) {
    return {
      primary: '#fef08a', // Supernal Gold
      secondary: '#facc15',
      accent: '#ffffff',
      glow: 'rgba(254, 240, 138, 0.65)',
      stem: '#eab308',
      shape: 'star',
      auraType: 'golden',
    };
  }
  if (combined.includes('uo uo') || combined.includes('seiryu') || combined.includes('dragon')) {
    return {
      primary: '#0284c7', // Azure Dragon
      secondary: '#075985',
      accent: '#f97316',
      glow: 'rgba(2, 132, 199, 0.5)',
      stem: '#0c4a6e',
      shape: 'spiked',
      auraType: 'flame',
    };
  }
  if (combined.includes('tori tori') || combined.includes('phoenix')) {
    return {
      primary: '#06b6d4', // Phoenix Blue
      secondary: '#0e7490',
      accent: '#fbbf24',
      glow: 'rgba(6, 182, 212, 0.55)',
      stem: '#155e75',
      shape: 'spiked',
      auraType: 'flame',
    };
  }
  if (combined.includes('zushi zushi') || combined.includes('gravity') || combined.includes('meteor')) {
    return {
      primary: '#581c87', // Gravity Purple
      secondary: '#3b0764',
      accent: '#a855f7',
      glow: 'rgba(168, 85, 247, 0.45)',
      stem: '#475569',
      shape: 'round',
      auraType: 'cosmic',
    };
  }
  if (combined.includes('fenrir') || combined.includes('beast') || combined.includes('wolf')) {
    return {
      primary: '#1e293b', // Midnight Silver
      secondary: '#0f172a',
      accent: '#38bdf8',
      glow: 'rgba(56, 189, 248, 0.45)',
      stem: '#475569',
      shape: 'spiked',
      auraType: 'frost',
    };
  }
  if (combined.includes('sound') || combined.includes('acoustic') || combined.includes('vibration')) {
    return {
      primary: '#0d9488', // Teal Resonance
      secondary: '#115e59',
      accent: '#2dd4bf',
      glow: 'rgba(45, 212, 191, 0.45)',
      stem: '#134e4a',
      shape: 'round',
      auraType: 'seismic',
    };
  }

  // 2. Class-Based Heuristics
  if (type.includes('Logia')) {
    return {
      primary: '#e11d48',
      secondary: '#9f1239',
      accent: '#fb7185',
      glow: 'rgba(225, 29, 72, 0.45)',
      stem: '#881337',
      shape: 'round',
      auraType: 'flame',
    };
  }
  if (type.includes('Zoan')) {
    return {
      primary: '#16a34a',
      secondary: '#166534',
      accent: '#facc15',
      glow: 'rgba(34, 197, 94, 0.45)',
      stem: '#14532d',
      shape: 'spiked',
      auraType: 'golden',
    };
  }

  // Default Paramecia
  return {
    primary: '#9333ea', // Royal Purple
    secondary: '#6b21a8',
    accent: '#f472b6',
    glow: 'rgba(147, 51, 234, 0.45)',
    stem: '#15803d',
    shape: 'round',
    auraType: 'cosmic',
  };
}

export const DevilFruitIllustration: React.FC<DevilFruitVisualProps> = ({
  name = 'Devil Fruit',
  japaneseName = '',
  type = 'Paramecia',
  appearance = '',
  size = 'md',
  className = '',
  animate = true,
}) => {
  const theme = getFruitVisualTheme(name, japaneseName, type, appearance);

  const dimension = size === 'sm' ? 48 : size === 'md' ? 84 : size === 'lg' ? 140 : 220;

  // Unique ID prefix for SVG filters & gradients to avoid collision
  const uid = React.useId().replace(/[:]/g, '');

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: dimension, height: dimension }}
      title={`${name} (${japaneseName || type})`}
    >
      <svg
        viewBox="0 0 100 100"
        className={`w-full h-full overflow-visible drop-shadow-xl ${animate ? 'transition-transform duration-300 hover:scale-105' : ''}`}
      >
        <defs>
          {/* Main Fruit Sphere 3D Radial Gradient */}
          <radialGradient id={`fruitGrad_${uid}`} cx="38%" cy="32%" r="65%">
            <stop offset="0%" stopColor={theme.accent} />
            <stop offset="35%" stopColor={theme.primary} />
            <stop offset="85%" stopColor={theme.secondary} />
            <stop offset="100%" stopColor="#09090b" />
          </radialGradient>

          {/* Stem Woody Gradient */}
          <linearGradient id={`stemGrad_${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={theme.stem} />
            <stop offset="70%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#09090b" />
          </linearGradient>

          {/* Supernatural Glow Filter */}
          <filter id={`glow_${uid}`} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer Supernatural Glow Halo */}
        <circle
          cx="50"
          cy="56"
          r="38"
          fill={theme.glow}
          filter={`url(#glow_${uid})`}
          className={animate ? 'animate-pulse' : ''}
        />

        {/* Aura Particles & Energy Wisps */}
        {theme.auraType === 'flame' && (
          <g opacity="0.75" className={animate ? 'animate-pulse' : ''}>
            <path d="M42 22 Q48 10 52 24 Q56 8 60 22" fill="none" stroke={theme.accent} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="28" cy="40" r="2.5" fill={theme.accent} opacity="0.8" />
            <circle cx="72" cy="38" r="2" fill={theme.accent} opacity="0.8" />
            <circle cx="68" cy="74" r="2" fill={theme.primary} opacity="0.7" />
          </g>
        )}

        {theme.auraType === 'lightning' && (
          <g stroke="#93c5fd" strokeWidth="1.5" fill="none" strokeLinecap="round">
            <path d="M22 35 L26 42 L23 48 L28 54" opacity="0.85" />
            <path d="M78 35 L74 42 L77 48 L73 54" opacity="0.85" />
            <path d="M48 14 L53 19 L49 23" opacity="0.9" />
          </g>
        )}

        {theme.auraType === 'frost' && (
          <g fill="#e0f2fe" opacity="0.8">
            <circle cx="22" cy="45" r="1.5" />
            <circle cx="78" cy="48" r="1.5" />
            <circle cx="50" cy="18" r="2" />
            <path d="M48 18 L52 18 M50 16 L50 20" stroke="#e0f2fe" strokeWidth="1" />
          </g>
        )}

        {theme.auraType === 'darkness' && (
          <g fill="none" stroke={theme.accent} strokeWidth="2" opacity="0.6">
            <path d="M26 62 Q18 48 24 38" />
            <path d="M74 62 Q82 48 76 38" />
          </g>
        )}

        {/* Stem Shadow on Top of Fruit */}
        <ellipse cx="50" cy="30" rx="6" ry="3" fill="#000000" opacity="0.45" />

        {/* Core Fruit Base Geometry */}
        {theme.shape === 'heart' ? (
          // Ope Ope no Mi Heart Shape
          <path
            d="M50 88 C20 70 12 48 22 34 C30 22 45 26 50 36 C55 26 70 22 78 34 C88 48 80 70 50 88 Z"
            fill={`url(#fruitGrad_${uid})`}
            stroke={theme.secondary}
            strokeWidth="1.5"
          />
        ) : theme.shape === 'spiked' ? (
          // Spiked Zoan / Kaido Dragonfruit Shape
          <g>
            <path
              d="M50 22 L58 32 L68 28 L72 38 L84 42 L80 52 L88 62 L78 68 L80 80 L68 80 L64 90 L50 86 L36 90 L32 80 L20 80 L22 68 L12 62 L20 52 L16 42 L28 38 L32 28 L42 32 Z"
              fill={`url(#fruitGrad_${uid})`}
              stroke={theme.secondary}
              strokeWidth="1.5"
            />
          </g>
        ) : theme.shape === 'teardrop' ? (
          // Yami Yami / Pear Shape
          <path
            d="M50 24 C62 24 72 36 76 52 C80 68 74 86 50 88 C26 86 20 68 24 52 C28 36 38 24 50 24 Z"
            fill={`url(#fruitGrad_${uid})`}
            stroke={theme.secondary}
            strokeWidth="1.5"
          />
        ) : theme.shape === 'crystalline' ? (
          // Hie Hie Faceted Crystal Shape
          <polygon
            points="50,22 74,34 84,60 68,86 32,86 16,60 26,34"
            fill={`url(#fruitGrad_${uid})`}
            stroke={theme.secondary}
            strokeWidth="1.5"
          />
        ) : theme.shape === 'star' ? (
          // Pika Pika Polyhedral Star
          <polygon
            points="50,20 60,36 78,38 64,52 68,70 50,60 32,70 36,52 22,38 40,36"
            fill={`url(#fruitGrad_${uid})`}
            stroke={theme.secondary}
            strokeWidth="1.5"
          />
        ) : (
          // Universal Round Melon (Gomu Gomu, Mera Mera, Bara Bara)
          <circle
            cx="50"
            cy="56"
            r="32"
            fill={`url(#fruitGrad_${uid})`}
            stroke={theme.secondary}
            strokeWidth="1.5"
          />
        )}

        {/* Iconic Devil Fruit Arabesque Swirls (S-spirals characteristic of all true Devil Fruits) */}
        <g stroke={theme.accent} strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.85">
          {/* Top Left Swirl */}
          <path d="M34 44 C31 40, 36 36, 40 38 C44 40, 42 46, 37 46 C34 46, 33 43, 35 41" />
          {/* Top Right Swirl */}
          <path d="M66 44 C69 40, 64 36, 60 38 C56 40, 58 46, 63 46 C66 46, 67 43, 65 41" />
          {/* Center Swirl */}
          <path d="M50 56 C46 51, 54 47, 57 52 C59 56, 52 61, 48 59 C44 57, 47 52, 50 54" />
          {/* Bottom Left Swirl */}
          <path d="M34 68 C31 64, 36 60, 40 62 C44 64, 42 70, 37 70 C34 70, 33 67, 35 65" />
          {/* Bottom Right Swirl */}
          <path d="M66 68 C69 64, 64 60, 60 62 C56 64, 58 70, 63 70 C66 70, 67 67, 65 65" />
        </g>

        {/* Ambient Specular Highlight */}
        <ellipse cx="40" cy="42" rx="10" ry="6" fill="#ffffff" opacity="0.32" transform="rotate(-25 40 42)" />

        {/* Devil Fruit Coiled T-Stem */}
        <g>
          {/* Stem base mount */}
          <ellipse cx="50" cy="27" rx="4" ry="2" fill={theme.secondary} />
          {/* Main vertical twisted stalk */}
          <path
            d="M50 27 Q48 16 46 12 Q44 6 54 8 Q62 10 56 16 Q52 20 50 27"
            fill={`url(#stemGrad_${uid})`}
            stroke="#0f172a"
            strokeWidth="1.2"
          />
          {/* Coiled T-tip spiral */}
          <path
            d="M54 8 C57 6, 61 7, 62 10 C63 13, 58 15, 55 13"
            fill="none"
            stroke={theme.stem}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Small side leaf / curl */}
          <path
            d="M45 15 Q38 12 40 18 Q44 19 46 17"
            fill={theme.stem}
            opacity="0.9"
          />
        </g>
      </svg>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Compass, Skull } from 'lucide-react';

export type ActiveTab = 'crew' | 'canonsync' | 'chatbox' | 'game' | 'marinemap' | 'bustercall' | 'sagas' | 'bounties' | 'devilfruits' | 'haki' | 'videoanimator' | 'loremaster' | 'quiz' | 'crewbuilder';

interface NavbarProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, onTabChange }) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioCtx, setAudioCtx] = useState<AudioContext | null>(null);

  // Procedural rhythm of Drums of Liberation sound simulation using Web Audio API
  useEffect(() => {
    let timer: any;
    if (isPlayingAudio) {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      setAudioCtx(ctx);

      // Play heartbeat syncopation "doom-dutta-da"
      const playDrumRhythm = () => {
        if (ctx.state === 'suspended') ctx.resume();
        const now = ctx.currentTime;
        
        // Beat 1: Doom
        const osc1 = ctx.createOscillator();
        const gain1 = ctx.createGain();
        osc1.frequency.setValueAtTime(110, now);
        osc1.frequency.exponentialRampToValueAtTime(45, now + 0.25);
        gain1.gain.setValueAtTime(0.4, now);
        gain1.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
        osc1.connect(gain1);
        gain1.connect(ctx.destination);
        osc1.start(now);
        osc1.stop(now + 0.25);

        // Beat 2: dutta
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.frequency.setValueAtTime(140, now + 0.18);
        osc2.frequency.exponentialRampToValueAtTime(60, now + 0.35);
        gain2.gain.setValueAtTime(0.3, now + 0.18);
        gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.start(now + 0.18);
        osc2.stop(now + 0.35);

        // Beat 3: da!
        const osc3 = ctx.createOscillator();
        const gain3 = ctx.createGain();
        osc3.frequency.setValueAtTime(95, now + 0.38);
        osc3.frequency.exponentialRampToValueAtTime(38, now + 0.65);
        gain3.gain.setValueAtTime(0.45, now + 0.38);
        gain3.gain.exponentialRampToValueAtTime(0.01, now + 0.65);
        osc3.connect(gain3);
        gain3.connect(ctx.destination);
        osc3.start(now + 0.38);
        osc3.stop(now + 0.65);
      };

      playDrumRhythm();
      timer = setInterval(playDrumRhythm, 1100);
    } else {
      if (audioCtx) {
        audioCtx.close().catch(() => {});
        setAudioCtx(null);
      }
    }

    return () => {
      if (timer) clearInterval(timer);
      if (audioCtx) audioCtx.close().catch(() => {});
    };
  }, [isPlayingAudio]);

  const navItems: { id: ActiveTab; label: string; icon: string }[] = [
    { id: 'crew', label: 'Pirate Fleets & Crews', icon: '🏴‍☠️' },
    { id: 'canonsync', label: 'News Coo Canon Sync', icon: '📰' },
    { id: 'chatbox', label: 'Public & Private Chat', icon: '💬' },
    { id: 'game', label: 'Grand Line Royale (Fortnite BR)', icon: '🪂' },
    { id: 'marinemap', label: 'Marine Tactical Map', icon: '⚓' },
    { id: 'bustercall', label: 'Buster Call Simulator', icon: '🚨' },
    { id: 'sagas', label: 'Sagas & Arcs', icon: '🗺️' },
    { id: 'bounties', label: 'Wanted Posters', icon: '📜' },
    { id: 'videoanimator', label: 'Animate to Video', icon: '🎬' },
    { id: 'devilfruits', label: 'Devil Fruit Codex', icon: '🍇' },
    { id: 'haki', label: 'Haki Mastery', icon: '⚡' },
    { id: 'loremaster', label: 'Den Den Mushi AI', icon: '🐌' },
    { id: 'quiz', label: 'Grand Line Exam', icon: '🏆' },
    { id: 'crewbuilder', label: 'Make Crew & Ship', icon: '⛵' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-stone-950/90 backdrop-blur-md border-b border-amber-900/40">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo & Brand */}
          <div
            onClick={() => onTabChange('crew')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-600 via-amber-600 to-amber-900 flex items-center justify-center text-amber-200 shadow-lg shadow-red-950/60 ring-2 ring-amber-500/50 group-hover:scale-105 transition-transform">
              <Skull className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif font-black tracking-wider text-lg text-amber-400 uppercase">
                  ONE PIECE
                </span>
                <span className="text-[10px] tracking-widest text-stone-400 font-mono hidden sm:inline">
                  ワンピース
                </span>
              </div>
              <p className="text-[10px] text-stone-400 tracking-wide">
                Grand Line Archives & Compendium
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onTabChange(item.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-amber-500/15 text-amber-300 border border-amber-500/40 shadow-sm'
                      : 'text-stone-300 hover:text-amber-200 hover:bg-stone-900/80 border border-transparent'
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Audio Rhythm & Mobile Indicator */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlayingAudio(!isPlayingAudio)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold transition ${
                isPlayingAudio
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-md shadow-amber-950/50 animate-pulse'
                  : 'bg-stone-900 text-stone-400 border-stone-800 hover:text-stone-200'
              }`}
              title="Toggle Drums of Liberation Soundscape"
            >
              {isPlayingAudio ? (
                <>
                  <Volume2 className="w-4 h-4 text-amber-400" />
                  <span className="hidden sm:inline text-[11px]">Drums of Liberation: ON</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-4 h-4" />
                  <span className="hidden sm:inline text-[11px]">Drums Rhythm</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Horizontal Scrollable Tab Bar */}
        <div className="xl:hidden flex items-center gap-1 overflow-x-auto py-2.5 border-t border-stone-900 scrollbar-none">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition flex items-center gap-1.5 flex-shrink-0 ${
                  isActive
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    : 'text-stone-400 hover:text-stone-200 bg-stone-900/60 border border-stone-800'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};

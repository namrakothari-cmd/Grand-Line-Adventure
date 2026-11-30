/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Navbar, ActiveTab } from './components/onepiece/Navbar';
import { HeroSection } from './components/onepiece/HeroSection';
import { CrewSection } from './components/onepiece/CrewSection';
import { SagaExplorer } from './components/onepiece/SagaExplorer';
import { WantedPosterSection } from './components/onepiece/WantedPosterSection';
import { DevilFruitSection } from './components/onepiece/DevilFruitSection';
import { HakiSection } from './components/onepiece/HakiSection';
import { VideoAnimatorSection } from './components/onepiece/VideoAnimatorSection';
import { MarineMapSection } from './components/onepiece/MarineMapSection';
import { BusterCallSimulation } from './components/onepiece/BusterCallSimulation';
import { PirateColosseumGame } from './components/onepiece/PirateColosseumGame';
import { DenDenMushiChat } from './components/onepiece/DenDenMushiChat';
import { TriviaSection } from './components/onepiece/TriviaSection';
import { CrewShipBuilderSection } from './components/onepiece/CrewShipBuilderSection';
import { CanonSyncSection } from './components/onepiece/CanonSyncSection';
import { WorldChatbox, FloatingChatboxWidget } from './components/onepiece/WorldChatbox';
import { WorldChatProvider, useWorldChat } from './context/WorldChatContext';
import { Skull } from 'lucide-react';

const AppShell: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('crew');
  const [animationTarget, setAnimationTarget] = useState<{
    image: string;
    characterName: string;
    prompt?: string;
  } | null>(null);

  const { setIsFullPageActive } = useWorldChat();

  useEffect(() => {
    setIsFullPageActive(activeTab === 'chatbox');
  }, [activeTab, setIsFullPageActive]);

  const handleAnimateImage = (image: string, characterName: string, prompt?: string) => {
    setAnimationTarget({ image, characterName, prompt });
    setActiveTab('videoanimator');
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 font-sans selection:bg-amber-500 selection:text-stone-950 flex flex-col">
      {/* Top Navbar */}
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Cinematic Hero Section */}
      <HeroSection onNavigate={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 lg:px-8 py-8 space-y-12">
        {activeTab === 'crew' && (
          <CrewSection
            onAnimateCharacter={(char) =>
              handleAnimateImage(
                char.photoUrl,
                char.name,
                `Cinematic anime battle scene: ${char.name} (${char.epithet}) awakening full combat power, dynamic aura, intense camera movement, 60fps`
              )
            }
          />
        )}
        {activeTab === 'canonsync' && (
          <CanonSyncSection onNavigateToCharacter={() => setActiveTab('crew')} />
        )}
        {activeTab === 'chatbox' && (
          <section className="space-y-4">
            <div className="border-b border-stone-800 pb-4">
              <h2 className="text-2xl font-serif font-black tracking-tight text-stone-100">
                Grand Line Chatbox
              </h2>
              <p className="text-xs text-stone-400 mt-1">
                Chat openly in public channels, create invite-only private rooms, or start direct 1-on-1 private messages.
              </p>
            </div>
            <WorldChatbox mode="full" />
          </section>
        )}
        {activeTab === 'game' && <PirateColosseumGame />}
        {activeTab === 'marinemap' && (
          <MarineMapSection
            onSelectCharacter={() => {
              setActiveTab('crew');
            }}
          />
        )}
        {activeTab === 'bustercall' && (
          <BusterCallSimulation
            onNavigateToMap={() => setActiveTab('marinemap')}
          />
        )}
        {activeTab === 'sagas' && <SagaExplorer />}
        {activeTab === 'bounties' && (
          <WantedPosterSection onAnimateImage={handleAnimateImage} />
        )}
        {activeTab === 'videoanimator' && (
          <VideoAnimatorSection
            initialImage={animationTarget?.image}
            initialCharacterName={animationTarget?.characterName}
            initialPrompt={animationTarget?.prompt}
            onClearInitial={() => setAnimationTarget(null)}
          />
        )}
        {activeTab === 'devilfruits' && <DevilFruitSection />}
        {activeTab === 'haki' && <HakiSection />}
        {activeTab === 'loremaster' && <DenDenMushiChat />}
        {activeTab === 'quiz' && <TriviaSection />}
        {activeTab === 'crewbuilder' && <CrewShipBuilderSection />}
      </main>

      {/* Always-accessible Floating Public & Private Chatbox */}
      <FloatingChatboxWidget
        activeTab={activeTab}
        onOpenFullTab={() => setActiveTab('chatbox')}
      />

      {/* Footer */}
      <footer className="border-t border-stone-900 bg-stone-950 py-8 px-4 lg:px-8 text-xs text-stone-400">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-red-600/30 flex items-center justify-center text-red-400">
              <Skull className="w-3.5 h-3.5" />
            </div>
            <span className="font-serif font-bold text-stone-200">
              ONE PIECE: Grand Line Archives
            </span>
            <span className="text-stone-600">•</span>
            <span>A tribute to Eiichiro Oda’s epic anime masterpiece</span>
          </div>

          <div className="flex items-center gap-4 text-stone-400">
            <span>Toei Animation</span>
            <span aria-hidden="true">·</span>
            <span>Weekly Shōnen Jump</span>
            <span aria-hidden="true">·</span>
            <span className="text-amber-400 font-mono">Drums of Liberation 2026</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <WorldChatProvider>
      <AppShell />
    </WorldChatProvider>
  );
}

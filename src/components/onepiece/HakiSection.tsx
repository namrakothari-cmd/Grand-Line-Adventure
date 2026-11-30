import React, { useState } from 'react';
import { Eye, Shield, Zap, Sparkles, Flame, Check } from 'lucide-react';

export const HakiSection: React.FC = () => {
  const [selectedHaki, setSelectedHaki] = useState<'observation' | 'armament' | 'conquerors'>('conquerors');

  const hakiTypes = [
    {
      id: 'observation' as const,
      name: "Kenbunshoku Haki",
      englishTitle: "Color of Observation",
      badge: "Sixth Sense & Perception",
      color: "border-sky-500/40 text-sky-400 bg-sky-500/10",
      description: "Awakens the user's presence, allowing them to sense the intent, location, and emotional aura of living creatures even when hidden from sight.",
      basicTier: "Predict enemy attack trajectories, sense combatants miles away, determine power levels.",
      advancedName: "Advanced Future Sight (Mirai Shi)",
      advancedDesc: "By remaining in a state of absolute psychological calm, the user perceives several seconds into the genuine future as if witnessing it unfold in real time.",
      notableMasters: ["Charlotte Katakuri", "Monkey D. Luffy", "Shanks (Observation Killer)", "Silvers Rayleigh", "Fujitora"],
      visualEffect: "Golden pulse and focused red eye trails during instantaneous evasion.",
    },
    {
      id: 'armament' as const,
      name: "Busoshoku Haki",
      englishTitle: "Color of Armament",
      badge: "Invisible & Hardened Armor",
      color: "border-purple-500/40 text-purple-400 bg-purple-500/10",
      description: "Transforms spiritual willpower into an invisible or glossy obsidian armor that reinforces offensive strikes and bypasses Logia elemental intangibility.",
      basicTier: "Koka (Black Hardening) of limbs and weapons, solidifying physical contact against fluid Logias.",
      advancedName: "Advanced Emission & Internal Destruction (Ryou)",
      advancedDesc: "Flows excess Haki outward beyond the body without physical contact, penetrating through impenetrable dragon scales and detonating targets from within.",
      notableMasters: ["Monkey D. Garp (Galaxy Impact)", "Kozuki Oden", "Hyogoro of the Flower", "Roronoa Zoro", "Admiral Sentomaru"],
      visualEffect: "Jet-black metallic sheen (Koka) with glowing cherry-blossom aura waves.",
    },
    {
      id: 'conquerors' as const,
      name: "Haoshoku Haki",
      englishTitle: "Color of the Supreme King",
      badge: "One in a Million Gift",
      color: "border-red-500/40 text-red-400 bg-red-500/10",
      description: "The rarest form of Haki, bestowed upon only one in several million individuals possessing the qualities of a king. It cannot be acquired through training—only strengthened.",
      basicTier: "Overpowers the minds of weak-willed individuals, knocking out tens of thousands of combatants instantaneously with a single glance.",
      advancedName: "Advanced Conqueror's Infusion (CoC Coating)",
      advancedDesc: "The pinnacle of martial mastery. Infuses the supreme will of a conqueror directly into strikes and weapons, releasing thick streams of black lightning that cleave reality without touching the target.",
      notableMasters: ["Gol D. Roger", "Edward Newgate (Whitebeard)", "Red-Haired Shanks", "Monkey D. Luffy", "Kaido", "Roronoa Zoro"],
      visualEffect: "Violent jagged black lightning tendrils crackling across the atmosphere and parting the heavens.",
    },
  ];

  const current = hakiTypes.find((h) => h.id === selectedHaki)!;

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xl">⚡</span>
            <h2 className="text-2xl font-serif font-black tracking-tight text-stone-100">
              Haki (Willpower) & Power Systems
            </h2>
          </div>
          <p className="text-xs text-stone-400 mt-1">
            "Haki is a power that lies dormant in all the creatures of the world... it is the act of never doubting." — Silvers Rayleigh
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-stone-400 font-mono">
          <span>Three Great Colors of Willpower</span>
        </div>
      </div>

      {/* Three Colors Selection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {hakiTypes.map((haki) => {
          const isSelected = selectedHaki === haki.id;
          return (
            <button
              key={haki.id}
              type="button"
              onClick={() => setSelectedHaki(haki.id)}
              className={`p-5 rounded-2xl border text-left transition-all duration-300 flex flex-col justify-between ${
                isSelected
                  ? 'bg-stone-900 border-amber-500/50 ring-2 ring-amber-500/30 shadow-xl'
                  : 'bg-stone-900/60 border-stone-800 hover:border-stone-700'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full border ${haki.color}`}>
                    {haki.badge}
                  </span>
                  {isSelected && <Check className="w-4 h-4 text-amber-400 stroke-[3]" />}
                </div>

                <h3 className="font-serif font-bold text-lg text-stone-100">
                  {haki.name}
                </h3>
                <span className="text-xs text-amber-400 font-medium block mb-2">
                  {haki.englishTitle}
                </span>

                <p className="text-xs text-stone-400 leading-relaxed line-clamp-3">
                  {haki.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-stone-800/80 flex items-center justify-between text-xs text-stone-400">
                <span>Advanced Form</span>
                <span className="font-mono text-stone-200 text-[11px] font-semibold">
                  {haki.advancedName.split(' ')[0]} {haki.advancedName.split(' ')[1]}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* In-Depth Mastery Card */}
      <div className="p-6 lg:p-8 rounded-3xl bg-stone-900 border border-stone-800 shadow-2xl space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-stone-800 pb-4">
          <div>
            <span className="text-[10px] uppercase tracking-widest font-mono text-amber-400 font-bold block mb-1">
              Mastery Analysis
            </span>
            <h3 className="text-2xl font-serif font-black text-stone-100">
              {current.name} ({current.englishTitle})
            </h3>
          </div>
          <span className={`text-xs font-bold px-3 py-1 rounded-full border ${current.color}`}>
            {current.badge}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs">
          {/* Left Column: Basic vs Advanced */}
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800 space-y-1.5">
              <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider block">
                Standard Manifestation
              </span>
              <p className="text-stone-300 leading-relaxed text-sm">
                {current.basicTier}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-1.5">
              <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 fill-current" />
                <span>Supreme Ascension: {current.advancedName}</span>
              </span>
              <p className="text-stone-200 leading-relaxed text-sm font-serif">
                {current.advancedDesc}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-stone-950 border border-stone-800/80 space-y-1">
              <span className="text-[10px] uppercase font-bold text-stone-500 tracking-wider block">
                Visual & Sensory Aura
              </span>
              <p className="text-stone-300 italic font-mono text-[11px]">
                {current.visualEffect}
              </p>
            </div>
          </div>

          {/* Right Column: Renowned Practitioners */}
          <div className="space-y-4">
            <div className="space-y-2">
              <span className="text-xs uppercase font-bold text-stone-300 tracking-wider block">
                Pinnacle Masters of this Haki
              </span>
              <div className="space-y-2">
                {current.notableMasters.map((master, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-stone-950 border border-stone-800 flex items-center justify-between text-xs"
                  >
                    <span className="font-bold text-stone-200 font-serif text-sm">
                      {master}
                    </span>
                    <span className="text-[10px] font-mono text-amber-400">
                      Tier 1 Master
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Special Rayleigh Lore quote */}
            <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800/80 text-stone-400 italic font-serif">
              "In the battles of the New World, only Haki can transcend all limitations. Kaido himself proved that Devil Fruits alone cannot conquer the seas—only Haki ascends above all!"
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

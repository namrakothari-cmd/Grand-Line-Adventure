import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, MessageSquare, Compass, RefreshCw, Volume2 } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'dendenmushi';
  text: string;
  timestamp: number;
}

export const DenDenMushiChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      sender: 'dendenmushi',
      text: "Purupurupuru... Gacha! 🐌 Hello, traveler of the Grand Line! I am the Grand Line Lore Master. Ask me anything about the Void Century, Joy Boy, Sun God Nika, Ancient Weapons, Emperor bounties, or any arc across the 1,120+ episodes!",
      timestamp: Date.now(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    "Who is Joy Boy and how does Sun God Nika connect to him?",
    "What are the Three Ancient Weapons (Pluton, Poseidon, Uranus)?",
    "What is the true significance of the 'Will of D.'?",
    "How was Blackbeard able to wield two Devil Fruits?",
    "What happened during the God Valley Incident 38 years ago?",
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (customMessage?: string) => {
    const textToSend = (customMessage || inputText).trim();
    if (!textToSend || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/onepiece/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: textToSend }),
      });

      const data = await response.json();
      const reply = data.reply || getClientLoreFallback(textToSend);

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'dendenmushi',
        text: reply,
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error('Den Den Mushi error:', err);
      const fallbackReply = getClientLoreFallback(textToSend);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: 'dendenmushi',
          text: fallbackReply,
          timestamp: Date.now(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  function getClientLoreFallback(query: string): string {
    const q = query.toLowerCase();

    // Straw Hat Crew
    if (q.includes('luffy') || q.includes('straw hat')) {
      return "Purupurupuru... Gacha! 🐌 Monkey D. Luffy is the captain of the Straw Hat Pirates and Emperor of the Sea! He ate the Mythical Zoan 'Hito Hito no Mi, Model: Nika'. Upon reaching Gear 5 in Wano, his heartbeat erupted into the 'Drums of Liberation', unleashing the cartoonish free-form fighting style of Sun God Nika! Current Bounty: ฿3,000,000,000.";
    }
    if (q.includes('zoro') || q.includes('enma') || q.includes('santoryu')) {
      return "Purupurupuru... Gacha! 🐌 Roronoa Zoro is the Straw Hats' First Mate and master of the Three-Sword Style (Santoryu). Wielding Meito blades Wado Ichimonji, Sandai Kitetsu, and Enma, he scarred Emperor Kaido and mastered Conqueror's Haki coating as the 'King of Hell'! Bounty: ฿1,111,000,000.";
    }
    if (q.includes('nami') || q.includes('clima-tact')) {
      return "Purupurupuru... Gacha! 🐌 Nami ('Cat Burglar') is the Straw Hats' master navigator whose dream is to map the world. Armed with the Sorcery Clima-Tact and Zeus, the living thundercloud Homie from Big Mom, she controls weather on the battlefield. Bounty: ฿366,000,000.";
    }
    if (q.includes('usopp') || q.includes('sogeking')) {
      return "Purupurupuru... Gacha! 🐌 'God Usopp' is the legendary sniper of the Straw Hats from Syrup Village, son of Red Hair pirate Yasopp. He awakened long-range Observation Haki in Dressrosa and is revered by the Giants of Elbaf! Bounty: ฿500,000,000.";
    }
    if (q.includes('sanji') || q.includes('ifrit jambe') || q.includes('vinsmoke')) {
      return "Purupurupuru... Gacha! 🐌 Sanji ('Black Leg') is the Straw Hats' master chef and prince of the Germa Kingdom. In Wano, he unlocked his genetic exoskeleton and ignited 'Ifrit Jambe'—blazing blue plasma flames combined with Armament Haki! Bounty: ฿1,032,000,000.";
    }
    if (q.includes('chopper') || q.includes('rumble ball')) {
      return "Purupurupuru... Gacha! 🐌 Tony Tony Chopper is the doctor of the Straw Hats who consumed the Human-Human Fruit (Hito Hito no Mi). He can transform into Monster Point using his custom Rumble Balls and aims to cure every disease! Bounty: ฿1,000.";
    }
    if (q.includes('robin') || q.includes('poneglyph')) {
      return "Purupurupuru... Gacha! 🐌 Nico Robin ('Devil Child') is the archaeologist of Ohara and the only known person who can decipher the ancient Poneglyphs to reveal Laugh Tale and the Void Century! User of the Hana Hana no Mi. Bounty: ฿930,000,000.";
    }
    if (q.includes('franky') || q.includes('sunny')) {
      return "Purupurupuru... Gacha! 🐌 'Iron Man' Franky is the cyborg shipwright who built the Thousand Sunny from mythical Treasure Tree Adam. Powered by cola, his signature weapon is the devastating Radical Beam laser! Bounty: ฿394,000,000.";
    }
    if (q.includes('brook') || q.includes('laboon')) {
      return "Purupurupuru... Gacha! 🐌 'Soul King' Brook is the Straw Hats' musician and swordsman who ate the Revive-Revive Fruit. He survived 50 years in the fog to fulfill his promise to reunite with the island whale Laboon! Bounty: ฿383,000,000.";
    }
    if (q.includes('jinbe') || q.includes('fish-man')) {
      return "Purupurupuru... Gacha! 🐌 Jinbe ('Knight of the Sea') is the helmsman of the Straw Hats and master of Fish-Man Karate. Former Warlord of the Sea and Sun Pirates captain, he commands water molecules in combat. Bounty: ฿1,100,000,000.";
    }

    // Emperors & Legends
    if (q.includes('shanks') || q.includes('figarland')) {
      return "Purupurupuru... Gacha! 🐌 Red-Haired Shanks is an Emperor of the Sea, former apprentice of Gol D. Roger, and member of the noble Figarland celestial bloodline discovered in a chest at God Valley. Master of supreme Conqueror's Haki ('Observation Killer') and user of Divine Departure (Kamusari)! Bounty: ฿4,048,900,000.";
    }
    if (q.includes('blackbeard') || q.includes('teach')) {
      return "Purupurupuru... Gacha! 🐌 Marshall D. Teach is the only known pirate wielding two Devil Fruits: the Logia Yami Yami no Mi (Darkness) and the Paramecia Gura Gura no Mi (Tremor). Marco noted his body structure is 'atypical' and he never sleeps! Bounty: ฿3,996,000,000.";
    }
    if (q.includes('whitebeard') || q.includes('newgate')) {
      return "Purupurupuru... Gacha! 🐌 Edward Newgate ('Whitebeard') was hailed as the 'Strongest Man in the World'. He commanded the Whitebeard Pirates and died standing upright at Marineford, roaring: 'THE ONE PIECE IS REAL!' Bounty: ฿5,046,000,000.";
    }
    if (q.includes('kaido')) {
      return "Purupurupuru... Gacha! 🐌 Kaido of the Beasts was Governor-General of the Beasts Pirates and 'Strongest Creature Alive'. User of the Mythical Zoan Azure Dragon fruit and master of Conqueror's Haki coating, defeated atop Onigashima by Luffy's Bajrang Gun! Bounty: ฿4,611,100,000.";
    }
    if (q.includes('big mom') || q.includes('linlin')) {
      return "Purupurupuru... Gacha! 🐌 Charlotte Linlin ('Big Mom') was an Emperor of the Sea who ruled Totto Land using the Soul-Soul Fruit. Known for her impenetrable iron skin, she was brought down by Trafalgar Law and Eustass Kid! Bounty: ฿4,388,000,000.";
    }
    if (q.includes('roger')) {
      return "Purupurupuru... Gacha! 🐌 Gol D. Roger conquered the Grand Line without a Devil Fruit, discovering Joy Boy's treasure on Laugh Tale. His final words at Loguetown ignited the Great Pirate Era! Bounty: ฿5,564,800,000.";
    }
    if (q.includes('buggy') || q.includes('cross guild') || q.includes('mihawk') || q.includes('crocodile')) {
      return "Purupurupuru... Gacha! 🐌 The Cross Guild is an unprecedented syndicate that placed Marine bounties on Admirals! Due to a hilarious misunderstanding, Buggy the Star Clown was proclaimed leader and Emperor (฿3,189,000,000), while Dracule Mihawk and Sir Crocodile command the true power!";
    }
    if (q.includes('akainu') || q.includes('sakazuki') || q.includes('marine')) {
      return "Purupurupuru... Gacha! 🐌 Fleet Admiral Sakazuki (Akainu) enforces 'Absolute Justice' with the destructive Mag-Mag Fruit. He defeated Kuzan in a 10-day duel on Punk Hazard and moved Marine HQ into the New World!";
    }
    if (q.includes('garp')) {
      return "Purupurupuru... Gacha! 🐌 Vice Admiral Monkey D. Garp ('Hero of the Marines') is Luffy's grandfather. Without a Devil Fruit, his Conqueror's Haki and fists rivaled Roger. At Hachinosu, his 'Galaxy Impact' split the island!";
    }
    if (q.includes('dragon') || q.includes('sabo') || q.includes('revolutionary')) {
      return "Purupurupuru... Gacha! 🐌 Monkey D. Dragon ('World's Worst Criminal') leads the Revolutionary Army alongside Sabo ('Flame Emperor'). They are waging direct war to overthrow the Celestial Dragons and free the world!";
    }
    if (q.includes('imu') || q.includes('gorosei') || q.includes('five elders') || q.includes('saturn')) {
      return "Purupurupuru... Gacha! 🐌 Imu sits upon the Empty Throne commanding the Five Elders. In the Egghead Arc, the Five Elders revealed demonic Yokai forms with instant regeneration and used the Mother Flame to annihilate Lulusia Kingdom!";
    }
    if (q.includes('egghead') || q.includes('vegapunk')) {
      return "Purupurupuru... Gacha! 🐌 Future Island Egghead is the laboratory of Dr. Vegapunk. Facing a Buster Call led by Admiral Kizaru and Saint Saturn, Vegapunk broadcasted to the entire world that the planet is sinking into the sea!";
    }
    if (q.includes('joy boy') || q.includes('nika')) {
      return "Purupurupuru... Gacha! 🐌 Joy Boy was a legendary figure from the Void Century 800 years ago who fought for world liberation! In Wano, Zunesha heard the 'Drums of Liberation' and proclaimed Joy Boy had returned as Luffy awakened the Mythical Zoan Hito Hito no Mi, Model: Nika!";
    }
    if (q.includes('one piece') || q.includes('laugh tale')) {
      return "Purupurupuru... Gacha! 🐌 The One Piece is the legendary treasure left by Joy Boy on Laugh Tale! When Gol D. Roger found it, he laughed out loud because they arrived 20 years too early. To reach Laugh Tale, one must decipher and intersect all four Road Poneglyphs!";
    }
    if (q.includes('haki')) {
      return "Purupurupuru... Gacha! 🐌 Haki is spiritual willpower classified into Observation (sensing intent / Future Sight), Armament (spiritual armor / internal destruction Ryou), and Conqueror's (subjugation / black lightning coating)!";
    }

    return `Purupurupuru... Gacha! 🐌 Regarding "${query}": In Eiichiro Oda's masterwork, every detail from the East Blue to the Final Saga connects back to inherited will, personal dreams, and the search for true freedom! Feel free to ask about specific characters like Luffy, Zoro, Shanks, Whitebeard, Kaido, Akainu, or deep lore like Joy Boy and Laugh Tale!`;
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xl">🐌</span>
            <h2 className="text-2xl font-serif font-black tracking-tight text-stone-100">
              Den Den Mushi Lore Master
            </h2>
          </div>
          <p className="text-xs text-stone-400 mt-1">
            Transponder Snail direct satellite link to the omniscient Grand Line archives
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-stone-400 font-mono">
          <span className="flex items-center gap-1.5 text-amber-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Transponder Line: Active</span>
          </span>
        </div>
      </div>

      {/* Main Chat Console */}
      <div className="bg-stone-900/90 border border-stone-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[600px]">
        {/* Console Top Bar */}
        <div className="px-6 py-3.5 border-b border-stone-800 bg-stone-950/70 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-sm">
              🐌
            </div>
            <div>
              <span className="text-xs font-bold text-stone-200 block">
                Golden Transponder Snail
              </span>
              <span className="text-[10px] text-stone-500 font-mono">
                Encrypted Marine Channel • Zero Censorship
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMessages([messages[0]])}
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-200 hover:bg-stone-800 transition text-xs flex items-center gap-1"
            title="Reset conversation"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset Snail</span>
          </button>
        </div>

        {/* Message Feed */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${
                msg.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.sender === 'dendenmushi' && (
                <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-500/40 flex-shrink-0 flex items-center justify-center text-sm shadow">
                  🐌
                </div>
              )}

              <div
                className={`max-w-xl rounded-2xl p-4 text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-amber-500 text-stone-950 font-medium rounded-tr-sm shadow-md'
                    : 'bg-stone-950 border border-stone-800 text-stone-200 rounded-tl-sm shadow-md'
                }`}
              >
                <p className="whitespace-pre-wrap">{msg.text}</p>
              </div>

              {msg.sender === 'user' && (
                <div className="w-8 h-8 rounded-full bg-stone-800 border border-stone-700 flex-shrink-0 flex items-center justify-center text-xs font-bold text-amber-300">
                  🏴‍☠️
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-500/40 flex-shrink-0 flex items-center justify-center text-sm animate-bounce">
                🐌
              </div>
              <div className="p-3.5 rounded-2xl bg-stone-950 border border-stone-800 text-xs text-amber-300 font-mono flex items-center gap-2">
                <span>Purupurupuru... deciphering Grand Line Poneglyph...</span>
                <div className="w-3 h-3 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-6 py-2.5 border-t border-stone-800/80 bg-stone-950/40 overflow-x-auto flex items-center gap-1.5 scrollbar-none">
          <span className="text-[10px] uppercase font-bold text-stone-500 flex-shrink-0 mr-1">
            Inquire:
          </span>
          {quickPrompts.map((prompt, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleSendMessage(prompt)}
              className="px-2.5 py-1 rounded-lg bg-stone-900 hover:bg-stone-800 border border-stone-800 text-[11px] text-stone-300 hover:text-amber-300 transition whitespace-nowrap flex-shrink-0"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-stone-800 bg-stone-950/80">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask the Den Den Mushi about any mystery, fight, character, or theory..."
              className="flex-1 bg-stone-900 border border-stone-800 rounded-xl px-4 py-2.5 text-xs text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-500"
            />
            <button
              type="submit"
              disabled={isLoading || !inputText.trim()}
              className="px-5 py-2.5 rounded-xl font-bold bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 disabled:opacity-50 transition shadow flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Transmit</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

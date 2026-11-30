import { PirateCharacter, PirateCrew } from "./onePieceData";

export const MINOR_CREWS: PirateCrew[] = [
  {
    id: "foxy-pirates",
    name: "Foxy Pirates",
    japaneseName: "フォクシー海賊団 (Fokushī Kaizokudan)",
    organizationCategory: "pirates",
    flagIcon: "🦊",
    captain: "Foxy the Silver Fox",
    flagship: "Sexy Foxy",
    totalBounty: "฿24,000,000",
    status: "Active (Davy Back Fight Champions)",
    description: "A colossal theatrical trickster crew that expands by challenging rival pirate ships to the ancient, sacred Davy Back Fight game on Long Ring Long Land, stealing crew members and pirate flags.",
    themeColor: "#a855f7"
  },
  {
    id: "tulip-pirates",
    name: "Tulip Pirates",
    japaneseName: "チューリップ海賊団 (Chūrippu Kaizokudan)",
    organizationCategory: "pirates",
    flagIcon: "🌷",
    captain: "Captain Yurikah",
    flagship: "Tulip Galleon",
    totalBounty: "฿12,000,000",
    status: "Captured by Marine Captain Hina",
    description: "An infamous floral-themed marauding crew that attacked Mirrorball Island during Jango and Fullbody's dance festival, ultimately intercepted and locked in iron cages by Marine Captain Hina.",
    themeColor: "#ec4899"
  },
  {
    id: "skypiea-god-army",
    name: "God's Army & Priests of Skypiea",
    japaneseName: "神の軍団 (Kami no Gundan)",
    organizationCategory: "pirates",
    flagIcon: "⚡",
    captain: "God Enel (Eneru)",
    flagship: "Ark Maxim (方舟マクシム)",
    totalBounty: "Over ฿500,000,000 (Oda SBS Estimate)",
    status: "Exiled to Fairy Vane (The Moon)",
    description: "The divine theocratic military order that ruled Upper Yard, enforcing God Enel's omniscient Mantra and executing the four deadly Ordeals of Iron, String, Swamp, and Balls.",
    themeColor: "#eab308"
  },
  {
    id: "saruyama-alliance",
    name: "Saruyama Alliance & Jaya Pirates",
    japaneseName: "猿山連合軍 (Saruyama Rengōgun)",
    organizationCategory: "allies",
    flagIcon: "🐒",
    captain: "Mont Blanc Cricket",
    flagship: "Utan Sonar & Victory Hunter",
    totalBounty: "฿69,000,000",
    status: "Active (Seeking the City of Gold in Sky)",
    description: "The seafaring coalition of divers and salvagers based on Jaya, led by Mont Blanc Cricket to prove that the City of Gold and Liar Noland's legacy were never a fabrication.",
    themeColor: "#84cc16"
  }
];

export const MINOR_CHARACTERS: PirateCharacter[] = [
  // ================= FOXY PIRATES =================
  {
    id: "foxy",
    name: "Foxy the Silver Fox",
    japaneseName: "銀ギツネのフォクシー (Gingitsune no Fokushī)",
    epithet: "The Silver Fox (銀ギツネ)",
    crewId: "foxy-pirates",
    crewName: "Foxy Pirates",
    role: "Captain & Davy Back Fight Mastermind",
    organizationCategory: "pirates",
    bounty: "฿24,000,000",
    bountyNum: 24000000,
    origin: "South Blue / Long Ring Long Land",
    dream: "Undefeated winning streak in 920 consecutive Davy Back Fight rounds across the Grand Line.",
    photoUrl: "/characters/foxy.jpg",
    devilFruit: {
      name: "Slow-Slow Fruit (Noro Noro no Mi)",
      japaneseName: "ノロノロの実",
      type: "Paramecia",
      awakened: false
    },
    haki: [],
    signatureMoves: [
      "Noro Noro Beam (Slow-Slow Beam)",
      "Megaton Kyubi Rush (Gorilla Form)",
      "Mirror Ball Reflector Trap",
      "Foxy Fox Decoy Fakeout"
    ],
    iconicQuote: "Fee-feh-feh-feh! Any matter touched by my Noroma photons slows down for precisely thirty seconds!",
    color: "#a855f7",
    bio: "The flashy, cunning, yet emotionally fragile captain of the Foxy Pirates who relies on trickery, booby traps, and the Slow-Slow Fruit to win Davy Back Fight competitions. Was defeated by Afro Luffy in a boxing duel."
  },
  {
    id: "porche",
    name: "Porche",
    japaneseName: "ポルチェ (Poruche)",
    epithet: "Cutie Cheerleader of the Foxy Pirates",
    crewId: "foxy-pirates",
    crewName: "Foxy Pirates",
    role: "Idol & Donut Race Navigator",
    organizationCategory: "pirates",
    bounty: "฿4,800,000",
    bountyNum: 4800000,
    origin: "South Blue",
    dream: "Keep the Foxy Pirates adorable and win the Donut Race trophy on every island.",
    photoUrl: "/characters/porche.jpg",
    haki: [],
    signatureMoves: [
      "Cutie Baton: Flower Shuriken",
      "Hypnotic Sleep Baton Whirl",
      "Wind Shuriken Petal Storm"
    ],
    iconicQuote: "Foxy-sama is the greatest! Chopper-chan, won't you come join our crew instead?",
    color: "#f43f5e",
    bio: "The beloved idol and combat baton specialist of the Foxy Pirates who piloted the Cutie Wagon during the Donut Race. Has a soft spot for Tony Tony Chopper, whom she repeatedly attempted to adopt."
  },
  {
    id: "hamburg",
    name: "Hamburg",
    japaneseName: "ハンバーグ (Hanbāgu)",
    epithet: "Groggy Monster Leader",
    crewId: "foxy-pirates",
    crewName: "Foxy Pirates",
    role: "Combatant & Groggy Ring Forward",
    organizationCategory: "pirates",
    bounty: "฿6,500,000",
    bountyNum: 6500000,
    origin: "Grand Line",
    dream: "Crush every opposing ballman in the Groggy Ring tournament.",
    photoUrl: "/characters/hamburg.jpg",
    haki: [],
    signatureMoves: [
      "Gorilla Elbow Drop",
      "Groggy Tackle Rush",
      "Hamburg Smash"
    ],
    iconicQuote: "Puh-puh-puh-puh! None can survive the Groggy Monsters' no-rules bone crusher!",
    color: "#78716c",
    bio: "The ape-like leader of the Groggy Monsters who constantly giggles at Foxy's underhanded tricks. Specializes in hyper-aggressive full-contact sports fouls and was knocked out by Sanji and Zoro's teamwork."
  },
  {
    id: "pickles",
    name: "Pickles",
    japaneseName: "ピクルス (Pikurusu)",
    epithet: "The Tackle Machine (タックルマシーン)",
    crewId: "foxy-pirates",
    crewName: "Foxy Pirates",
    role: "Groggy Monster Heavy Tackle",
    organizationCategory: "pirates",
    bounty: "฿5,200,000",
    bountyNum: 5200000,
    origin: "Grand Line",
    dream: "Steamroll opposing teams with armored shoulder tackles.",
    photoUrl: "/characters/pickles.jpg",
    haki: [],
    signatureMoves: [
      "Cleaning Tackle",
      "Shoulder Guillotine",
      "Iron Spiked Pads Blitz"
    ],
    iconicQuote: "Once the Tackle Machine gets rolling, you cannot stop the momentum!",
    color: "#65a30d",
    bio: "A gigantic, heavily padded warrior of the Groggy Monsters whose massive spinning tackles act like an unstoppable locomotive on the playing field."
  },
  {
    id: "big-pan",
    name: "Big Pan",
    japaneseName: "ビッグパン (Biggu Pan)",
    epithet: "The Wotan Giant-Fishman Hybrid",
    crewId: "foxy-pirates",
    crewName: "Foxy Pirates",
    role: "Groggy Monster Goal Keeper / Ballman",
    organizationCategory: "pirates",
    bounty: "฿8,000,000",
    bountyNum: 8000000,
    origin: "Fishman Island / Elbaf Heritage",
    dream: "Serve as the impenetrable living fortress for the Foxy Pirates.",
    photoUrl: "/characters/big-pan.jpg",
    haki: [],
    signatureMoves: [
      "Loach Loach Slime Defense",
      "Pancake Press",
      "Dunk Smash"
    ],
    iconicQuote: "My Wotan loach slime will deflect any blade you throw at me!",
    color: "#f59e0b",
    bio: "A rare Wotan—half giant and half pond loach fishman. His skin produces slippery slime that renders blades useless, until Sanji and Zoro used air strikes and the Armée de l'Air Power Shoot to slam him into the goal ring."
  },
  {
    id: "kapoty",
    name: "Kapoty",
    japaneseName: "カポーティ (Kapōti)",
    epithet: "Swordfish Fishman Karate Master",
    crewId: "foxy-pirates",
    crewName: "Foxy Pirates",
    role: "Navigator & Donut Race Trawler",
    organizationCategory: "pirates",
    bounty: "฿3,500,000",
    bountyNum: 3500000,
    origin: "Fishman Island",
    dream: "Demonstrate Fishman Karate's supremacy in Grand Line regattas.",
    photoUrl: "/characters/kapoty.jpg",
    haki: [],
    signatureMoves: [
      "Fishman Karate: Sea Surface Splitter (Kaimen Wari)",
      "Two-Swordfish Slash",
      "Current Snare"
    ],
    iconicQuote: "Fishman Karate works in any ocean! I can slice the sea itself in two!",
    color: "#0284c7",
    bio: "A billfish/swordfish fishman member of the Foxy Pirates who pulled Porche's Cutie Wagon during the Donut Race and used Fishman Karate to bisect ocean waves."
  },

  // ================= TULIP PIRATES =================
  {
    id: "yurikah",
    name: "Captain Yurikah",
    japaneseName: "ユリカ (Yurikah)",
    epithet: "Captain of the Tulip Pirates (チューリップ海賊団船長)",
    crewId: "tulip-pirates",
    crewName: "Tulip Pirates",
    role: "Pirate Captain & Island Raider",
    organizationCategory: "pirates",
    bounty: "฿12,000,000",
    bountyNum: 12000000,
    origin: "East Blue / Mirrorball Island",
    dream: "Plunder luxury holiday resort islands across the seas under his tulip banner.",
    photoUrl: "/characters/yurikah.jpg",
    haki: [],
    signatureMoves: [
      "Tulip Cutlass Slash",
      "Floral Smoke Bomb",
      "Petal Flintlock Barrage"
    ],
    iconicQuote: "You dancers are making too much noise! Hand over your treasure or this island burns!",
    color: "#ec4899",
    bio: "The eccentric captain of the Tulip Pirates with a distinct tulip flower sprouting from his head/hat. Attacked Mirrorball Island during the dance competition, but was swiftly neutralized and imprisoned by Marine Captain 'Black Cage' Hina's Ori Ori no Mi."
  },
  {
    id: "tulip-botan",
    name: "Botan the Stem Cutter",
    japaneseName: "ボタン (Botan)",
    epithet: "First Mate of the Tulip Pirates (チューリップ海賊団幹部)",
    crewId: "tulip-pirates",
    crewName: "Tulip Pirates",
    role: "First Mate & Flora Cutlass Duelist",
    organizationCategory: "pirates",
    bounty: "฿6,500,000",
    bountyNum: 6500000,
    origin: "East Blue (Mirrorball Sea)",
    dream: "Slice through every Marine barricade and loot Mirrorball Island's festival vault.",
    photoUrl: "/characters/yurikah.jpg",
    haki: [],
    signatureMoves: [
      "Twin Thorn Slashes",
      "Pollen Blind Mist",
      "Mirrorball Plunder Charge"
    ],
    iconicQuote: "Captain Yurikah's orders are absolute! Hand over the festival proceeds!",
    color: "#f43f5e",
    bio: "The zealous first officer of the Tulip Pirates who brandishes dual serrated thorn cutlasses. Fought against Jango and Fullbody on Mirrorball Island before Hina's naval squadron encircled the beach."
  },
  {
    id: "tulip-sniper",
    name: "Petal Marksman Rosa",
    japaneseName: "ローザ (Rōza)",
    epithet: "Tulip Sniper (チューリップの狙撃手)",
    crewId: "tulip-pirates",
    crewName: "Tulip Pirates",
    role: "Sniper & Heavy Gunner",
    organizationCategory: "pirates",
    bounty: "฿4,000,000",
    bountyNum: 4000000,
    origin: "East Blue",
    dream: "Never miss a target through thick floral smoke screens.",
    photoUrl: "/characters/yurikah.jpg",
    haki: [],
    signatureMoves: [
      "Petal Lead Volley",
      "Smoke Flower Cannon",
      "High-Altitude Flare Shot"
    ],
    iconicQuote: "One whiff of my floral smoke and your eyesight is gone for ten minutes!",
    color: "#db2777",
    bio: "The sharpshooter of the Tulip Pirates who equips custom petal-shaped smoke cannisters and flintlock rifles to disrupt enemy marine formations."
  },

  // ================= SKYPIEA: GOD ENEL & PRIESTS =================
  {
    id: "enel",
    name: "God Enel (Eneru)",
    japaneseName: "ゴッド・エネル (Goddo Eneru)",
    epithet: "God of Skypiea • The Invincible Thunder Logia",
    crewId: "skypiea-god-army",
    crewName: "God's Army & Priests of Skypiea",
    role: "Deity & Ruler of Upper Yard",
    organizationCategory: "pirates",
    bounty: "Over ฿500,000,000 (Oda SBS Estimate)",
    bountyNum: 500000000,
    origin: "Birka / Sky Island",
    dream: "Ascend to Fairy Vane (The Endless Earth on the Moon) aboard the golden Ark Maxim.",
    photoUrl: "/characters/enel.jpg",
    devilFruit: {
      name: "Rumble-Rumble Fruit (Goro Goro no Mi)",
      japaneseName: "ゴロゴロの実",
      type: "Logia",
      awakened: false
    },
    haki: [
      "Mantra (Advanced Observation Haki)"
    ],
    signatureMoves: [
      "El Thor (Judgment of God)",
      "Raigo (Thunder Greeting - Island Buster)",
      "200,000,000 Volts: Amaru (Thunder God)",
      "Kiten & Kari (Lightning Lightning Beasts)"
    ],
    iconicQuote: "People do not fear God because of divine benevolence... They fear God because of terror! I AM GOD!!",
    color: "#eab308",
    bio: "The tyrannical ruler of Skypiea wielding the Rumble-Rumble Logia, giving him control over 200 Million Volts of lightning and island-wide Mantra observation haki. He constructed the Ark Maxim to destroy Skypiea and reach the Moon, but met his natural insulator counter in Monkey D. Luffy's rubber body."
  },
  {
    id: "wyper",
    name: "Wyper",
    japaneseName: "ワイパー (Waipā)",
    epithet: "Berserker Wyper (戦鬼ワイパー)",
    crewId: "skypiea-god-army",
    crewName: "Shandian Warriors",
    role: "Leader of the Shandian Guerilla Forces",
    organizationCategory: "allies",
    bounty: "฿28,000,000 (Grand Line Equivalent)",
    bountyNum: 28000000,
    origin: "Jandian Village / Upper Yard",
    dream: "Light the Fire of Shandora and reclaim the ancestral Homeland from God Enel.",
    photoUrl: "/characters/wyper.jpg",
    haki: [],
    signatureMoves: [
      "Reject Dial (Triple Impact Suicidal Blast)",
      "Burn Bazooka Flame Stream",
      "Skate Dial Aerial Assault"
    ],
    iconicQuote: "Light the fire of Shandora! As long as our ancestors' flame is unlit, our war will never end!",
    color: "#ea580c",
    bio: "The direct descendant of Great Warrior Kalgara and fierce commander of the Shandian guerillas. Endured using the suicidal Reject Dial three times in a single day, successfully stopping Enel's heart temporarily before Enel restarted it with electrical shock."
  },
  {
    id: "gedatsu",
    name: "Gedatsu",
    japaneseName: "ゲダツ (Gedatsu)",
    epithet: "Sky Boss Gedatsu (空番長ゲダツ)",
    crewId: "skypiea-god-army",
    crewName: "God's Army & Priests of Skypiea",
    role: "Priest of the Swamp Ordeal (50% Survival)",
    organizationCategory: "pirates",
    bounty: "฿18,000,000 (Grand Line Equivalent)",
    bountyNum: 18000000,
    origin: "Birka / Skypiea",
    dream: "Build the greatest hot springs resort in the Blue Sea.",
    photoUrl: "/characters/gedatsu.jpg",
    haki: [
      "Mantra (Observation Haki)"
    ],
    signatureMoves: [
      "Swamp Cloud Palm",
      "Jet Punch",
      "Careless Forgetfulness"
    ],
    iconicQuote: "Oops! I rolled my eyes so high into my head that I forgot to look forward!",
    color: "#854d0e",
    bio: "The hilariously absent-minded Priest of the Swamp Ordeal who constantly forgets basic bodily functions like breathing, uncrossing his arms, or speaking out loud. After being defeated by Chopper, fell into Alabasta and accidentally built a successful hot spring resort with Toto."
  },
  {
    id: "ohm",
    name: "Sky Breeder Ohm",
    japaneseName: "オーム (Ōmu)",
    epithet: "Sky Breeder (空のブリーダー)",
    crewId: "skypiea-god-army",
    crewName: "God's Army & Priests of Skypiea",
    role: "Priest of the Iron Ordeal (0% Survival Rate)",
    organizationCategory: "pirates",
    bounty: "฿25,000,000 (Grand Line Equivalent)",
    bountyNum: 25000000,
    origin: "Birka / Skypiea",
    dream: "Grant mortals salvation by ending their earthly suffering with his iron sword.",
    photoUrl: "/characters/ohm.jpg",
    haki: [
      "Mantra (Observation Haki)"
    ],
    signatureMoves: [
      "Eisen Whip (Shape-Shifting Iron Cloud Sword)",
      "Eisen Fleuret",
      "Holy Dog Martial Arts"
    ],
    iconicQuote: "Humans are tragic creatures who fight because they desire happiness. Thus, death is the ultimate mercy.",
    color: "#64748b",
    bio: "The gloomy, philosophical Priest of the Iron Ordeal who wields an Eisen Dial sword capable of morphing into flexible iron barbed wire, accompanied by his colossal bipedal fighting hound Holy. Defeated by Zoro's 108 Caliber Phoenix."
  },
  {
    id: "shura",
    name: "Sky Rider Shura",
    japaneseName: "シュラ (Shura)",
    epithet: "Sky Rider (スカイライダー)",
    crewId: "skypiea-god-army",
    crewName: "God's Army & Priests of Skypiea",
    role: "Priest of the String Ordeal (3% Survival Rate)",
    organizationCategory: "pirates",
    bounty: "฿20,000,000 (Grand Line Equivalent)",
    bountyNum: 20000000,
    origin: "Birka / Skypiea",
    dream: "Snare all trespassers in invisible cloud wires and roast them with his Heat Javelin.",
    photoUrl: "/characters/shura.jpg",
    haki: [
      "Mantra (Observation Haki)"
    ],
    signatureMoves: [
      "Heat Javelin Flame Thrust",
      "Invisible String Cloud Snare",
      "Fuza Flame Jet Breath"
    ],
    iconicQuote: "The invisible threads of fate have already bound your limbs! You can no longer move!",
    color: "#b91c1c",
    bio: "The ruthless pilot of giant flame-breathing bird Fuza who traps intruders in transparent String Clouds before incinerating them with his Heat Dial javelin. Defeated by Wyper's lethal Reject Dial."
  },
  {
    id: "satori",
    name: "Forest Satori",
    japaneseName: "サトリ (Satori)",
    epithet: "Satori of the Forest (森のサトリ)",
    crewId: "skypiea-god-army",
    crewName: "God's Army & Priests of Skypiea",
    role: "Priest of the Ball Ordeal (10% Survival Rate)",
    organizationCategory: "pirates",
    bounty: "฿16,000,000 (Grand Line Equivalent)",
    bountyNum: 16000000,
    origin: "Birka / Skypiea",
    dream: "Bounce invaders into explosive or snake-filled surprise balls for God Enel's amusement.",
    photoUrl: "/characters/satori.jpg",
    haki: [
      "Mantra (Observation Haki)"
    ],
    signatureMoves: [
      "Surprise Ball Dragon Blast",
      "Impact Dial Palm Strike",
      "Bouncing Cloud Dance"
    ],
    iconicQuote: "Ho-ho-ho! Choose a ball! Will it be explosive, full of snakes, or empty air?",
    color: "#ca8a04",
    bio: "The spherical, giggling Priest of the Ball Ordeal whose hidden Impact Dial palm strikes and Mantra predictive dodges gave Luffy, Sanji, and Usopp extreme difficulty until Sanji caught him with Concassé."
  },
  {
    id: "conis",
    name: "Conis",
    japaneseName: "コニス (Konisu)",
    epithet: "Angel of Skypiea • Cloud Fox Companion",
    crewId: "skypiea-god-army",
    crewName: "Citizens of Skypiea",
    role: "Angel Musician & Sky Rebel",
    organizationCategory: "allies",
    bounty: "Civilian Freedom Fighter",
    bountyNum: 0,
    origin: "Skypiea (Angel Beach)",
    dream: "Save every single citizen of Angel Island from God Enel's El Thor purge.",
    photoUrl: "/characters/conis.jpg",
    haki: [],
    signatureMoves: [
      "Flame Dial Bazooka",
      "Waver High-Speed Evacuation",
      "Angel Harp Melody"
    ],
    iconicQuote: "Everyone, please evacuate Angel Island immediately! God Enel intends to destroy our entire homeland!",
    color: "#38bdf8",
    bio: "The gentle harpist angel of Skypiea who befriended the Straw Hats. Despite knowing the penalty of death by lightning from heaven, bravely shouted through a megaphone to warn every citizen of Angel Island to flee Enel's impending judgment."
  },

  // ================= JAYA & SARUYAMA ALLIANCE =================
  {
    id: "mont-blanc-cricket",
    name: "Mont Blanc Cricket",
    japaneseName: "モンブラン・クリケット (Monburan Kuriketto)",
    epithet: "Boss of Saruyama Alliance • Liar Noland Heir",
    crewId: "saruyama-alliance",
    crewName: "Saruyama Alliance & Jaya Pirates",
    role: "Deep-Sea Salvage Leader",
    organizationCategory: "allies",
    bounty: "฿25,000,000 (Former)",
    bountyNum: 25000000,
    origin: "North Blue / Jaya",
    dream: "Prove his ancestor Mont Blanc Noland was never a liar by finding the sunken City of Gold.",
    photoUrl: "/characters/mont-blanc-cricket.jpg",
    haki: [],
    signatureMoves: [
      "Chestnut Heavy Headbutt",
      "Deep Diver Pressure Punch",
      "Flintlock Rifle Volley"
    ],
    iconicQuote: "Whether the City of Gold exists in the sky or under the sea... Romantics will never give up chasing it!",
    color: "#84cc16",
    bio: "The chestnut-haired descendant of 'Liar' Noland who suffered deep-sea decompression diver's disease for years exploring the ocean floor around Jaya. Helped the Straw Hats refit the Going Merry with wings to ride the Knock Up Stream."
  },
  {
    id: "masira",
    name: "Masira",
    japaneseName: "マシラ (Mashira)",
    epithet: "Salvage King Masira (サルベージ王マシラ)",
    crewId: "saruyama-alliance",
    crewName: "Saruyama Alliance & Jaya Pirates",
    role: "Salvage Ship Captain",
    organizationCategory: "allies",
    bounty: "฿23,000,000",
    bountyNum: 23000000,
    origin: "North Blue / Jaya",
    dream: "Salvage every ancient sunken galleon resting on the ocean floor.",
    photoUrl: "/characters/masira.jpg",
    haki: [],
    signatureMoves: [
      "Monkey Breath Pressure Pump",
      "Super Winch Galleon Haul",
      "Iron Pipe Monkey Swing"
    ],
    iconicQuote: "Did you just say I look like a monkey?! Thank you for the greatest compliment in the world!",
    color: "#ca8a04",
    bio: "The enthusiastic monkey-like captain of the Masira Pirates whose superhuman lung capacity allows him to pump air into sunken ships and raise massive galleons to the surface."
  },
  {
    id: "shoujou",
    name: "Shoujou",
    japaneseName: "ショウジョウ (Shōjō)",
    epithet: "Sonar King Shoujou (海底探索王ショウジョウ)",
    crewId: "saruyama-alliance",
    crewName: "Saruyama Alliance & Jaya Pirates",
    role: "Sonar Search Captain",
    organizationCategory: "allies",
    bounty: "฿36,000,000",
    bountyNum: 36000000,
    origin: "North Blue / Jaya",
    dream: "Map every ocean trench with his natural vocal sonar echolocation.",
    photoUrl: "/characters/shoujou.jpg",
    haki: [],
    signatureMoves: [
      "Havoc Sonar (Acoustic Destruction Wave)",
      "Searching Voice Echolocation",
      "Microphone Shock Cannon"
    ],
    iconicQuote: "Hahahahaha! I haven't cut my hair since the day I was born!",
    color: "#15803d",
    bio: "Masira's long-haired brother who uses vocal sonar resonance to detect sunken treasures and shatter stone with devastating acoustic shockwaves."
  },
  {
    id: "sarquiss",
    name: "Sarquiss",
    japaneseName: "サーキース (Sākīsu)",
    epithet: "Big Knife Sarquiss (ビッグナイフ・サーキース)",
    crewId: "warlords",
    crewName: "Bellamy Pirates",
    role: "First Mate & Kukri Swordsman",
    organizationCategory: "pirates",
    bounty: "฿38,000,000",
    bountyNum: 38000000,
    origin: "North Blue (Notice Town)",
    dream: "Ascend to the New World under Donquixote Doflamingo's banner of the New Era.",
    photoUrl: "/characters/sarquiss.jpg",
    haki: [],
    signatureMoves: [
      "Kukri Twin Slash",
      "Gilded Knife Throw",
      "Arrogant Mockery"
    ],
    iconicQuote: "Dreams are illusions for weaklings! In the New Era, power and money rule the world!",
    color: "#0284c7",
    bio: "The arrogant, jewel-draped vice captain of the Bellamy Pirates who mocked the concept of the Sky Island and stole Mont Blanc Cricket's gold, leading to Luffy's iconic one-punch knockout in Mock Town."
  },

  // ================= CARIBOU & NEW FISHMAN ERA =================
  {
    id: "caribou",
    name: "Caribou",
    japaneseName: "カリブー (Karibū)",
    epithet: "Wet-Haired Caribou (濡れ髪のカリブー)",
    crewId: "worst-generation",
    crewName: "Caribou Pirates",
    role: "Captain & Mud Logia Infiltrator",
    organizationCategory: "pirates",
    bounty: "฿210,000,000",
    bountyNum: 210000000,
    origin: "North Blue",
    dream: "Hand over the secrets of the Ancient Weapons Poseidon and Pluton to 'that certain person'.",
    photoUrl: "/characters/caribou.jpg",
    devilFruit: {
      name: "Swamp-Swamp Fruit (Numa Numa no Mi)",
      japaneseName: "ヌマヌマの実",
      type: "Logia",
      awakened: false
    },
    haki: [],
    signatureMoves: [
      "Bottomless Swamp Stomach",
      "Gatling Gun From Mud Belly",
      "Swamp Suffocation Trap"
    ],
    iconicQuote: "Ke-hi-hi-hi! My body is an infinite swamp that swallows all weapons, treasure, and mermaids whole!",
    color: "#4d7c0f",
    bio: "The treacherous rookie Logia captain who attempted to ambush the Straw Hats on Sabaody and Fishman Island. Discovered that Shirahoshi is Poseidon and Pluton lies beneath Wano, seeking to deliver this intel to Blackbeard."
  },
  {
    id: "coribou",
    name: "Coribou",
    japaneseName: "コリブー (Koribū)",
    epithet: "Blood-Splatterer Coribou (返り血のコリブー)",
    crewId: "worst-generation",
    crewName: "Caribou Pirates",
    role: "Vice Captain & Shovel Specialist",
    organizationCategory: "pirates",
    bounty: "฿190,000,000",
    bountyNum: 190000000,
    origin: "North Blue",
    dream: "Bury every living Marine in the trenches of the New World.",
    photoUrl: "/characters/coribou.jpg",
    haki: [],
    signatureMoves: [
      "Shovel Execution Strike",
      "Rapid Trench Burial",
      "Lizard Mask Deception"
    ],
    iconicQuote: "Big brother Caribou! Where are we digging the next grave today?",
    color: "#78716c",
    bio: "Caribou's dimwitted, shovel-toting younger brother who holds a tame lizard in his hair and faithfully follows his brother's sinister commands."
  },

  // ================= STRAW HAT GRAND FLEET & CORRIDA WARRIORS =================
  {
    id: "don-chinjao",
    name: "Don Chinjao",
    japaneseName: "首領・チンジャオ (Don Chinjao)",
    epithet: "Chinjao the Drill (錐のチンジャオ) • Former 12th Leader",
    crewId: "straw-hat-allies",
    crewName: "Straw Hat Grand Fleet & Samurai of Wano",
    role: "Former Happo Navy Leader & Legendary Pirate",
    organizationCategory: "allies",
    bounty: "฿542,000,000",
    bountyNum: 542000000,
    origin: "Kano Kingdom / West Blue",
    dream: "Reclaim the lost drill head stolen by Vice Admiral Monkey D. Garp 30 years ago.",
    photoUrl: "/characters/don-chinjao.jpg",
    haki: [
      "Conqueror's Haki",
      "Armament Haki",
      "Observation Haki"
    ],
    signatureMoves: [
      "Hasshoken: Drill Dragon Drill Nail (錐龍 錐釘)",
      "Conqueror's Headbutt Clash",
      "Eight Impacts Shockwave"
    ],
    iconicQuote: "Garp flattened my drill head and sealed my family fortune under the Jewel Ice Sheet! I will never forgive his lineage!",
    color: "#dc2626",
    bio: "The legendary leader of the Happo Navy whose pointed drill head was flattened in a clash against Garp's fist. Luffy inadvertently restored his drill head during their Corrida Colosseum duel, earning Chinjao's eternal loyalty."
  },
  {
    id: "sai",
    name: "Don Sai",
    japaneseName: "サイ (Sai)",
    epithet: "13th Leader of the Happo Navy",
    crewId: "straw-hat-allies",
    crewName: "Straw Hat Grand Fleet & Samurai of Wano",
    role: "3rd Ship Representative of Straw Hat Grand Fleet",
    organizationCategory: "allies",
    bounty: "฿210,000,000",
    bountyNum: 210000000,
    origin: "Kano Kingdom / West Blue",
    dream: "Lead the Happo Navy alongside Baby 5 to uphold justice and honor for Straw Hat Luffy.",
    photoUrl: "/characters/sai.jpg",
    haki: [
      "Armament Haki (Busoshoku)",
      "Observation Haki"
    ],
    signatureMoves: [
      "Hasshoken Secret: Kirikugi (Drill Nail Kick)",
      "Guan Dao Halberd Cleave",
      "Shockwave Heel Slam"
    ],
    iconicQuote: "If you win, take her as your bride! I inherited the Kirikugi and shattered Lao G and the mountain whole!",
    color: "#16a34a",
    bio: "The hot-blooded 13th leader of the Happo Navy who awakened the secret martial art Kirikugi to defeat Lao G, officially married Baby 5, and pledged his 1,000-man naval fleet to Luffy."
  },
  {
    id: "baby-5",
    name: "Baby 5",
    japaneseName: "ベビー5 (Bebī Faibu)",
    epithet: "Former Donquixote Assassin • Happo Navy Wife",
    crewId: "straw-hat-allies",
    crewName: "Straw Hat Grand Fleet & Samurai of Wano",
    role: "Happo Navy Heavy Weapons Combatant",
    organizationCategory: "allies",
    bounty: "฿50,000,000 (Former)",
    bountyNum: 50000000,
    origin: "North Blue",
    dream: "Be truly needed and loved by someone who never abandons her.",
    photoUrl: "/characters/baby-5.jpg",
    devilFruit: {
      name: "Arms-Arms Fruit (Buki Buki no Mi)",
      japaneseName: "ブキブキの実",
      type: "Paramecia",
      awakened: false
    },
    haki: [],
    signatureMoves: [
      "Missile Girl Transformation",
      "Revolver Leg Drill",
      "Gatling Sickle Blade"
    ],
    iconicQuote: "Did you just say you need me?! Then I will do absolutely anything for you!!",
    color: "#db2777",
    bio: "A maid assassin from the Donquixote Family whose psychological craving to be needed led her to marry Don Sai after misinterpreting his combat shouted words. Can transform any part of her body into firearms, missiles, and swords."
  },
  {
    id: "cavendish",
    name: "Cavendish of the White Horse",
    japaneseName: "キャベンディッシュ (Kyabendisshu)",
    epithet: "Pirate Prince • Hakuba of the Rommel Wind",
    crewName: "Straw Hat Grand Fleet & Samurai of Wano",
    crewId: "straw-hat-allies",
    role: "1st Ship Commander of Straw Hat Grand Fleet",
    organizationCategory: "allies",
    bounty: "฿330,000,000",
    bountyNum: 330000000,
    origin: "Bourgeois Kingdom",
    dream: "Be the most famous, glamorous pirate on the front page of every world newspaper.",
    photoUrl: "/characters/cavendish.jpg",
    haki: [
      "Armament Haki",
      "Observation Haki"
    ],
    signatureMoves: [
      "Biten (Beautiful Sword): Blue Bird",
      "Hakuba Slashing Gale",
      "Saint-Exupéry Rapier Thrust"
    ],
    iconicQuote: "I was exiled from my homeland simply for being too handsome! How terribly tragic!",
    color: "#38bdf8",
    bio: "The narcissistic prince of the Beautiful Pirates who possesses a terrifying dual personality named Hakuba, which slashes through entire battlefields at supersonic speed while he sleeps. Commands the 1st Ship of the Straw Hat Grand Fleet."
  },
  {
    id: "bartolomeo",
    name: "Bartolomeo the Cannibal",
    japaneseName: "バルトロメオ (Barutoromeo)",
    epithet: "The Cannibal • Straw Hat Fan Club President",
    crewName: "Straw Hat Grand Fleet & Samurai of Wano",
    crewId: "straw-hat-allies",
    role: "2nd Ship Commander of Straw Hat Grand Fleet",
    organizationCategory: "allies",
    bounty: "฿200,000,000",
    bountyNum: 200000000,
    origin: "Loguetown / East Blue",
    dream: "Help Luffy-senpai become the King of the Pirates and collect every Straw Hat autograph.",
    photoUrl: "/characters/bartolomeo.jpg",
    devilFruit: {
      name: "Barrier-Barrier Fruit (Bari Bari no Mi)",
      japaneseName: "バリバリの実",
      type: "Paramecia",
      awakened: false
    },
    haki: [],
    signatureMoves: [
      "Barrier Crash",
      "Bari Bari no Pistol (Homage to Luffy)",
      "Barrier Stairs Fortress"
    ],
    iconicQuote: "LUFFY-SENPAI!! I will protect your back with the indestructible barrier of true devotion!",
    color: "#22c55e",
    bio: "The punk rock captain of the Barto Club whose ship 'Going Luffy-senpai' features a giant Luffy figurehead. His indestructible Barrier-Barrier Fruit deflected King Elizabello's King Punch and Gladius's explosive mines."
  },
  {
    id: "hajrudin",
    name: "Hajrudin",
    japaneseName: "ハイルディン (Hairudin)",
    epithet: "Giant Mercenary • Future King of the Giants",
    crewName: "Straw Hat Grand Fleet & Samurai of Wano",
    crewId: "straw-hat-allies",
    role: "6th Ship Commander of Straw Hat Grand Fleet",
    organizationCategory: "allies",
    bounty: "฿66,000,000",
    bountyNum: 66000000,
    origin: "Elbaf",
    dream: "Revive the legendary Giant Warrior Pirates and lead Elbaf into a new golden age.",
    photoUrl: "/characters/hajrudin.jpg",
    haki: [],
    signatureMoves: [
      "Gungnir (Spear of the Sky Giant)",
      "10,000-Ton Counter Uppercut",
      "Giant Iron Shield Crash"
    ],
    iconicQuote: "For the pride of Elbaf! Even if every bone in my body shatters, I will punch you to the sky!",
    color: "#f59e0b",
    bio: "A colossal warrior from Elbaf who shattered Machvise's 10,000-ton press with a single broken arm uppercut. Resigned from Buggy's Delivery service to command the 6th Ship of the Straw Hat Grand Fleet."
  },
  {
    id: "leo",
    name: "Leo",
    japaneseName: "レオ (Reo)",
    epithet: "Tontatta Tontatta Chief (トンタッタ族戦士長)",
    crewName: "Straw Hat Grand Fleet & Samurai of Wano",
    crewId: "straw-hat-allies",
    role: "5th Ship Commander of Straw Hat Grand Fleet",
    organizationCategory: "allies",
    bounty: "฿66,000,000",
    bountyNum: 66000000,
    origin: "Green Bit (Tontatta Kingdom)",
    dream: "Protect Princess Mansherry and liberate oppressed people across the world.",
    photoUrl: "/characters/leo.jpg",
    devilFruit: {
      name: "Stitch-Stitch Fruit (Nui Nui no Mi)",
      japaneseName: "ヌイヌイの実",
      type: "Paramecia",
      awakened: false
    },
    haki: [],
    signatureMoves: [
      "Haute Couture: Patchwork (Seamstress Stitch)",
      "Tontatta Combat: Tail Hammer",
      "Biting Beetle Charge"
    ],
    iconicQuote: "We Tontattas may be tiny, but our super-strength will stitch your evil weapons to the ground!",
    color: "#84cc16",
    bio: "The fiercely honest leader of the Tontatta warrior corps whose Stitch-Stitch Fruit can sew enemies to solid rock. Commands the 5th Ship (Tontatta Pirates) of the Straw Hat Grand Fleet."
  },
  {
    id: "orlumbus",
    name: "Orlumbus",
    japaneseName: "オオロンブス (Ōronbusu)",
    epithet: "Massacre Ruler (殺戮支配者) • Pioneer of Yonta Maria",
    crewName: "Straw Hat Grand Fleet & Samurai of Wano",
    crewId: "straw-hat-allies",
    role: "7th Ship Commander of Straw Hat Grand Fleet",
    organizationCategory: "allies",
    bounty: "฿148,000,000",
    bountyNum: 148000000,
    origin: "Standing Kingdom",
    dream: "Chart undiscovered continents with his 56-ship armada.",
    photoUrl: "/characters/orlumbus.jpg",
    haki: [],
    signatureMoves: [
      "Admiral's Bowling Human Strike",
      "Discipline Whip Crack",
      "Yonta Maria Fleet Line Formation"
    ],
    iconicQuote: "Attention soldiers! Form orderly ranks! Zoro-dono, allow me to bowl you across the sky!",
    color: "#64748b",
    bio: "The stern, meticulously neat commander of the Yonta Maria fleet consisting of 56 warships and 4,300 men, forming the vast majority of the Straw Hat Grand Fleet's personnel."
  },
  {
    id: "ideo",
    name: "Ideo",
    japaneseName: "イデオ (Ideo)",
    epithet: "Destruction Cannon Ideo (破壊砲イデオ)",
    crewName: "Straw Hat Grand Fleet & Samurai of Wano",
    crewId: "straw-hat-allies",
    role: "4th Ship Commander of Straw Hat Grand Fleet",
    organizationCategory: "allies",
    bounty: "฿100,000,000",
    bountyNum: 100000000,
    origin: "Longarm Tribe (Kuraigana Island)",
    dream: "Attain supreme striking power through the explosive extension of his shoulder joints.",
    photoUrl: "/characters/ideo.jpg",
    haki: [],
    signatureMoves: [
      "Destruction Cannon: Gunpowder Upper",
      "Shoulder Joint Ignition Blast",
      "Longarm Rapid Jab"
    ],
    iconicQuote: "With these double-jointed shoulders, my fists strike with the force of explosive naval ordnance!",
    color: "#b91c1c",
    bio: "The champion of the New World Central Martial Arts Tournament whose double-jointed Longarm shoulders detonate explosive kinetic blasts on impact. Commands the Ideo Pirates (4th Ship of the Grand Fleet)."
  },
  {
    id: "blue-gilly",
    name: "Blue Gilly",
    japaneseName: "ブルー・ギリー (Burū Girī)",
    epithet: "Jajanken Martial Artist of Longleg Tribe",
    crewId: "straw-hat-allies",
    crewName: "Ideo Pirates (Grand Fleet 4th Division)",
    role: "Chief Martial Artist & High Kicker",
    organizationCategory: "allies",
    bounty: "฿50,000,000",
    bountyNum: 50000000,
    origin: "Longleg Tribe",
    dream: "Prove the supremacy of Longleg Tribe Jajanken kicking arts.",
    photoUrl: "/characters/blue-gilly.jpg",
    haki: [],
    signatureMoves: [
      "Shooting Star Whip Kick",
      "Steel Shin Axe Drop",
      "Jajanken Thousand Leg Dance"
    ],
    iconicQuote: "My legs are long like steel whips! You cannot anticipate where the kick originates!",
    color: "#0284c7",
    bio: "A Longleg Tribe combatant whose lightning-quick kicks mimic flexible steel swords. Fought alongside Ideo in the Corrida Colosseum and joined the Ideo Pirates as part of the Straw Hat Grand Fleet."
  }
];

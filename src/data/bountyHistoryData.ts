export interface BountyMilestone {
  arc: string;
  saga: string;
  chapter: number;
  episode: number;
  bounty: number; // in Berries
  bountyFormatted: string;
  reason: string;
  title: string;
  keyIncident: string;
}

export interface PirateBountyHistory {
  id: string;
  name: string;
  japaneseName: string;
  epithet: string;
  crewName: string;
  photoUrl: string;
  initialBounty: number;
  currentBounty: number;
  totalIncreases: number;
  growthMultiplier: string;
  milestones: BountyMilestone[];
}

export const PIRATE_BOUNTY_HISTORIES: Record<string, PirateBountyHistory> = {
  luffy: {
    id: 'luffy',
    name: 'Monkey D. Luffy',
    japaneseName: 'モンキー・D・ルフィ',
    epithet: 'Straw Hat • Emperor of the Sea (Yonko)',
    crewName: 'Straw Hat Pirates',
    photoUrl: '/characters/luffy.jpg',
    initialBounty: 30000000,
    currentBounty: 3000000000,
    totalIncreases: 6,
    growthMultiplier: '100x Growth (฿30M → ฿3B)',
    milestones: [
      {
        arc: 'East Blue (Arlong Park)',
        saga: 'East Blue Saga',
        chapter: 96,
        episode: 45,
        bounty: 30000000,
        bountyFormatted: '฿30,000,000',
        title: 'Highest East Blue Bounty',
        reason: 'Defeated the top 3 East Blue pirate captains: Buggy the Clown, Don Krieg, and Arlong the Saw-Tooth.',
        keyIncident: 'Demolished Arlong Park and liberated Cocoyasi Village. Vice Admiral Brandnew declared Luffy the greatest menace in East Blue.'
      },
      {
        arc: 'Alabasta (Kingdom of Sand)',
        saga: 'Alabasta Saga',
        chapter: 213,
        episode: 151,
        bounty: 100000000,
        bountyFormatted: '฿100,000,000',
        title: 'Supernova Breakthrough',
        reason: 'Defeated Warlord of the Sea Sir Crocodile and dismantled criminal syndicate Baroque Works.',
        keyIncident: 'The World Government covered up the incident under Smoker, but secretly tripled Luffy’s bounty to ฿100 Million into the Supernova tier.'
      },
      {
        arc: 'Enies Lobby (Judicial Island)',
        saga: 'Water 7 Saga',
        chapter: 435,
        episode: 324,
        bounty: 300000000,
        bountyFormatted: '฿300,000,000',
        title: 'Declaration of War on the World',
        reason: 'Burned down the World Government flag, defeated CP9 leader Rob Lucci, and triggered the Buster Call evacuation.',
        keyIncident: 'Saved Nico Robin from the Gates of Justice and escaped an official 10-battleship Buster Call aboard the Going Merry.'
      },
      {
        arc: 'Marineford (Summit War)',
        saga: 'Summit War Saga',
        chapter: 593,
        episode: 518,
        bounty: 400000000,
        bountyFormatted: '฿400,000,000',
        title: 'Son of Dragon & Conqueror’s Awakening',
        reason: 'Punched World Noble Saint Charlos, breached Impel Down Level 6, and stormed Marineford Plaza.',
        keyIncident: 'Publicly revealed as the biological son of Revolutionary Supreme Commander Monkey D. Dragon; unleashed Haoshoku Haki before Fleet Admiral Sengoku.'
      },
      {
        arc: 'Dressrosa (Godfather Defeated)',
        saga: 'Dressrosa Saga',
        chapter: 801,
        episode: 746,
        bounty: 500000000,
        bountyFormatted: '฿500,000,000',
        title: 'Straw Hat Grand Fleet Leader',
        reason: 'Awakened Gear 4 Boundman and obliterated Warlord Donquixote Doflamingo and the SMILE underworld network.',
        keyIncident: '5,600 warriors from the Corrida Colosseum swore an oath of fealty, founding the Straw Hat Grand Fleet.'
      },
      {
        arc: 'Whole Cake Island (Fifth Emperor)',
        saga: 'Whole Cake Island Saga',
        chapter: 903,
        episode: 878,
        bounty: 1500000000,
        bountyFormatted: '฿1,500,000,000',
        title: 'The Fifth Emperor of the Sea',
        reason: 'Invaded Big Mom’s territory Totto Land, destroyed the Tea Party, and defeated Sweet Commanders Cracker and Katakuri.',
        keyIncident: 'Big News Morgans sensationalized the escape, proclaiming Luffy the "Fifth Emperor of the Sea" with a massive 1.5 Billion bounty.'
      },
      {
        arc: 'Wano Country (Awakened Sun God Nika)',
        saga: 'Wano Country Saga',
        chapter: 1053,
        episode: 1080,
        bounty: 3000000000,
        bountyFormatted: '฿3,000,000,000',
        title: 'Emperor of the Sea (Yonko)',
        reason: 'Awakened Mythical Zoan Fruit Model: Nika (Gear 5) and toppled Emperor Kaido of the Beasts down into magma.',
        keyIncident: 'The Gorosei panicked over the reappearance of the Warrior of Liberation (Joy Boy), officially elevating Luffy to Emperor status with a ฿3 Billion bounty.'
      }
    ]
  },
  zoro: {
    id: 'zoro',
    name: 'Roronoa Zoro',
    japaneseName: 'ロロノア・ゾロ',
    epithet: 'Pirate Hunter • King of Hell',
    crewName: 'Straw Hat Pirates',
    photoUrl: '/characters/zoro.jpg',
    initialBounty: 60000000,
    currentBounty: 1111000000,
    totalIncreases: 4,
    growthMultiplier: '18.5x Growth (฿60M → ฿1.111B)',
    milestones: [
      {
        arc: 'Alabasta (Kingdom of Sand)',
        saga: 'Alabasta Saga',
        chapter: 213,
        episode: 151,
        bounty: 60000000,
        bountyFormatted: '฿60,000,000',
        title: 'Steel-Cutting Swordsman',
        reason: 'Defeated Baroque Works senior officer Daz Bonez (Mr. 1) with Shishi Sonson.',
        keyIncident: 'Learned the breath of all things, allowing him to cut through hardened steel for the first time.'
      },
      {
        arc: 'Enies Lobby (Judicial Island)',
        saga: 'Water 7 Saga',
        chapter: 435,
        episode: 324,
        bounty: 120000000,
        bountyFormatted: '฿120,000,000',
        title: 'Nine-Sword Style Asura',
        reason: 'Slew CP9 assassin Kaku (Ox-Ox Fruit Model: Giraffe) and cut the Courthouse tower in two.',
        keyIncident: 'Surpassed ฿100 Million barrier, cementing his reputation as an elite Supernova of the Worst Generation.'
      },
      {
        arc: 'Dressrosa (Godfather Defeated)',
        saga: 'Dressrosa Saga',
        chapter: 801,
        episode: 746,
        bounty: 320000000,
        bountyFormatted: '฿320,000,000',
        title: 'Stone Colossus Decapitation',
        reason: 'Bisected the island-sized stone giant Pica in mid-air using Armament Haki Sanzen Sekai.',
        keyIncident: 'Demonstrated mastery of Busoshoku Haki across the entire kingdom of Dressrosa.'
      },
      {
        arc: 'Wano Country (Raid on Onigashima)',
        saga: 'Wano Country Saga',
        chapter: 1058,
        episode: 1086,
        bounty: 1111000000,
        bountyFormatted: '฿1,111,000,000',
        title: 'King of Hell (閻王)',
        reason: 'Scarred Emperor Kaido with Asura, absorbed Enma’s supreme Conqueror’s Haki, and defeated King the Wildfire.',
        keyIncident: 'Conquered the flames of Enma to become the second swordsman in history after Kozuki Oden to wound Kaido.'
      }
    ]
  },
  sanji: {
    id: 'sanji',
    name: 'Sanji',
    japaneseName: 'サンジ',
    epithet: 'Black Leg • Stealth Black',
    crewName: 'Straw Hat Pirates',
    photoUrl: '/characters/sanji.jpg',
    initialBounty: 77000000,
    currentBounty: 1032000000,
    totalIncreases: 4,
    growthMultiplier: '13.4x Growth (฿77M → ฿1.032B)',
    milestones: [
      {
        arc: 'Enies Lobby (Judicial Island)',
        saga: 'Water 7 Saga',
        chapter: 435,
        episode: 324,
        bounty: 77000000,
        bountyFormatted: '฿77,000,000',
        title: 'Diable Jambe & Hand-Drawn Poster',
        reason: 'Defeated CP9 assassin Jabra with Diable Jambe and closed the Gates of Justice currents.',
        keyIncident: 'The Marine photographer failed to take a photo due to lens cap error, producing the famous cursed sketch.'
      },
      {
        arc: 'Dressrosa (Germa Influence)',
        saga: 'Dressrosa Saga',
        chapter: 801,
        episode: 746,
        bounty: 177000000,
        bountyFormatted: '฿177,000,000',
        title: 'ONLY ALIVE Condition',
        reason: 'Assisted in defending the Thousand Sunny against Big Mom’s flagship and Doflamingo.',
        keyIncident: 'Judge Vinsmoke coerced the Marines into changing Sanji’s condition to "ONLY ALIVE" for the planned royal wedding.'
      },
      {
        arc: 'Whole Cake Island (Germa Breakout)',
        saga: 'Whole Cake Island Saga',
        chapter: 903,
        episode: 878,
        bounty: 330000000,
        bountyFormatted: '฿330,000,000',
        title: 'Vinsmoke Sanji (Dead or Alive)',
        reason: 'Baked the wedding cake that calmed Big Mom’s rampage and rescued his family from execution.',
        keyIncident: 'Bounty raised past Zoro’s ฿320M, but his surname "Vinsmoke" was publicly exposed on the poster.'
      },
      {
        arc: 'Wano Country (Raid on Onigashima)',
        saga: 'Wano Country Saga',
        chapter: 1058,
        episode: 1086,
        bounty: 1032000000,
        bountyFormatted: '฿1,032,000,000',
        title: 'Ifrit Jambe Awakening',
        reason: 'Awakened genetic exoskeleton, destroyed the Raid Suit, and blasted Queen the Plague off Onigashima.',
        keyIncident: 'Combined cybernetic durability with maximum Armament Haki to produce searing blue-white plasma flames.'
      }
    ]
  },
  law: {
    id: 'law',
    name: 'Trafalgar D. Water Law',
    japaneseName: 'トラファルガー・ロー',
    epithet: 'Surgeon of Death',
    crewName: 'Heart Pirates',
    photoUrl: '/characters/law.jpg',
    initialBounty: 200000000,
    currentBounty: 3000000000,
    totalIncreases: 4,
    growthMultiplier: '15x Growth (฿200M → ฿3B)',
    milestones: [
      {
        arc: 'Sabaody Archipelago (Rookie Era)',
        saga: 'Summit War Saga',
        chapter: 498,
        episode: 392,
        bounty: 200000000,
        bountyFormatted: '฿200,000,000',
        title: 'Supernova Surgeon',
        reason: 'Established the Heart Pirates in North Blue and arrived at the Red Line as an elite Supernova.',
        keyIncident: 'Clashed with Marines at the Human Auction House alongside Luffy and Kid; rescued Luffy from Marineford in his submarine.'
      },
      {
        arc: 'Rocky Port Incident (Warlord Era)',
        saga: 'Timeskip Era',
        chapter: 659,
        episode: 584,
        bounty: 440000000,
        bountyFormatted: '฿440,000,000 (Frozen)',
        title: 'Mastermind of Rocky Port',
        reason: 'Delivered 100 living pirate hearts to Marine Headquarters to claim Warlord status.',
        keyIncident: 'Bounty was formally frozen at ฿440 Million upon appointment to the Seven Warlords of the Sea (Shichibukai).'
      },
      {
        arc: 'Dressrosa (Warlord Renounced)',
        saga: 'Dressrosa Saga',
        chapter: 801,
        episode: 746,
        bounty: 500000000,
        bountyFormatted: '฿500,000,000',
        title: 'Vengeance for Corazon',
        reason: 'Allied with Straw Hat Luffy, destroyed SAD factory on Punk Hazard, and avenged Donquixote Rosinante.',
        keyIncident: 'Stripped of Warlord immunity by Admiral Fujitora; bounty increased to ฿500 Million.'
      },
      {
        arc: 'Wano Country (Emperor Toppled)',
        saga: 'Wano Country Saga',
        chapter: 1053,
        episode: 1080,
        bounty: 3000000000,
        bountyFormatted: '฿3,000,000,000',
        title: 'The Fall of Charlotte Linlin',
        reason: 'Awakened K-ROOM and executed Puncture Wille and R-ROOM Silence to defeat Emperor Big Mom alongside Kid.',
        keyIncident: 'Awarded equal ฿3 Billion bounty alongside Luffy and Kid as the co-conquerors of the Two Emperors.'
      }
    ]
  },
  kid: {
    id: 'kid',
    name: 'Eustass "Captain" Kid',
    japaneseName: 'ユースタス・キッド',
    epithet: 'Captain Kid',
    crewName: 'Kid Pirates',
    photoUrl: '/characters/kid.jpg',
    initialBounty: 315000000,
    currentBounty: 3000000000,
    totalIncreases: 3,
    growthMultiplier: '9.5x Growth (฿315M → ฿3B)',
    milestones: [
      {
        arc: 'Sabaody Archipelago (Rookie King)',
        saga: 'Summit War Saga',
        chapter: 498,
        episode: 392,
        bounty: 315000000,
        bountyFormatted: '฿315,000,000',
        title: 'Highest Supernova Bounty',
        reason: 'Inflicted extreme collateral damage on civilian populations and naval ships that mocked his dream of finding the One Piece.',
        keyIncident: 'Outranked Luffy’s ฿300M bounty at Sabaody due to his ruthless brutality.'
      },
      {
        arc: 'New World Battles (Timeskip)',
        saga: 'Dressrosa Saga',
        chapter: 700,
        episode: 629,
        bounty: 470000000,
        bountyFormatted: '฿470,000,000',
        title: 'Yonko Fleet Raider',
        reason: 'Raided Big Mom territory, sank two sweet commander ships, and clashed with Red Hair Pirates.',
        keyIncident: 'Lost his left arm in battle against the Red Hair Pirates, replacing it with mechanical magnetic prosthetics.'
      },
      {
        arc: 'Wano Country (Emperor Toppled)',
        saga: 'Wano Country Saga',
        chapter: 1053,
        episode: 1080,
        bounty: 3000000000,
        bountyFormatted: '฿3,000,000,000',
        title: 'Damned Punk Electromagnetic Cannon',
        reason: 'Awakened Assign magnetism and pinned Big Mom down with Damned Punk railgun until she plummeted into magma.',
        keyIncident: 'World Government raised Kid’s bounty to ฿3 Billion as a prime threat of the Worst Generation.'
      }
    ]
  },
  robin: {
    id: 'robin',
    name: 'Nico Robin',
    japaneseName: 'ニコ・ロビン',
    epithet: 'Devil Child (悪魔の子) • Light of the Revolution',
    crewName: 'Straw Hat Pirates',
    photoUrl: '/characters/robin.jpg',
    initialBounty: 79000000,
    currentBounty: 930000000,
    totalIncreases: 4,
    growthMultiplier: '11.8x Growth (฿79M → ฿930M)',
    milestones: [
      {
        arc: 'Ohara Incident (Child Prodigy)',
        saga: 'West Blue History',
        chapter: 398,
        episode: 278,
        bounty: 79000000,
        bountyFormatted: '฿79,000,000',
        title: 'Sole Survivor of Ohara',
        reason: 'At age 8, survived the Ohara Buster Call and possessed the prohibited ability to decipher Ancient Poneglyphs.',
        keyIncident: 'Spandine and the Gorosei fabricated that she sank six battleships to justify an astronomical bounty on an 8-year-old girl.'
      },
      {
        arc: 'Enies Lobby (Saved by Friends)',
        saga: 'Water 7 Saga',
        chapter: 435,
        episode: 324,
        bounty: 80000000,
        bountyFormatted: '฿80,000,000',
        title: 'I Want to Live!',
        reason: 'Escaped World Government custody after Luffy ordered the World Government flag torched.',
        keyIncident: 'Bounty increased by ฿1 Million with updated adult wanted poster photograph.'
      },
      {
        arc: 'Dressrosa (Colosseum Climax)',
        saga: 'Dressrosa Saga',
        chapter: 801,
        episode: 746,
        bounty: 130000000,
        bountyFormatted: '฿130,000,000',
        title: 'Guardian of Rebecca',
        reason: 'Shielded Rebecca from Diamante and assisted the Revolutionary Army (Sabo) in liberating Dressrosa.',
        keyIncident: 'Recognized by Cipher Pol as an integral commander of the Straw Hat crew.'
      },
      {
        arc: 'Wano Country (Demonio Fleur)',
        saga: 'Wano Country Saga',
        chapter: 1058,
        episode: 1086,
        bounty: 930000000,
        bountyFormatted: '฿930,000,000',
        title: 'Demonio Fleur & Ancient Weapon Key',
        reason: 'Crushed Flying Six member Black Maria with Demonio Fleur and decrypted 3 Road Poneglyphs.',
        keyIncident: 'CP0 ordered her captured alive at all costs because she holds the sole key to reaching Laugh Tale.'
      }
    ]
  },
  chopper: {
    id: 'chopper',
    name: 'Tony Tony Chopper',
    japaneseName: 'トニートニー・チョッパー',
    epithet: 'Cotton Candy Lover (Pet)',
    crewName: 'Straw Hat Pirates',
    photoUrl: '/characters/chopper.jpg',
    initialBounty: 50,
    currentBounty: 1000,
    totalIncreases: 3,
    growthMultiplier: '20x Growth (฿50 → ฿1,000)',
    milestones: [
      {
        arc: 'Enies Lobby (Judicial Island)',
        saga: 'Water 7 Saga',
        chapter: 435,
        episode: 324,
        bounty: 50,
        bountyFormatted: '฿50',
        title: 'The 50 Berry Pet Insult',
        reason: 'Unleashed Monster Point to demolish CP9 Kumadori, but Marines assumed he was the crew pet.',
        keyIncident: 'Awarded the lowest bounty in World Government history, causing Chopper immense comedic despair.'
      },
      {
        arc: 'Dressrosa (Bounty Doubled)',
        saga: 'Dressrosa Saga',
        chapter: 801,
        episode: 746,
        bounty: 100,
        bountyFormatted: '฿100',
        title: '100% Increase to ฿100',
        reason: 'Helped evade Big Mom’s galleon and preserved Caesar Clown’s lab samples.',
        keyIncident: 'Bounty was doubled by the Marines from ฿50 to ฿100, keeping the gag alive.'
      },
      {
        arc: 'Wano Country (Miracle Antidote)',
        saga: 'Wano Country Saga',
        chapter: 1058,
        episode: 1086,
        bounty: 1000,
        bountyFormatted: '฿1,000',
        title: 'The Thousand Berry Pet',
        reason: 'Cured Queen’s Ice Oni virus on the Live Floor and landed a direct blow on Queen in Monster Point.',
        keyIncident: 'Marines raised his bounty tenfold to ฿1,000, still categorizing him as the Straw Hat pet.'
      }
    ]
  },
  usopp: {
    id: 'usopp',
    name: 'Usopp (God Usopp)',
    japaneseName: 'ウソップ',
    epithet: 'Sogeking • God Usopp',
    crewName: 'Straw Hat Pirates',
    photoUrl: '/characters/usopp.jpg',
    initialBounty: 30000000,
    currentBounty: 500000000,
    totalIncreases: 3,
    growthMultiplier: '16.7x Growth (฿30M → ฿500M)',
    milestones: [
      {
        arc: 'Enies Lobby (Sniper King)',
        saga: 'Water 7 Saga',
        chapter: 435,
        episode: 324,
        bounty: 30000000,
        bountyFormatted: '฿30,000,000',
        title: 'Sogeking (King of Snipers)',
        reason: 'Sniped the World Government flag on the Tower of Justice from over a mile away.',
        keyIncident: 'Wanted poster was published under the alias "Sogeking" from Sniper Island.'
      },
      {
        arc: 'Dressrosa (God Usopp)',
        saga: 'Dressrosa Saga',
        chapter: 801,
        episode: 746,
        bounty: 200000000,
        bountyFormatted: '฿200,000,000',
        title: 'God Usopp (5-Star Target)',
        reason: 'Knocked out Sugar twice, breaking the 10-year toy curse across Dressrosa.',
        keyIncident: 'Doflamingo placed a 5-Star bounty on Usopp, more than Luffy or Law. Marines titled him "God Usopp".'
      },
      {
        arc: 'Wano Country (Raid on Onigashima)',
        saga: 'Wano Country Saga',
        chapter: 1058,
        episode: 1086,
        bounty: 500000000,
        bountyFormatted: '฿500,000,000',
        title: 'Conqueror’s Bluff & Otama Escort',
        reason: 'Bluffed having Haoshoku Haki, escorted Otama to command the Gifters, and defeated Beast Pirate scouts.',
        keyIncident: 'Bounty elevated into the half-billion tier alongside the elite commanders of the Straw Hat crew.'
      }
    ]
  },
  blackbeard: {
    id: 'blackbeard',
    name: 'Marshall D. Teach (Blackbeard)',
    japaneseName: 'マーシャル・D・ティーチ',
    epithet: 'Blackbeard • Emperor of the Sea',
    crewName: 'Blackbeard Pirates',
    photoUrl: '/characters/blackbeard.jpg',
    initialBounty: 0,
    currentBounty: 3996000000,
    totalIncreases: 3,
    growthMultiplier: 'Infinite Growth (฿0 → ฿3.996B)',
    milestones: [
      {
        arc: 'Jaya / Warlord Appointment',
        saga: 'Sky Island / Summit War',
        chapter: 234,
        episode: 151,
        bounty: 0,
        bountyFormatted: '฿0',
        title: 'The Zero Bounty Ghost',
        reason: 'Hid in Whitebeard’s shadow for 20 years until killing Thatch for the Yami Yami no Mi.',
        keyIncident: 'Laffitte infiltrated Mary Geoise and proposed Teach for Warlord despite having zero registered bounty.'
      },
      {
        arc: 'Timeskip / Payback War',
        saga: 'Yonko Era',
        chapter: 925,
        episode: 917,
        bounty: 2247600000,
        bountyFormatted: '฿2,247,600,000',
        title: 'The Dual Devil Fruit Emperor',
        reason: 'Stole the Gura Gura no Mi at Marineford and annihilated Marco’s Whitebeard remnants in the Payback War.',
        keyIncident: 'First person in history to wield two Devil Fruits simultaneously; claimed Whitebeard’s territories.'
      },
      {
        arc: 'Final Saga (Hachinosu & Amazon Lily)',
        saga: 'Final Saga',
        chapter: 1059,
        episode: 1087,
        bounty: 3996000000,
        bountyFormatted: '฿3,996,000,000',
        title: 'King of Pirate Island Hachinosu',
        reason: 'Invaded Amazon Lily to steal the Mero Mero no Mi and ambushed Trafalgar Law at Winner Island.',
        keyIncident: 'Approaching the ฿4 Billion threshold, solidifying his role as the darkest rival to Luffy.'
      }
    ]
  },
  buggy: {
    id: 'buggy',
    name: 'Buggy the Star Clown',
    japaneseName: 'バギー',
    epithet: 'The Star Clown • Emperor (Cross Guild)',
    crewName: 'Cross Guild',
    photoUrl: '/characters/buggy.jpg',
    initialBounty: 15000000,
    currentBounty: 3189000000,
    totalIncreases: 3,
    growthMultiplier: '212x Growth (฿15M → ฿3.189B)',
    milestones: [
      {
        arc: 'East Blue (Orange Town)',
        saga: 'East Blue Saga',
        chapter: 19,
        episode: 8,
        bounty: 15000000,
        bountyFormatted: '฿15,000,000',
        title: 'East Blue Terror',
        reason: 'Terrorized East Blue islands with Buggy Balls and the Chop-Chop Fruit.',
        keyIncident: 'Luffy kicked Buggy across the horizon, triggering his epic journey through the Grand Line.'
      },
      {
        arc: 'Impel Down / Marineford (Timeskip)',
        saga: 'Summit War Saga',
        chapter: 593,
        episode: 518,
        bounty: 15000000,
        bountyFormatted: '฿15,000,000 (Frozen)',
        title: 'Roger Pirates Apprentice & Warlord',
        reason: 'Broadcasted the Summit War live to the world; recruited hundreds of Impel Down Level 2-5 escapees.',
        keyIncident: 'World Government discovered his past as a sworn brother to Shanks and Roger pirate apprentice; offered him Warlord status.'
      },
      {
        arc: 'Cross Guild (Emperor Elevation)',
        saga: 'Final Saga',
        chapter: 1053,
        episode: 1080,
        bounty: 3189000000,
        bountyFormatted: '฿3,189,000,000',
        title: 'Emperor of the Sea (Cross Guild Figurehead)',
        reason: 'Formed Cross Guild with Crocodile and Mihawk, placing official bounties on Marine Admirals.',
        keyIncident: 'Through a comical series of flukes, the Marines believed Buggy was the supreme boss commanding Mihawk and Crocodile.'
      }
    ]
  },
  crocodile: {
    id: 'crocodile',
    name: 'Sir Crocodile',
    japaneseName: 'サー・クロコダイル',
    epithet: 'Desert King (砂漠の王) • Mr. 0',
    crewName: 'Cross Guild',
    photoUrl: '/characters/crocodile.jpg',
    initialBounty: 81000000,
    currentBounty: 1965000000,
    totalIncreases: 2,
    growthMultiplier: '24.2x Growth (฿81M → ฿1.965B)',
    milestones: [
      {
        arc: 'Pre-Timeskip (Warlord Era)',
        saga: 'Alabasta Saga',
        chapter: 113,
        episode: 67,
        bounty: 81000000,
        bountyFormatted: '฿81,000,000 (Frozen)',
        title: 'Desert Warlord',
        reason: 'Early rookie campaigns in the New World before securing Warlord immunity.',
        keyIncident: 'Bounty was frozen early in his career while he secretly founded Baroque Works to unearth Pluton.'
      },
      {
        arc: 'Cross Guild (Marine Hunting Syndicate)',
        saga: 'Final Saga',
        chapter: 1058,
        episode: 1086,
        bounty: 1965000000,
        bountyFormatted: '฿1,965,000,000',
        title: 'Mastermind of Cross Guild',
        reason: 'Founded Cross Guild with Dracule Mihawk, funding marine bounties and Logia Suna Suna supremacy.',
        keyIncident: 'Marines recalculated his true danger level post-Warlord abolition, multiplying his bounty by over 24 times.'
      }
    ]
  },
  shanks: {
    id: 'shanks',
    name: 'Red-Haired Shanks',
    japaneseName: '赤髪のシャンクス',
    epithet: 'Chief • Emperor of the Sea',
    crewName: 'Red Hair Pirates',
    photoUrl: '/characters/shanks.jpg',
    initialBounty: 1040000000,
    currentBounty: 4048900000,
    totalIncreases: 2,
    growthMultiplier: '3.9x Growth (฿1.04B → ฿4.048B)',
    milestones: [
      {
        arc: 'Romance Dawn (12 Years Ago)',
        saga: 'East Blue Prologue',
        chapter: 1,
        episode: 4,
        bounty: 1040000000,
        bountyFormatted: '฿1,040,000,000',
        title: 'Billion-Berry Rookie',
        reason: 'Attacked CP9 government ship guarded by Who’s-Who to steal the Gomu Gomu no Mi (Hito Hito no Mi Model: Nika).',
        keyIncident: 'Sacrificed his left arm to save young Luffy from the Lord of the Coast; passed on the Straw Hat.'
      },
      {
        arc: 'Four Emperors Era (Current)',
        saga: 'Yonko Era',
        chapter: 957,
        episode: 958,
        bounty: 4048900000,
        bountyFormatted: '฿4,048,900,000',
        title: 'Supreme Conqueror & Keeper of Balance',
        reason: 'Most balanced and impenetrable pirate crew in the world, with commanders Ben Beckman, Roux, and Yasopp.',
        keyIncident: 'Brandnew revealed the bounties of all Four Emperors during the Ultimate Bounty Briefing; one-shot Kid with Kamusari at Elbaf.'
      }
    ]
  },
  foxy: {
    id: 'foxy',
    name: 'Foxy the Silver Fox',
    japaneseName: '銀ギツネのフォクシー',
    epithet: 'The Silver Fox • Master of Davy Back Fight',
    crewName: 'Foxy Pirates',
    photoUrl: '/characters/foxy.jpg',
    initialBounty: 10000000,
    currentBounty: 24000000,
    totalIncreases: 2,
    growthMultiplier: '2.4x Growth (฿10M → ฿24M)',
    milestones: [
      {
        arc: 'South Blue Origins',
        saga: 'Pre-Grand Line',
        chapter: 304,
        episode: 207,
        bounty: 10000000,
        bountyFormatted: '฿10,000,000',
        title: 'South Blue Boxing Trickster',
        reason: 'Established his initial pirate crew in South Blue through trick boxing and cunning psychological warfare.',
        keyIncident: 'Acquired the Slow-Slow Fruit (Noro Noro no Mi) and started the legendary Davy Back Fight tournament streak.'
      },
      {
        arc: 'Long Ring Long Land',
        saga: 'Water 7 Saga',
        chapter: 305,
        episode: 208,
        bounty: 24000000,
        bountyFormatted: '฿24,000,000',
        title: '920-Fight Davy Back Mastermind',
        reason: 'Won 920 consecutive Davy Back Fight rounds, absorbing 500+ crew members and pirate emblems across the Grand Line.',
        keyIncident: 'Challenged the Straw Hat Pirates on Long Ring Long Land; narrowly defeated by Afro Luffy in the Boxing Ring showdown.'
      }
    ]
  },
  yurikah: {
    id: 'yurikah',
    name: 'Captain Yurikah',
    japaneseName: 'ユリカ船長 (Yurikah)',
    epithet: 'Captain of the Tulip Pirates',
    crewName: 'Tulip Pirates',
    photoUrl: '/characters/yurikah.jpg',
    initialBounty: 3800000,
    currentBounty: 12000000,
    totalIncreases: 2,
    growthMultiplier: '3.1x Growth (฿3.8M → ฿12M)',
    milestones: [
      {
        arc: 'East Blue Raiding Era',
        saga: 'East Blue',
        chapter: 126,
        episode: 130,
        bounty: 3800000,
        bountyFormatted: '฿3,800,000',
        title: 'Coastal Tulip Marauder',
        reason: 'Raided trade routes and seaside botanical markets under his floral tulip pirate emblem.',
        keyIncident: 'Dispatched Marine patrols with floral smoke bombs and petal cutlass charges.'
      },
      {
        arc: 'Mirrorball Island Incident',
        saga: 'Alabasta Cover Arc',
        chapter: 172,
        episode: 135,
        bounty: 12000000,
        bountyFormatted: '฿12,000,000',
        title: 'Mirrorball Dance Raid',
        reason: 'Launched an all-out attack on Mirrorball Island during the grand dance festival attended by Jango & Fullbody.',
        keyIncident: 'Bounty raised to ฿12 Million before being captured and locked inside iron cages by Marine Captain Hina.'
      }
    ]
  },
  enel: {
    id: 'enel',
    name: 'God Enel (Eneru)',
    japaneseName: '神・エネル (Eneru)',
    epithet: 'God of Skypiea • Master of the Rumble-Rumble Fruit',
    crewName: "God's Army & Priests of Skypiea",
    photoUrl: '/characters/enel.jpg',
    initialBounty: 0,
    currentBounty: 500000000,
    totalIncreases: 2,
    growthMultiplier: 'Uncharted Sky Threat (฿0 → ฿500M+ Oda SBS)',
    milestones: [
      {
        arc: 'Birka Cataclysm & Upper Yard Takeover',
        saga: 'Sky Island Prologue',
        chapter: 279,
        episode: 182,
        bounty: 0,
        bountyFormatted: '฿0 (Unknown to Marines)',
        title: 'Divine Tyrant of the White Sea',
        reason: 'Annihilated his native sky island Birka and descended upon Skypiea, usurping Gan Fall as God of Upper Yard.',
        keyIncident: 'Enforced universal Observation Haki (Mantra) across Skypiea, striking blasphemers down with El Thor lightning from miles away.'
      },
      {
        arc: 'Skypiea (Endless Vearth & Blue Sea SBS Assessment)',
        saga: 'Sky Island Saga',
        chapter: 300,
        episode: 195,
        bounty: 500000000,
        bountyFormatted: '฿500,000,000+ (Marine Assessment)',
        title: 'Catastrophic Natural Disaster Threat',
        reason: 'Possesses Logia Goro Goro no Mi with 200,000,000-volt output and city-level vaporization (Raigo).',
        keyIncident: 'Eiichiro Oda confirmed in SBS Vol. 43 that if Enel descended to the Blue Sea, Marine Headquarters would issue a bounty exceeding ฿500,000,000.'
      },
      {
        arc: 'Fairy Vearth (Moon Space Expedition)',
        saga: 'Great Space Operations',
        chapter: 470,
        episode: 320,
        bounty: 500000000,
        bountyFormatted: '฿500,000,000 (Exiled to Moon)',
        title: 'Lord of the Moon & Automata Commander',
        reason: 'Sailed the golden ark Maxim into outer space, revived the ancient robotic Automata, and defeated Space Pirates on the Moon.',
        keyIncident: 'Discovered the ancient Winged People ruins of Bilka on the Moon, establishing his cosmic sovereign kingdom.'
      }
    ]
  },
  eneru: {
    id: 'eneru',
    name: 'God Enel (Eneru)',
    japaneseName: '神・エネル (Eneru)',
    epithet: 'God of Skypiea • Master of the Rumble-Rumble Fruit',
    crewName: "God's Army & Priests of Skypiea",
    photoUrl: '/characters/enel.jpg',
    initialBounty: 0,
    currentBounty: 500000000,
    totalIncreases: 2,
    growthMultiplier: 'Uncharted Sky Threat (฿0 → ฿500M+ Oda SBS)',
    milestones: [
      {
        arc: 'Birka Cataclysm & Upper Yard Takeover',
        saga: 'Sky Island Prologue',
        chapter: 279,
        episode: 182,
        bounty: 0,
        bountyFormatted: '฿0 (Unknown to Marines)',
        title: 'Divine Tyrant of the White Sea',
        reason: 'Annihilated his native sky island Birka and descended upon Skypiea, usurping Gan Fall as God of Upper Yard.',
        keyIncident: 'Enforced universal Observation Haki (Mantra) across Skypiea, striking blasphemers down with El Thor lightning from miles away.'
      },
      {
        arc: 'Skypiea (Endless Vearth & Blue Sea SBS Assessment)',
        saga: 'Sky Island Saga',
        chapter: 300,
        episode: 195,
        bounty: 500000000,
        bountyFormatted: '฿500,000,000+ (Marine Assessment)',
        title: 'Catastrophic Natural Disaster Threat',
        reason: 'Possesses Logia Goro Goro no Mi with 200,000,000-volt output and city-level vaporization (Raigo).',
        keyIncident: 'Eiichiro Oda confirmed in SBS Vol. 43 that if Enel descended to the Blue Sea, Marine Headquarters would issue a bounty exceeding ฿500,000,000.'
      },
      {
        arc: 'Fairy Vearth (Moon Space Expedition)',
        saga: 'Great Space Operations',
        chapter: 470,
        episode: 320,
        bounty: 500000000,
        bountyFormatted: '฿500,000,000 (Exiled to Moon)',
        title: 'Lord of the Moon & Automata Commander',
        reason: 'Sailed the golden ark Maxim into outer space, revived the ancient robotic Automata, and defeated Space Pirates on the Moon.',
        keyIncident: 'Discovered the ancient Winged People ruins of Bilka on the Moon, establishing his cosmic sovereign kingdom.'
      }
    ]
  },
  bellamy: {
    id: 'bellamy',
    name: 'Bellamy the Hyena',
    japaneseName: 'ベラミー (Beramī)',
    epithet: 'The Hyena • Springman',
    crewName: 'Bellamy Pirates (Affiliated with Doflamingo)',
    photoUrl: '/characters/bellamy.jpg',
    initialBounty: 55000000,
    currentBounty: 195000000,
    totalIncreases: 2,
    growthMultiplier: '3.5x Growth (฿55M → ฿195M)',
    milestones: [
      {
        arc: 'Jaya (Mock Town)',
        saga: 'Sky Island Saga',
        chapter: 222,
        episode: 146,
        bounty: 55000000,
        bountyFormatted: '฿55,000,000',
        title: 'Rookie of the New Age',
        reason: 'Mocked dreams and pirates believing in the City of Gold; brutalized Mont Blanc Cricket.',
        keyIncident: 'Knocked out in a single legendary punch by Monkey D. Luffy, leaving his face indented in the Mock Town stone street.'
      },
      {
        arc: 'Dressrosa (Corrida Colosseum & Final Leap)',
        saga: 'Dressrosa Saga',
        chapter: 706,
        episode: 635,
        bounty: 195000000,
        bountyFormatted: '฿195,000,000',
        title: 'Bullet of Dressrosa',
        reason: 'Traveled to Skypiea, survived the New World, and earned a spot in the Corrida Colosseum tournament.',
        keyIncident: 'Executed his final Spring Hopper against Luffy out of tragic loyalty to Doflamingo; took Luffy’s Vivre Card and retired to become a dyer.'
      }
    ]
  },
  caribou: {
    id: 'caribou',
    name: 'Wet-Haired Caribou',
    japaneseName: '濡れ髪のカリブー',
    epithet: 'Wet-Haired • Rookie Supernova',
    crewName: 'Caribou Pirates',
    photoUrl: '/characters/caribou.jpg',
    initialBounty: 210000000,
    currentBounty: 210000000,
    totalIncreases: 1,
    growthMultiplier: 'Supernova Rookie (฿210M)',
    milestones: [
      {
        arc: 'Return to Sabaody & Fishman Island',
        saga: 'Fishman Island Saga',
        chapter: 600,
        episode: 519,
        bounty: 210000000,
        bountyFormatted: '฿210,000,000',
        title: 'Marine Burying Supernova',
        reason: 'Gained infamy across the seas by murdering captured Marines and burying them alive.',
        keyIncident: 'Used Logia Numa Numa no Mi (Swamp-Swamp Fruit) to infiltrate the Ryugu Kingdom and attempted to kidnap Princess Shirahoshi (Ancient Weapon Poseidon).'
      },
      {
        arc: 'Wano Country (Udon Prison & Ancient Weapons Intel)',
        saga: 'Wano Country Saga',
        chapter: 928,
        episode: 921,
        bounty: 210000000,
        bountyFormatted: '฿210,000,000',
        title: 'Keeper of Ancient Weapon Secrets',
        reason: 'Allied with Luffy inside Udon Prisoner Mine and provided endless food storage with swamp power.',
        keyIncident: 'Learned the secrets of both Poseidon and Pluton beneath Mt. Fuji; now seeking to disclose them to a certain person (Blackbeard).'
      }
    ]
  },
  bartolomeo: {
    id: 'bartolomeo',
    name: 'Bartolomeo the Cannibal',
    japaneseName: 'バルトロメオ (Barutoromeo)',
    epithet: 'The Cannibal • 2nd Ship Commander of Straw Hat Grand Fleet',
    crewName: 'Barto Club (Straw Hat Grand Fleet)',
    photoUrl: '/characters/bartolomeo.jpg',
    initialBounty: 150000000,
    currentBounty: 200000000,
    totalIncreases: 2,
    growthMultiplier: '1.33x Growth (฿150M → ฿200M)',
    milestones: [
      {
        arc: 'Dressrosa (Corrida Colosseum Block B)',
        saga: 'Dressrosa Saga',
        chapter: 705,
        episode: 634,
        bounty: 150000000,
        bountyFormatted: '฿150,000,000',
        title: 'Most Despised Super Rookie',
        reason: 'Ranked #1 most hated pirate by civilians for his public disrespect, mocking spectators, and undefeated barrier.',
        keyIncident: 'Won Corrida Colosseum Block B using Barrier-Barrier Fruit; revealed to be Luffy and the Straw Hats’ biggest fanatic.'
      },
      {
        arc: 'Dressrosa Aftermath & Grand Fleet Formation',
        saga: 'Dressrosa Saga',
        chapter: 801,
        episode: 746,
        bounty: 200000000,
        bountyFormatted: '฿200,000,000',
        title: 'Straw Hat Grand Fleet 2nd Commander',
        reason: 'Protected Robin and Rebecca against Gladius and formed the Straw Hat Grand Fleet with 56 crewmates aboard the Going Luffy-senpai.',
        keyIncident: 'Burned Emperor Shanks’ pirate flag on a Red Hair protectorate island, distributing Straw Hat merchandise.'
      }
    ]
  },
  cavendish: {
    id: 'cavendish',
    name: 'Cavendish of the White Horse',
    japaneseName: 'キャベンディッシュ (Kyabendisshu)',
    epithet: 'Pirate Prince • Hakuba • 1st Ship Commander',
    crewName: 'Beautiful Pirates (Straw Hat Grand Fleet)',
    photoUrl: '/characters/cavendish.jpg',
    initialBounty: 280000000,
    currentBounty: 330000000,
    totalIncreases: 2,
    growthMultiplier: '1.18x Growth (฿280M → ฿330M)',
    milestones: [
      {
        arc: 'Pre-Timeskip Supernova Sensationalist',
        saga: 'Pre-Timeskip Grand Line',
        chapter: 704,
        episode: 634,
        bounty: 280000000,
        bountyFormatted: '฿280,000,000',
        title: 'The Pirate Prince of the Bourgeois Kingdom',
        reason: 'Exiled from his royal kingdom for being too handsome; stormed the Grand Line with the Meito Durandal sword.',
        keyIncident: 'Infuriated when the "Worst Generation" stolen all newspaper headlines from him during the Summit War.'
      },
      {
        arc: 'Dressrosa (Dellinger Sliced & Grand Fleet 1st Division)',
        saga: 'Dressrosa Saga',
        chapter: 801,
        episode: 746,
        bounty: 330000000,
        bountyFormatted: '฿330,000,000',
        title: 'First Division Commander of Grand Fleet',
        reason: 'Awakened his deadly alter ego Hakuba to slice Dellinger in a single gust of wind; pledged allegiance to Luffy.',
        keyIncident: 'Swore the Grand Fleet Sakazuki cup, commanding 75 beautiful pirates under the Straw Hat banner.'
      }
    ]
  }
};

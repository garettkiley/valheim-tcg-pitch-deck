window.VALHEIM_DATA = {
 "meta": {
  "ip": "Valheim",
  "game_title": "Valheim: Tenth World TCG",
  "title": "Trial of the Forsaken",
  "set_code": "TOF",
  "base_cards": 120,
  "rarity_breakdown": "48 Common · 36 Uncommon · 24 Rare · 12 Mythic",
  "collector_tiers": 4,
  "match_length": "15 to 20 min",
  "deck_size": "50-card Main Deck + 1 Viking Avatar"
 },
 "ladder": [
  {
   "tier": "Tier 01",
   "name": "Standard",
   "note": "Clean standardized print-ready frame with carved birch-and-iron Norse border."
  },
  {
   "tier": "Tier 02",
   "name": "Rainbow Holo Foil",
   "note": "Prismatic rainbow foil with refraction lines and diagonal spectral sparkle, 1 guaranteed per booster pack."
  },
  {
   "tier": "Tier 03",
   "name": "Borderless Full Art",
   "note": "Edge-to-edge official art with floating badges and a dark glass rules panel."
  },
  {
   "tier": "Tier 04 Chase",
   "name": "24K Gold Serialized",
   "note": "Full art gleaming 24K gold foil with an embossed 001/100 serial, numbered to 100."
  },
  {
   "tier": "Tier 04 Chase",
   "name": "Vegvisir Runestone Etched",
   "note": "Full art carved runestone with a glowing Vegvisir compass and silver and cyan foil."
  },
  {
   "tier": "Tier 04 Chase",
   "name": "Video Game Alt Art",
   "note": "Full art official in-game Valheim capture with an in-game alt art frame."
  }
 ],
 "phases": [
  {
   "step": "01",
   "turn": "BIOME 1 · MEADOWS (COMFORT 2)",
   "biomeLevel": 1,
   "comfortPips": 2,
   "staminaLabel": "2 / 7 Stamina · Campfire & Food Bar",
   "heroLabel": "Viking: Bronze Vanguard (20 HP)",
   "zones": {
    "hearth": {
     "cls": "active",
     "status": "Campfire (+1 Comfort) · Queens Jam in 3-Slot Food Bar"
    },
    "field": {
     "cls": "active",
     "status": "Hugin (2/3 · Sail) tutoring Vegvisir runestone"
    },
    "boss": {
     "cls": "",
     "status": "Sacrificial Stones: 0 / 3 Forsaken Trophies hung"
    }
   },
   "cap": "Step 01 (Build & Feast): Zero dead land draws. Build a Campfire to raise Comfort, summon Hugin to find a Vegvisir, and slot Queens Jam into your 3-Slot Food Bar."
  },
  {
   "step": "02",
   "turn": "BIOME 2 · BLACK FOREST (COMFORT 4)",
   "biomeLevel": 2,
   "comfortPips": 4,
   "staminaLabel": "4 / 7 Stamina · Forge Online",
   "heroLabel": "Bronze Atgeir Forged (+3 PWR · Stagger Sweep)",
   "zones": {
    "hearth": {
     "cls": "claimed",
     "status": "Forge (+2 Comfort) discounting Bronze Atgeir & Banded Shield"
    },
    "field": {
     "cls": "active",
     "status": "Troll (5 PWR / 6 HP) & Karve granting Sail evasion"
    },
    "boss": {
     "cls": "contested",
     "status": "Eikthyr (5 PWR / 8 HP) summoned at Forsaken Altar!"
    }
   },
   "cap": "Step 02 (Forge & Sail): Fire up your Forge to discount Bronze Atgeir, launch a Karve for Sail evasion, and challenge Eikthyr for your first Forsaken Trophy."
  },
  {
   "step": "03",
   "turn": "BIOME 3 · SWAMP & OCEAN RAID (COMFORT 6)",
   "biomeLevel": 3,
   "comfortPips": 6,
   "staminaLabel": "6 / 7 Stamina · Full 3-Slot Food Bar",
   "heroLabel": "2 / 3 Trophies Hung on Sacrificial Stones",
   "zones": {
    "hearth": {
     "cls": "claimed",
     "status": "3-Slot Food Bar: Queens Jam + Deer Stew + Serpent Stew"
    },
    "field": {
     "cls": "contested",
     "status": "Longship (+2 Comfort) & Draugr Elite pushing the raid"
    },
    "boss": {
     "cls": "claimed",
     "status": "Eikthyr & The Elder Forsaken Powers active (-1 Raid cost & +1 Comfort)"
    }
   },
   "cap": "Step 03 (Forsaken Powers Online): Hang defeated Boss Trophies on the Sacrificial Stones to unlock permanent canonical Forsaken Powers."
  },
  {
   "step": "04",
   "turn": "BIOME 4 · MOUNTAIN PEAK CLIMAX (COMFORT 7)",
   "biomeLevel": 4,
   "comfortPips": 7,
   "staminaLabel": "7 / 7 Stamina · Rested Bonus Active",
   "heroLabel": "Moder (7 PWR / 10 HP) · Permanent Tailwind",
   "zones": {
    "hearth": {
     "cls": "claimed",
     "status": "Rested + Frostner equipped for lethal Mountain push"
    },
    "field": {
     "cls": "claimed",
     "status": "Moder's Tailwind grants Sail to your entire warband"
    },
    "boss": {
     "cls": "claimed",
     "status": "Hang 3rd Trophy on Sacrificial Stones OR drop rival Viking to 0 HP!"
    }
   },
   "cap": "Step 04 (Sacrificial Stones Victory): Win by reducing the opposing Viking to 0 Health or hanging your 3rd Forsaken Boss Trophy on the Sacrificial Stones."
  }
 ],
 "cards": [
  {
   "slug": "troll",
   "name": "Troll",
   "tier": "Tier 01 · Standard",
   "fx": "normal",
   "role": "Black Forest · Creature",
   "rarity": "Rare · TOF 044/120",
   "cost": "4 Stamina",
   "left": "5 PWR",
   "right": "6 HP",
   "biome": "Black Forest",
   "trigTitle": "Log Smash",
   "text": "Log Smash: Deals +2 bonus damage when attacking an opposing Structure.",
   "lore": "Black Forest heavy hitter built to punish opposing Structures. Art: Official Iron Gate screenshot (valheim-shot-troll.jpg)."
  },
  {
   "slug": "queens-jam",
   "name": "Queens Jam",
   "tier": "Tier 01 · Standard",
   "fx": "normal",
   "role": "Meadows · Food",
   "rarity": "Common · TOF 094/120",
   "cost": "1 Stamina",
   "left": "+1 Stamina",
   "right": "+2 MAX HP",
   "biome": "Meadows",
   "trigTitle": "Feast",
   "text": "Feast: Slot into 1 of your 3 Food Bar spaces. Your Viking gains +2 max Health and +1 bonus Stamina every Dawn.",
   "lore": "Beloved early-game Valheim food translating survival cooking directly into steady Stamina. Art: Official Iron Gate illustration (valheim-art-feast.jpg)."
  },
  {
   "slug": "vanguard",
   "name": "Viking: Bronze Vanguard",
   "tier": "Tier 02 · Rainbow Holo Foil",
   "fx": "holo",
   "role": "Meadows · Viking Avatar",
   "rarity": "Mythic · TOF 001/120",
   "cost": "Viking Avatar",
   "left": "2 Comfort",
   "right": "20 HP",
   "biome": "Meadows",
   "trigTitle": "Forge Mastery & Shieldwall",
   "text": "Passive: Your first Forge play each turn costs 1 less Stamina. Active (2 Stamina, Exhaust): Give a friendly unit +0/+2 until end of turn.",
   "lore": "Starter Viking Avatar anchoring Meadows & Forge decks, shown with the warband from the official Valheim Comics in a full prismatic rainbow holo foil. Art: Official Valheim Comics, page 1 warband panel (vhcomic1.png)."
  },
  {
   "slug": "longship",
   "name": "Longship",
   "tier": "Tier 02 · Rainbow Holo Foil",
   "fx": "holo",
   "role": "Swamp · Structure: Ship",
   "rarity": "Mythic · TOF 059/120",
   "cost": "5 Stamina",
   "left": "2 Comfort",
   "right": "SHIP Type",
   "biome": "Swamp",
   "trigTitle": "Ocean Raider",
   "text": "Comfort 2. All your units gain Sail and +1 PWR while attacking across the Ocean.",
   "lore": "Mythic ship Structure that powers the Black Forest & Fjord Sail plan, finished in rainbow holo foil. Art: Official Iron Gate press-kit illustration (valheim-art-longship-ocean.jpg)."
  },
  {
   "slug": "berserker-fury",
   "name": "Berserker Fury",
   "tier": "Tier 03 · Borderless Full Art",
   "fx": "fullart",
   "role": "Ashlands · Action: Battle Cry",
   "rarity": "Rare · TOF 087/120",
   "cost": "3 Stamina",
   "left": "+3 PWR",
   "right": "1 Turn",
   "biome": "Ashlands",
   "trigTitle": "Battle Cry",
   "text": "Battle Cry: Your Viking gains +3 PWR and cannot be Staggered until end of turn. If a Forsaken Trophy hangs on your Sacrificial Stones, draw 1 card.",
   "lore": "Comic-native Action drawn from Grom's last battle in the official Valheim Comics, printed edge to edge with floating badges. Art: Official Valheim Comics, page 2 berserker panel (vhcomic2.png)."
  },
  {
   "slug": "bjorn",
   "name": "Bjorn",
   "tier": "Tier 03 · Borderless Full Art",
   "fx": "fullart",
   "role": "Black Forest · Creature",
   "rarity": "Rare · TOF 041/120",
   "cost": "4 Stamina",
   "left": "5 PWR",
   "right": "7 HP",
   "biome": "Black Forest",
   "trigTitle": "Mauling Charge",
   "text": "Mauling Charge: Attack: Stagger 1 defending unit. Hibernate: At Dusk, if Bjorn did not attack this turn, restore 2 HP.",
   "lore": "Black Forest bear brawler printed as a borderless full art with a dark glass rules panel. Art: Official Iron Gate illustration (valheim-art-bear.jpg)."
  },
  {
   "slug": "grom",
   "name": "Grom, Son of Hask",
   "tier": "Tier 04 · 24K Gold Serialized Chase",
   "fx": "gold24",
   "role": "Ashlands · Viking Avatar",
   "rarity": "Serialized 001/100 · TOF 120/120",
   "cost": "Viking Avatar",
   "left": "3 Comfort",
   "right": "22 HP",
   "biome": "Ashlands",
   "trigTitle": "Promised Valhalla",
   "text": "Promised Valhalla: While 2 or more Forsaken Trophies hang on your Sacrificial Stones, your Raid attacks cost 1 less Stamina. Active (3 Stamina, Exhaust): Ready 1 friendly unit.",
   "lore": "Flagship chase: the Valheim Comics hero as a full art 24K gold foil card, individually numbered 001/100 to 100/100. Art: Official Valheim Comics key art (valheim.com/comicbook hero)."
  },
  {
   "slug": "sacrificial-stones",
   "name": "The Sacrificial Stones",
   "tier": "Tier 04 · Vegvisir Runestone Chase",
   "fx": "vegvisir",
   "role": "Meadows · Structure: Altar",
   "rarity": "Mythic · TOF 100/120",
   "cost": "3 Stamina",
   "left": "1 Comfort",
   "right": "3 Trophies",
   "biome": "Meadows",
   "trigTitle": "Trophy Win Condition",
   "text": "Hang defeated Forsaken Trophies here. Each hung Trophy unlocks its Forsaken Power. When 3 Trophies hang on The Sacrificial Stones, you win the game.",
   "lore": "Signature Valheim chase: the win condition itself, etched in carved runestone with a glowing Vegvisir compass and silver and cyan foil. Art: Official Valheim Comics, page 3 lightning monolith panel (vhcomic3.png)."
  },
  {
   "slug": "stone-golem",
   "name": "Stone Golem",
   "tier": "Tier 04 · Video Game Alt Art Chase",
   "fx": "gamealt",
   "role": "Mountain · Creature",
   "rarity": "Mythic · TOF 067/120",
   "cost": "5 Stamina",
   "left": "6 PWR",
   "right": "9 HP",
   "biome": "Mountain",
   "trigTitle": "Avalanche Fists",
   "text": "Avalanche Fists: Attack: Deal 1 damage to each defending unit. Stoneform: Piercing weapons deal no damage to Stone Golem.",
   "lore": "Video Game Alt Art chase: an official in-game Valheim capture framed as a full art card for players who know the Mountain by heart. Art: Official Valheim Steam store screenshot (steam_07.jpg, in-game capture)."
  }
 ]
};

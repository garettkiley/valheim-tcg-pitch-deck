window.VALHEIM_DATA = {
 "meta": {
  "ip": "Valheim",
  "game_title": "Valheim: The Trading Card Game",
  "title": "Trial of the Forsaken",
  "set_code": "TOF",
  "base_cards": 120,
  "rarity_breakdown": "48 Common · 36 Uncommon · 24 Rare · 12 Mythic",
  "collector_tiers": 6,
  "match_length": "15 to 20 min",
  "deck_size": "50-card Main Deck + 1 Viking Avatar"
 },
 "ladder": [
  {
   "tier": "Tier 01",
   "name": "Standard",
   "note": "Official Valheim comic art in a clean Norse frame."
  },
  {
   "tier": "Tier 02",
   "name": "Rainbow Holo Foil",
   "note": "Prismatic rainbow foil, one of the possible cards in every booster's guaranteed Foil or Collector Tier slot."
  },
  {
   "tier": "Tier 03",
   "name": "Borderless Full Art",
   "note": "Edge-to-edge comic art with floating stat badges."
  },
  {
   "tier": "Tier 04 Chase",
   "name": "Vegvisir Runestone Chase",
   "note": "Carved runestone art with a glowing Vegvisir compass."
  },
  {
   "tier": "Tier 05 Chase",
   "name": "Video Game Alt Art Chase",
   "note": "Official in-game capture of Valheim's low-poly style."
  },
  {
   "tier": "Tier 06 Chase",
   "name": "Valhalla Runic Gold Serialized",
   "note": "Full-art 24K gold foil, numbered 001/100."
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
   "cap": "Step 01 (Build & Feast): Zero dead land draws. Build a Campfire to raise Comfort, summon Hugin to find a Vegvisir, and tuck Queens Jam under your Avatar."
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
     "status": "Eikthyr (5 PWR / 8 HP) summoned at a Boss Altar!"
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
     "status": "Eikthyr & The Elder Forsaken Powers active (-1 Raid cost, minimum 1 Stamina, & +1 Comfort)"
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
   "slug": "crypt-warband",
   "name": "Burial Chamber Warband",
   "tier": "Tier 01 · Standard",
   "fx": "normal",
   "role": "Black Forest · Creature",
   "rarity": "Rare · TOF 044/120",
   "cost": "4 Stamina",
   "left": "5 PWR",
   "right": "6 HP",
   "biome": "Black Forest",
   "trigTitle": "Shieldwall March",
   "text": "Shieldwall March: When Burial Chamber Warband attacks a Structure, your other Vikings gain +1 PWR until end of turn.",
   "lore": "Four Viking raiders marching into a Black Forest Burial Chamber, straight from the official Valheim comic book. Art: Official Valheim Comic Book #1 interior splash (Iron Gate / GUNGNIR Books, art by Scott Oakley)."
  },
  {
   "slug": "stagbreaker-rider",
   "name": "The Stagbreaker Rider",
   "tier": "Tier 02 · Rainbow Holo Foil",
   "fx": "holo",
   "role": "Black Forest · Creature",
   "rarity": "Mythic · TOF 059/120",
   "cost": "5 Stamina",
   "left": "6 PWR",
   "right": "6 HP",
   "biome": "Black Forest",
   "trigTitle": "Stagbreaker Slam",
   "text": "Stagbreaker Slam: When The Stagbreaker Rider enters play, deal 2 damage to all opposing Creatures and Stagger 1 defending unit.",
   "lore": "Comic-series tie-in: the bear-pelt rider from Drew Moss's official Valheim #1 cover, finished in prismatic rainbow holo foil. Art: Official Valheim Comic Book #1 cover art (Iron Gate Studio / GUNGNIR Books / MOOD Publishing, art by Drew Moss)."
  },
  {
   "slug": "berserker-fury",
   "name": "Berserker Fury",
   "tier": "Tier 03 · Borderless Full Art",
   "fx": "fullart",
   "role": "Mountain · Action: Battle Cry",
   "rarity": "Rare · TOF 087/120",
   "cost": "3 Stamina",
   "left": "+3 PWR",
   "right": "1 Turn",
   "biome": "Mountain",
   "trigTitle": "Battle Cry",
   "text": "Battle Cry: Your Viking gains +3 PWR and cannot be Staggered until end of turn. If a Forsaken Trophy hangs on your Sacrificial Stones, draw 1 card.",
   "lore": "Borderless Full Art Battle Cry from the official Valheim comic book, printed edge to edge. Art: Official Valheim Comic Book #1 interior page (Iron Gate Studio / GUNGNIR Books, art by Scott Oakley)."
  },
  {
   "slug": "sacrificial-stones",
   "name": "Vegvisir Runestone",
   "tier": "Tier 04 · Vegvisir Runestone Chase",
   "fx": "vegvisir",
   "role": "Meadows · Structure: Runestone",
   "rarity": "Mythic · TOF 100/120",
   "cost": "3 Stamina",
   "left": "1 Comfort",
   "right": "1 Boss",
   "biome": "Meadows",
   "trigTitle": "Summon a Forsaken Boss",
   "text": "Vegvisir: When you build this Runestone, summon the next Forsaken Boss at a Boss Altar. Defeat it in Raid to hang its Trophy.",
   "lore": "Vegvisir Runestone chase: a buildable runestone that calls the next Forsaken Boss to a Boss Altar, etched with a glowing Vegvisir compass. Art: Official Valheim Comics monolith panel (Iron Gate Studio)."
  },
  {
   "slug": "stone-golem",
   "name": "Stone Golem",
   "tier": "Tier 05 · Video Game Alt Art Chase",
   "fx": "gamealt",
   "role": "Mountain · Creature",
   "rarity": "Mythic · TOF 067/120",
   "cost": "5 Stamina",
   "left": "6 PWR",
   "right": "9 HP",
   "biome": "Mountain",
   "trigTitle": "Avalanche Fists",
   "text": "Avalanche Fists: Attack: Deal 1 damage to each defending unit. Stoneform: This creature takes 1 less damage from attacks.",
   "lore": "Video Game Alt Art chase: the official Mountain Stone Golem, a towering boulder construct. Art: Official Valheim Steam screenshot of the Mountain Stone Golem beneath the aurora (Iron Gate Studio)."
  },
  {
   "slug": "grom",
   "name": "Berserker",
   "tier": "Tier 06 · Valhalla Runic Gold Serialized",
   "fx": "gold24",
   "role": "Mountain · Viking Avatar",
   "rarity": "Serialized · TOF 120/120",
   "cost": "Viking Avatar",
   "left": "3 Comfort",
   "right": "22 HP",
   "biome": "Mountain",
   "trigTitle": "For Valhalla",
   "text": "For Valhalla: While 2 or more Forsaken Trophies hang on your Sacrificial Stones, your Raid attacks cost 1 less Stamina (minimum 1 Stamina). Active (3 Stamina, Exhaust): Ready 1 friendly unit.",
   "lore": "Flagship serialized chase: a Mountain Berserker Viking Avatar in gleaming 24K Valhalla Runic Gold foil, with one serialized 001/100 stamp. Art: Official Valheim Comic Book #1 interior splash (Iron Gate Studio / GUNGNIR Books, art by Scott Oakley)."
  }
 ]
};

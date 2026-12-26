window.VALHEIM_DATA = {
 "meta": {
  "ip": "Valheim",
  "game_title": "Valheim: Tenth World TCG",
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
   "name": "Normal",
   "note": "Framed base printing with carved birch-and-iron Norse border."
  },
  {
   "tier": "Tier 02",
   "name": "Holo Foil",
   "note": "Full-surface Nordic rainbow foil sheen, 1 guaranteed per booster pack."
  },
  {
   "tier": "Tier 03",
   "name": "Borderless Full Art",
   "note": "Full-bleed painterly Viking illustration with floating metallic stat badges."
  },
  {
   "tier": "Tier 04",
   "name": "Vegvisir Runestone Chase",
   "note": "Carved stone frame with glowing red-and-cyan Vegvisir runic foil inlays."
  },
  {
   "tier": "Tier 05",
   "name": "Saga Woodcut Variant",
   "note": "High-contrast Nordic woodblock ink art on parchment-textured collector stock."
  },
  {
   "tier": "Tier 06",
   "name": "Serialized /100 Odin's Gold",
   "note": "Individually numbered 001/100 to 100/100 gilded gold-foil chase cards."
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
   "slug": "vanguard",
   "name": "Viking: Bronze Vanguard",
   "tier": "Tier 03 · Borderless Full Art",
   "role": "Meadows · Viking Avatar",
   "rarity": "Mythic · TOF 001/120",
   "cost": "Viking Avatar",
   "left": "2 Comfort",
   "right": "20 HP",
   "biome": "Meadows",
   "trigTitle": "Forge Mastery & Shieldwall",
   "text": "Passive: Your first Forge play each turn costs 1 less Stamina. Active (2 Stamina, Exhaust): Give a friendly unit +0/+2 until end of turn.",
   "lore": "Starter Viking Avatar anchoring Meadows & Forge midrange decks, built around Bronze Atgeir and Banded Shield."
  },
  {
   "slug": "eikthyr",
   "name": "Eikthyr",
   "tier": "Tier 04 · Vegvisir Runestone Chase",
   "role": "Meadows · Forsaken Boss",
   "rarity": "Mythic · TOF 109/120",
   "cost": "5 Stamina",
   "left": "5 PWR",
   "right": "8 HP",
   "biome": "Meadows",
   "trigTitle": "Hooves of Thunder & Forsaken Power",
   "text": "Hooves of Thunder: Attack: Deal 2 lightning damage to 1 defending unit. Forsaken Power: Hanging Eikthyr's Trophy on the Sacrificial Stones reduces your first Raid attack cost each turn by 1 Stamina.",
   "lore": "Valheim's iconic first Forsaken Boss rendered in a glowing Vegvisir Runestone Chase frame."
  },
  {
   "slug": "the-elder",
   "name": "The Elder",
   "tier": "Tier 05 · Saga Woodcut Variant",
   "role": "Black Forest · Forsaken Boss",
   "rarity": "Mythic · TOF 110/120",
   "cost": "6 Stamina",
   "left": "6 PWR",
   "right": "10 HP",
   "biome": "Black Forest",
   "trigTitle": "King-in-the-Wood & Forsaken Power",
   "text": "Entry: Summon two 2/1 Root tokens. Forsaken Power: Hanging The Elder's Trophy on the Sacrificial Stones grants +1 Comfort and restores 1 HP each Dawn.",
   "lore": "Towering Black Forest guardian rendered in stark Nordic woodcut ink with gold leaf accents."
  },
  {
   "slug": "bonemass",
   "name": "Bonemass",
   "tier": "Tier 03 · Borderless Full Art",
   "role": "Swamp · Forsaken Boss",
   "rarity": "Mythic · TOF 111/120",
   "cost": "6 Stamina",
   "left": "5 PWR",
   "right": "12 HP",
   "biome": "Swamp",
   "trigTitle": "Living Ossuary",
   "text": "Living Ossuary: Reduces incoming non-blunt weapon damage by 1. Forsaken Power: Hanging Bonemass's Trophy reduces all physical combat damage to your Viking by 1 each turn.",
   "lore": "Swamp Forsaken Boss. In the launch set design, blunt weapons like Frostner deal bonus damage to Swamp bosses such as Bonemass."
  },
  {
   "slug": "moder",
   "name": "Moder",
   "tier": "Tier 06 · Serialized /100 Odin's Gold",
   "role": "Mountain · Forsaken Boss",
   "rarity": "Serialized 001/100 · TOF 112/120",
   "cost": "7 Stamina",
   "left": "7 PWR",
   "right": "10 HP",
   "biome": "Mountain",
   "trigTitle": "Frost Breath & Tailwind Forsaken Power",
   "text": "Sail (Flight). Frost Breath: Attack: Exhaust 1 opposing blocker and deal 2 frost damage. Forsaken Power: Permanent tailwind, all friendly units gain Sail during your Raid Step.",
   "lore": "Gilded serialized chase of the Mountain dragon boss, individually numbered out of 100."
  },
  {
   "slug": "longship",
   "name": "Longship",
   "tier": "Tier 02 · Holo Foil",
   "role": "Swamp · Structure: Ship",
   "rarity": "Mythic · TOF 059/120",
   "cost": "5 Stamina",
   "left": "2 Comfort",
   "right": "SHIP Type",
   "biome": "Swamp",
   "trigTitle": "Comfort 2. All your units gain Sail and +1 PWR while attacking across the Ocean.",
   "text": "Comfort 2. All your units gain Sail and +1 PWR while attacking across the Ocean.",
   "lore": "Mythic ship Structure that powers the Black Forest & Fjord Sail plan. Art: official Iron Gate illustration."
  },
  {
   "slug": "troll",
   "name": "Troll",
   "tier": "Tier 01 · Normal",
   "role": "Black Forest · Creature",
   "rarity": "Rare · TOF 044/120",
   "cost": "4 Stamina",
   "left": "5 PWR",
   "right": "6 HP",
   "biome": "Black Forest",
   "trigTitle": "Log Smash",
   "text": "Log Smash: Deals +2 bonus damage when attacking an opposing Structure.",
   "lore": "Black Forest heavy hitter built to punish opposing Structures. Art: official Iron Gate screenshot."
  },
  {
   "slug": "queens-jam",
   "name": "Queens Jam",
   "tier": "Tier 01 · Normal",
   "role": "Meadows · Food",
   "rarity": "Common · TOF 094/120",
   "cost": "1 Stamina",
   "left": "+1 Stamina",
   "right": "+2 MAX HP",
   "biome": "Meadows",
   "trigTitle": "Feast",
   "text": "Feast: Slot into 1 of your 3 Food Bar spaces. Your Viking gains +2 max Health and +1 bonus Stamina every Dawn.",
   "lore": "Beloved early-game Valheim food translating survival cooking directly into zero-mana-screw Stamina. Art: official Iron Gate illustration."
  }
 ]
};

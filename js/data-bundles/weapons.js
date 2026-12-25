/* AUTO-GENERATED data bundle: weapons */
/* --- js/data/weapons/equipment/ballistic-shield.js --- */
window.WEAPON_BALLISTIC_SHIELD = [
  {
    name: "Ballistic Shield",
    category: "Equipment",
    description: "Shield that can block bullets",
    obtaining: "Police Level 2",
    requirement: "Police LVL 10",
    price: { buy: 10000, reBuy: 3500, sell: 1050 }
  }
];


/* --- js/data/weapons/explosives/c4.js --- */
window.WEAPON_C4 = [
  {
    name: "C4",
    category: "Explosives",
    description: "Explosive used for destroying vault doors",
    price: { buy: 3000, reBuy: 250, sell: 75 },
    stats: { ammo: "1/10", ammoPrice: "$250 for 1", damage: "35", firerate: 0, reload: 0, accuracy: "0" }
  }
];


/* --- js/data/weapons/explosives/flashbang.js --- */
window.WEAPON_FLASHBANG = [
  {
    name: "Flashbang",
    category: "Explosives",
    description: "A throwable grenade that creates a bright flash of light and a loud noise, temporarily blinding and deafening anyone nearby.",
    obtaining: "Police Level 3",
    requirement: "Police LVL 20",
    price: { buy: 50000, reBuy: 1500, sell: 450 },
    stats: { ammo: "1/2", ammoPrice: "1500 for 1", damage: "Head-0/Torso-0/Limbs-0", firerate: 0, reload: 0, accuracy: "0" }
  }
];


/* --- js/data/weapons/explosives/grenade-launcher.js --- */
window.WEAPON_GRENADE_LAUNCHER = [
  {
    name: "Grenade Launcher",
    category: "Explosives",
    description: "A grenade launcher that shoots grenades",
    obtaining: "Police Level 4",
    requirement: "Police LVL 30",
    price: { buy: 1200000, reBuy: 8000, sell: 2400 },
    stats: { ammo: "1/8", ammoPrice: "Can't buy ammo", damage: "80", firerate: 13, reload: 4.5, accuracy: "±12.20m @ 200m" }
  }
];


/* --- js/data/weapons/explosives/m67.js --- */
window.WEAPON_M67 = [
  {
    name: "M67",
    category: "Explosives",
    description: "A throwable grenade that explodes after a few seconds",
    price: { buy: 50000, reBuy: 1500, sell: 450 },
    stats: { ammo: "1/3", ammoPrice: "$1500 for 1", damage: "Head-100/Torso-100/Limbs-100", firerate: 0, reload: 0, accuracy: "0" }
  }
];


/* --- js/data/weapons/explosives/rpg-7.js --- */
window.WEAPON_RPG_7 = [
  {
    name: "RPG-7",
    category: "Explosives",
    description: "A rocket launcher that shoots rockets",
    price: { buy: 725000, reBuy: 10000, sell: 3000 },
    stats: { ammo: "1/6", ammoPrice: "$1000 for 1", damage: "80", firerate: 8, reload: 7, accuracy: "±12.20m @ 200m" }
  }
];


/* --- js/data/weapons/golden/golden-ak-47.js --- */
window.WEAPON_GOLDEN_AK_47 = [
  {
    name: "Golden AK-47",
    category: "Golden",
    description: "Now in gold form",
    obtaining: "Airdrop",
    price: { buy: "Un-Buyable", sell: 60000 },
    stats: { ammo: "30/300", ammoPrice: "$600 for 10", damage: "Head-10/Torso-8/Limbs-8", firerate: 750, reload: 2, accuracy: "±1.50m @ 50m" },
    attachments: {
      Optics: [{ name: "Holographic Sight", price: 12500 }, { name: "Reflex Sight", price: 20000 }, { name: "ACOG", price: 250000 }],
      Muzzle: [{ name: "Mono Suppressor", price: 32000 }],
      Underbarrel: [{ name: "Horizontal Foregrip", price: 5000 }, { name: "Vertical Foregrip", price: 7500 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }]
    }
  }
];


/* --- js/data/weapons/golden/golden-barrett-m82.js --- */
window.WEAPON_GOLDEN_BARRETT_M82 = [
  {
    name: "Golden Barrett M82",
    category: "Golden",
    description: "Now in gold form",
    obtaining: "Airdrop",
    price: { buy: "Un-Buyable", sell: 300000 },
    stats: { ammo: "5/30", ammoPrice: "$2000 for 5", damage: "Head-200/Torso-80/Limbs-80", firerate: 30, reload: 3.5, accuracy: "±0.40m @ 50m" },
    attachments: {
      Optics: [{ name: "Holographic Sight", price: 12500 }, { name: "Reflex Sight", price: 20000 }, { name: "ACOG", price: 250000 }, { name: "Rifle Scope", price: 1250000 }, { name: "Nightforce Scope", price: 2500000 }],
      Underbarrel: [{ name: "Horizontal Foregrip", price: 5000 }, { name: "Vertical Foregrip", price: 7500 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }]
    }
  }
];


/* --- js/data/weapons/golden/golden-deagle.js --- */
window.WEAPON_GOLDEN_DEAGLE = [
  {
    name: "Golden Deagle",
    category: "Golden",
    description: "Now in gold form",
    obtaining: "Airdrop",
    price: { buy: "Un-Buyable", sell: 21000 },
    stats: { ammo: "8/160", ammoPrice: "$160 for 8", damage: "Head-40/Torso-25/Limbs-20", firerate: 200, reload: 3, accuracy: "±0.70m @ 25m" },
    attachments: {
      Optics: [{ name: "Pistol Holo", price: 12500 }, { name: "Reflex Sight", price: 20000 }],
      Muzzle: [{ name: "Pistol Suppressor", price: 16000 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }]
    }
  }
];


/* --- js/data/weapons/golden/golden-m60.js --- */
window.WEAPON_GOLDEN_M60 = [
  {
    name: "Golden M60",
    category: "Golden",
    description: "Now in gold form",
    obtaining: "Found in Military Crates, or Destroying the Tank",
    price: { buy: "Un-Buyable" },
    stats: { ammo: "100/800", ammoPrice: "$1000 for 100", damage: "Head-15/Torso-11/Limbs-9", firerate: 750, reload: 5, accuracy: "±5.30m @ 50m" },
    attachments: {
      Optics: [{ name: "Holographic Sight", price: 12500 }, { name: "Reflex Sight", price: 20000 }, { name: "ACOG", price: 250000 }, { name: "Rifle Scope", price: 1250000 }],
      Muzzle: [{ name: "Mono Suppressor", price: 32000 }],
      Underbarrel: [{ name: "M60 Bipod", price: 5000 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }]
    }
  }
];


/* --- js/data/weapons/golden/golden-p90.js --- */
window.WEAPON_GOLDEN_P90 = [
  {
    name: "Golden P90",
    category: "Golden",
    description: "Now in gold form",
    obtaining: "Found in Military Crates, or Destroying the Tank",
    price: { buy: "Un-Buyable" },
    stats: { ammo: "50/700", ammoPrice: "$500 for 50", damage: "Head-9/Torso-7/Limbs-7", firerate: 909, reload: 3.8, accuracy: "±0.70m @ 50m" },
    attachments: {
      Optics: [{ name: "Holographic Sight", price: 12500 }, { name: "Reflex Sight", price: 20000 }, { name: "ACOG", price: 250000 }],
      Muzzle: [{ name: "Mono Suppressor", price: 32000 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }]
    }
  }
];


/* --- js/data/weapons/golden/golden-svd.js --- */
window.WEAPON_GOLDEN_SVD = [
  {
    name: "Golden SVD",
    category: "Golden",
    description: "Now in gold form",
    obtaining: "Found in Military Crates, or Destroying the Tank",
    price: { buy: "Un-Buyable" },
    stats: { ammo: "10/110", ammoPrice: "$600 for 10", damage: "Head-90/Torso-45/Limbs-45", firerate: 150, reload: 4, accuracy: "±0.40m @ 50m" },
    attachments: {
      Optics: [{ name: "Holographic Sight", price: 12500 }, { name: "Reflex Sight", price: 20000 }, { name: "PSO Scope", price: 0 }, { name: "ACOG", price: 250000 }],
      Muzzle: [{ name: "Mono Suppressor", price: 32000 }],
      Underbarrel: [{ name: "Horizontal Foregrip", price: 5000 }, { name: "Vertical Foregrip", price: 7500 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }]
    }
  }
];


/* --- js/data/weapons/heavy/ak-47.js --- */
window.WEAPON_AK_47 = [
  {
    name: "AK-47",
    category: "Heavy",
    description: "A very powerful rifle, but it lacks speed",
    price: { buy: 90000, reBuy: 2000, sell: 600 },
    stats: { ammo: "30/300", ammoPrice: "$4500 for 30", damage: "Head-10/Torso-8/Limbs-8", firerate: 750, reload: 2, accuracy: "±1.50m @ 50m" },
    attachments: {
      Optics: [{ name: "Holographic Sight", price: 12500 }, { name: "Reflex Sight", price: 20000 }, { name: "ACOG", price: 250000 }],
      Muzzle: [{ name: "Mono Suppressor", price: 32000 }],
      Underbarrel: [{ name: "Horizontal Foregrip", price: 5000 }, { name: "Vertical Foregrip", price: 7500 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }]
    }
  }
];


/* --- js/data/weapons/heavy/aug-a1.js --- */
window.WEAPON_AUG_A1 = [
  {
    name: "AUG A1",
    category: "Heavy",
    description: "Budget Heavy rifle with 30-round magazines and lower damage than higher-tier rifles.",
    price: { buy: 25000, reBuy: 1000, sell: 300 },
    stats: { ammo: "30/270", ammoPrice: "$450 for 30", damage: "Head-8/Torso-7/Limbs-6", firerate: 681, reload: 3, accuracy: "±0.90m @ 50m" },
    attachments: {
      Optics: [{ name: "AUG Scope", price: 100000 }],
      Muzzle: [{ name: "Mono Suppressor", price: 32000 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }]
    }
  }
];


/* --- js/data/weapons/heavy/awm.js --- */
window.WEAPON_AWM = [
  {
    name: "AWM",
    category: "Heavy",
    description: "The AWM is a bolt-action sniper rifle renowned for its exceptional range and high damage output, making it a favorite among long-distance marksmen.",
    price: { buy: 2500000, reBuy: 8000, sell: 2400 },
    stats: { ammo: "5/40", ammoPrice: "$750 for 5", damage: "Head-150/Torso-65/Limbs-50", firerate: 30, reload: 3.5, accuracy: "±0.40m @ 50m" },
    attachments: {
      Optics: [{ name: "Holographic Sight", price: 12500 }, { name: "Reflex Sight", price: 20000 }, { name: "ACOG", price: 250000 }, { name: "Rifle Scope", price: 1250000 }],
      Muzzle: [{ name: "Mono Suppressor", price: 32000 }],
      Underbarrel: [{ name: "Horizontal Foregrip", price: 5000 }, { name: "Vertical Foregrip", price: 7500 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }]
    }
  }
];


/* --- js/data/weapons/heavy/barrett-m82.js --- */
window.WEAPON_BARRETT_M82 = [
  {
    name: "Barrett M82",
    category: "Heavy",
    description: "A legendary sniper that can one-shot anyone with a headshot",
    obtaining: "Airdrop",
    requirement: "Found in Airdrops",
    price: { buy: "Un-Buyable", sell: 30000 },
    stats: { ammo: "5/30", ammoPrice: "$1000 for 5", damage: "Head-150/Torso-80/Limbs-80", firerate: 30, reload: 3.5, accuracy: "±0.40m @ 50m" },
    attachments: {
      Optics: [{ name: "Holographic Sight", price: 12500 }, { name: "Reflex Sight", price: 20000 }, { name: "ACOG", price: 250000 }, { name: "Rifle Scope", price: 1250000 }, { name: "Nightforce Scope", price: 2500000 }],
      Underbarrel: [{ name: "Horizontal Foregrip", price: 5000 }, { name: "Vertical Foregrip", price: 7500 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }]
    }
  }
];


/* --- js/data/weapons/heavy/flamethrower.js --- */
window.WEAPON_FLAMETHROWER = [
  {
    name: "Flamethrower",
    category: "Heavy",
    description: "Halloween event Heavy weapon with 500-round capacity, mainly used against mutants.",
    requirement: "Halloween Event Shop",
    price: { buy: "Un-Buyable", reBuy: 6000, sell: 1800 },
    stats: { ammo: "500/1500", ammoPrice: "$2500 for 500", damage: "Head-9/Torso-9/Limbs-9", firerate: 750, reload: 5, accuracy: "±4.40m @ 50m" }
  }
];


/* --- js/data/weapons/heavy/fn-fal.js --- */
window.WEAPON_FN_FAL = [
  {
    name: "FN FAL",
    category: "Heavy",
    description: "The FN FAL is a heavy-hitting automatic rifle with excellent range and damage, making it a favorite for mid-to-long range engagements. It features moderate recoil and a solid magazine capacity, balancing power with control.",
    obtaining: "Syndicate Level 4",
    requirement: "Syndicate LVL 30",
    price: { buy: 400000, reBuy: 3000, sell: 900 },
    stats: { ammo: "20/280", ammoPrice: "$200 for 20", damage: "Head-14/Torso-10/Limbs-9", firerate: 705, reload: 2.5, accuracy: "±1.10m @ 50m" },
    attachments: {
      Optics: [{ name: "Holographic Sight", price: 12500 }, { name: "Reflex Sight", price: 20000 }, { name: "ACOG", price: 250000 }],
      Muzzle: [{ name: "Mono Suppressor", price: 32000 }],
      Underbarrel: [{ name: "Horizontal Foregrip", price: 5000 }, { name: "Vertical Foregrip", price: 7500 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }]
    }
  }
];


/* --- js/data/weapons/heavy/kar98k.js --- */
window.WEAPON_KAR98K = [
  {
    name: "Kar98k",
    category: "Heavy",
    description: "A very powerful sniper, but it lacks speed",
    requirement: "Military LVL 30",
    price: { buy: 350000, reBuy: 3000, sell: 900 },
    stats: { ammo: "5/40", ammoPrice: "$250 for 5", damage: "Head-150/Torso-65/Limbs-50", firerate: 30, reload: 0.9, accuracy: "±0.40m @ 50m" },
    attachments: {
      Optics: [{ name: "Holographic Sight", price: 12500 }, { name: "Reflex Sight", price: 20000 }, { name: "ACOG", price: 250000 }, { name: "Riflescope", price: 1250000 }],
      Muzzle: [{ name: "Mono Suppressor", price: 32000 }],
      Underbarrel: [{ name: "Horizontal Foregrip", price: 5000 }, { name: "Vertical Foregrip", price: 7500 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }]
    }
  }
];


/* --- js/data/weapons/heavy/m249-saw.js --- */
window.WEAPON_M249_SAW = [
  {
    name: "M249 SAW",
    category: "Heavy",
    description: "Overall a faster variant of the M60",
    requirement: "Military LVL 40",
    price: { buy: 5000000, reBuy: 10000, sell: 3000 },
    stats: { ammo: "100/800", ammoPrice: "$1000 for 100", damage: "Head-15/Torso-11/Limbs-9", firerate: 895, reload: 5, accuracy: "±4.40m @ 50m" },
    attachments: {
      Optics: [{ name: "Holographic Sight", price: 12500 }, { name: "ACOG", price: 250000 }],
      Muzzle: [{ name: "Mono Suppressor", price: 32000 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }]
    }
  }
];


/* --- js/data/weapons/heavy/m4a1.js --- */
window.WEAPON_M4A1 = [
  {
    name: "M4A1",
    category: "Heavy",
    description: "The M4A1 is a lightweight and versatile carbine known for its high rate of fire and low recoil. It’s a perfect all-rounder for players who need a reliable weapon in close-quarters combat and mid-range engagements.",
    price: { buy: 750000, reBuy: 4000, sell: 1200 },
    stats: { ammo: "30/420", ammoPrice: "$600 for 30", damage: "Head-11/Torso-9/Limbs-8", firerate: 1000, reload: 2, accuracy: "±0.90m @ 50m" },
    attachments: {
      Optics: [{ name: "Holographic Sight", price: 12500 }, { name: "Reflex Sight", price: 20000 }, { name: "ACOG", price: 250000 }],
      Muzzle: [{ name: "Mono Suppressor", price: 32000 }],
      Underbarrel: [{ name: "Horizontal Foregrip", price: 5000 }, { name: "Vertical Foregrip", price: 7500 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }]
    }
  }
];


/* --- js/data/weapons/heavy/m60.js --- */
window.WEAPON_M60 = [
  {
    name: "M60",
    category: "Heavy",
    description: "High-capacity Heavy LMG with 100-round magazines and a 5-second reload.",
    price: { buy: 6400000, reBuy: 10000, sell: 3000 },
    stats: { ammo: "100/800", ammoPrice: "$1000 for 100", damage: "Head-15/Torso-11/Limbs-9", firerate: 750, reload: 5, accuracy: "±5.30m @ 50m" },
    attachments: {
      Optics: [{ name: "Holographic Sight", price: 12500 }, { name: "Reflex Sight", price: 20000 }, { name: "ACOG", price: 250000 }, { name: "Rifle Scope", price: 1250000 }],
      Muzzle: [{ name: "Mono Suppressor", price: 32000 }],
      Underbarrel: [{ name: "M60 Bipod", price: 5000 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }]
    }
  }
];


/* --- js/data/weapons/heavy/svd.js --- */
window.WEAPON_SVD = [
  {
    name: "SVD",
    category: "Heavy",
    description: "The SVD is a semi-automatic sniper rifle that balances power and rate of fire, making it effective for both aggressive and defensive playstyles.",
    price: { buy: 5000000, reBuy: 10000, sell: 3000 },
    stats: { ammo: "10/110", ammoPrice: "$600 for 10", damage: "Head-90/Torso-45/Limbs-45", firerate: 150, reload: 4, accuracy: "±0.40m @ 50m" },
    attachments: {
      Optics: [{ name: "Holographic Sight", price: 12500 }, { name: "Reflex Sight", price: 20000 }, { name: "PSO Scope", price: 0 }, { name: "ACOG", price: 250000 }],
      Muzzle: [{ name: "Mono Suppressor", price: 32000 }],
      Underbarrel: [{ name: "Horizontal Foregrip", price: 5000 }, { name: "Vertical Foregrip", price: 7500 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }]
    }
  }
];


/* --- js/data/weapons/light/deagle.js --- */
window.WEAPON_DEAGLE = [
  {
    name: "Deagle",
    category: "Light",
    description: "A powerful pistol with high damage and recoil",
    obtaining: "Syndicate Level 3",
    requirement: "Syndicate LVL 20",
    price: { buy: 100000, reBuy: 3500, sell: 1050 },
    stats: { ammo: "8/160", ammoPrice: "$80 for 8", damage: "Head-40/Torso-25/Limbs-20", firerate: 200, reload: 3, accuracy: "±0.70m @ 25m" },
    attachments: {
      Optics: [{ name: "Pistol Holo", price: 12500 }, { name: "Reflex Sight", price: 20000 }],
      Muzzle: [{ name: "Pistol Suppressor", price: 16000 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }]
    }
  }
];


/* --- js/data/weapons/light/glock-18c.js --- */
window.WEAPON_GLOCK_18C = [
  {
    name: "Glock 18c",
    category: "Light",
    description: "A fully automatic pistol with high fire rate",
    price: { buy: 400000, reBuy: 2000, sell: 600 },
    stats: { ammo: "19/285", ammoPrice: "$380 for 19", damage: "11-9-8", firerate: 750, reload: 3, accuracy: "±0.50m @ 25m" },
    attachments: {
      Optics: [{ name: "Pistol Holo", price: 12500 }, { name: "Reflex Sight", price: 20000 }],
      Muzzle: [{ name: "Pistol Suppressor", price: 16000 }],
      Stock: [{ name: "Pistol Stock", price: 70000 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }]
    }
  }
];


/* --- js/data/weapons/light/light-carbine.js --- */
window.WEAPON_LIGHT_CARBINE = [
  {
    name: "Light Carbine",
    category: "Light",
    description: "A beginner friendly rifle",
    price: { buy: 2500, reBuy: 300, sell: 90 },
    stats: { ammo: "15/150", ammoPrice: "$75 for 15", damage: "Head-9/Torso-8/Limb-7", firerate: 545, reload: 1.6, accuracy: "±1.10m @ 50m" },
    attachments: {
      Optics: [{ name: "Holographic Sight", price: 12500 }, { name: "Reflex Sight", price: 20000 }, { name: "ACOG", price: 250000 }],
      Muzzle: [{ name: "Mono Suppressor", price: 32000 }],
      Underbarrel: [{ name: "Horizontal Foregrip", price: 5000 }, { name: "Vertical Foregrip", price: 7500 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }]
    }
  }
];


/* --- js/data/weapons/light/m9.js --- */
window.WEAPON_M9 = [
  {
    name: "M9",
    category: "Light",
    description: "A beginner friendly pistol",
    price: { buy: 250, reBuy: 100, sell: 30 },
    stats: { ammo: "15/300", ammoPrice: "$150 for 15", damage: "Head-14/Torso-10/Limbs-8", firerate: 400, reload: 2.5, accuracy: "±0.40m @ 25m" },
    attachments: {
      Optics: [{ name: "Reflex Sight", price: 12500 }, { name: "Pistol Holo", price: 20000 }],
      Muzzle: [{ name: "Pistol Suppressor", price: 16000 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }]
    }
  }
];


/* --- js/data/weapons/light/raging-bull.js --- */
window.WEAPON_RAGING_BULL = [
  {
    name: "Raging Bull",
    category: "Light",
    description: "A semi-automatic pistol.",
    requirement: "Military LVL 20",
    price: { buy: 100000, reBuy: 2500, sell: 750 },
    stats: { ammo: "6/60", ammoPrice: "$90 for 6", damage: "Head-50/Torso-35/Limbs-25", firerate: 142, reload: 4.7, accuracy: "±0.70m @ 25m" },
    attachments: {
      Optics: [{ name: "Holographic Sight", price: 12500 }, { name: "Reflex Sight", price: 20000 }],
      Muzzle: [{ name: "Mono Suppressor", price: 32000 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }]
    }
  }
];


/* --- js/data/weapons/light/raygun.js --- */
window.WEAPON_RAYGUN = [
  {
    name: "Raygun",
    category: "Light",
    description: "Powerful against mutants, but not so much against players.",
    obtaining: "Halloween Event",
    requirement: "Halloween Event Shop",
    price: { buy: "Un-Buyable", reBuy: 2500, sell: 750 },
    stats: { ammo: "10/200", ammoPrice: "$50 for 10", damage: "Head-25/Torso-25/Limbs-25", firerate: 193, reload: 3.8, accuracy: "±0.30m @ 25m" }
  }
];


/* --- js/data/weapons/light/sawn-off.js --- */
window.WEAPON_SAWN_OFF = [
  {
    name: "Sawn Off",
    category: "Light",
    description: "Cheap 2-round close-range shotgun firing 8 pellets with wide spread.",
    price: { buy: 800, reBuy: 150, sell: 45 },
    stats: { ammo: "2/30", ammoPrice: "$20 for 2", pellets: 8, damage: "Head-7/Torso-6/Limbs-4", firerate: 193, reload: 3.8, accuracy: "±18.20m @ 25m" }
  }
];


/* --- js/data/weapons/light/skorpion.js --- */
window.WEAPON_SKORPION = [
  {
    name: "Skorpion",
    category: "Light",
    description: "It is an average gun: not too good, not too bad.",
    price: { buy: 25000, reBuy: 1000, sell: 300 },
    stats: { ammo: "20/220", ammoPrice: "$200 for 20", damage: "Head-9/Torso-8/Limbs-6", firerate: 1200, reload: 2, accuracy: "±0.70m @ 25m" },
    attachments: {
      Muzzle: [{ name: "Pistol Suppressor", price: 16000 }]
    }
  }
];


/* --- js/data/weapons/light/uzi.js --- */
window.WEAPON_UZI = [
  {
    name: "Uzi",
    category: "Light",
    description: "High fire rate Light SMG (1,500 RPM) with 25-round magazines.",
    price: { buy: 6500, reBuy: 500, sell: 150 },
    stats: { ammo: "25/250", ammoPrice: "$250 for 25", damage: "Head-7/Torso-6/Limbs-5", firerate: 1500, reload: 2.2, accuracy: "±0.90m @ 50m" },
    attachments: {
      Muzzle: [{ name: "Mono Suppressor", price: 32000 }],
      Stock: [{ name: "Uzi Stock", price: 35000 }]
    }
  }
];


/* --- js/data/weapons/medium/aks-74u.js --- */
window.WEAPON_AKS_74U = [
  {
    name: "AKS-74U",
    category: "Medium",
    description: "Good for beginners",
    requirement: "Military LVL 10",
    price: { buy: 15000, reBuy: 750, sell: 225 },
    stats: { ammo: "30/240", ammoPrice: "$150 for 30", damage: "Head-8/Torso-6/Limbs-6", firerate: 800, reload: 3, accuracy: "±1.70m @ 50m" },
    attachments: {
      Optics: [{ name: "Holographic Sight", price: 12500 }, { name: "Reflex Sight", price: 20000 }, { name: "ACOG", price: 250000 }],
      Muzzle: [{ name: "Mono Suppressor", price: 32000 }],
      Underbarrel: [{ name: "Horizontal Foregrip", price: 5000 }, { name: "Vertical Foregrip", price: 7500 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }]
    }
  }
];


/* --- js/data/weapons/medium/arx-160.js --- */
window.WEAPON_ARX_160 = [
  {
    name: "ARX-160",
    category: "Medium",
    description: "A very fast rifle",
    price: { buy: 2500000, reBuy: 7000, sell: 2100 },
    stats: { ammo: "30/300", ammoPrice: "$450 for 30", damage: "Head-9/Torso-8/Limbs-7", firerate: 1200, reload: 3, accuracy: "±1.10m @ 50m" },
    attachments: {
      Optics: [{ name: "Holographic Sight", price: 12500 }, { name: "Reflex Sight", price: 20000 }],
      Muzzle: [{ name: "Mono Suppressor", price: 32000 }],
      Underbarrel: [{ name: "Horizontal Foregrip", price: 5000 }, { name: "Vertical Foregrip", price: 7500 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }]
    }
  }
];


/* --- js/data/weapons/medium/benelli-m1014.js --- */
window.WEAPON_BENELLI_M1014 = [
  {
    name: "Benelli M1014",
    category: "Medium",
    description: "Semi-automatic shotgun firing 8 pellets per shot with a 0.8-second reload.",
    price: { buy: 45000, reBuy: 1000, sell: 300 },
    stats: { ammo: "30/270", ammoPrice: "$120 for 6", pellets: 8, damage: "Head-5/Torso-4/Limbs-3", firerate: 230, reload: 0.8, accuracy: "±3.50m @ 25m" },
    attachments: {
      Optics: [{ name: "Holographic Sight", price: 12500 }, { name: "Reflex Sight", price: 20000 }, { name: "ACOG", price: 250000 }],
      Muzzle: [{ name: "Mono Suppressor", price: 32000 }],
      Underbarrel: [{ name: "Horizontal Foregrip", price: 5000 }, { name: "Vertical Foregrip", price: 7500 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }],
      Ammunition: [{ name: "12 Gauge Slugs", price: 35000 }]
    }
  }
];


/* --- js/data/weapons/medium/kriss-vector.js --- */
window.WEAPON_KRISS_VECTOR = [
  {
    name: "Kriss Vector",
    category: "Medium",
    description: "Very fast firing SMG with good damage",
    price: { buy: 3600000, reBuy: 8000, sell: 2400 },
    stats: { ammo: "30/330", ammoPrice: "$450 for 30", damage: "Head-8/Torso-6/Limbs-5", firerate: 1200, reload: 2, accuracy: "±1.30m @ 50m" },
    attachments: {
      Optics: [{ name: "Holographic Sight", price: 12500 }, { name: "Reflex Sight", price: 20000 }, { name: "ACOG", price: 250000 }],
      Muzzle: [{ name: "Mono Suppressor", price: 32000 }],
      Underbarrel: [{ name: "Horizontal Foregrip", price: 5000 }, { name: "Vertical Foregrip", price: 7500 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }]
    }
  }
];


/* --- js/data/weapons/medium/model-870.js --- */
window.WEAPON_MODEL_870 = [
  {
    name: "Model 870",
    category: "Medium",
    description: "Early 4-round pump shotgun firing 7 pellets per shot.",
    price: { buy: 5000, reBuy: 500, sell: 150 },
    stats: { ammo: "4/80", ammoPrice: "$60 for 4", pellets: 7, damage: "Head-7/Torso-6/Limbs-4", firerate: 66, reload: 0.8, accuracy: "±3.50m @ 25m" },
    attachments: {
      Optics: [{ name: "Holographic Sight", price: 12500 }, { name: "Reflex Sight", price: 20000 }, { name: "ACOG", price: 250000 }],
      Muzzle: [{ name: "Mono Suppressor", price: 32000 }],
      Underbarrel: [{ name: "Horizontal Foregrip", price: 5000 }, { name: "Vertical Foregrip", price: 7500 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }],
      Ammunition: [{ name: "Rubber Slugs", price: 25000 }, { name: "12 Gauge Slugs", price: 35000 }, { name: "Super Magnum", price: 750000 }]
    }
  }
];


/* --- js/data/weapons/medium/mp5k.js --- */
window.WEAPON_MP5K = [
  {
    name: "MP5K",
    category: "Medium",
    description: "A very fast SMG with good damage",
    obtaining: "Daily Rewards Day 4",
    price: { buy: "Un-Buyable", reBuy: 750, sell: 200 },
    stats: { ammo: "30/240", ammoPrice: "$150 for 30", damage: "Head-7/Torso-6/Limbs-5", firerate: 967, reload: 2, accuracy: "±1.50m @ 50m" },
    attachments: {
      Optics: [{ name: "Holographic Sight", price: 12500 }, { name: "Reflex Sight", price: 20000 }, { name: "ACOG", price: 250000 }],
      Muzzle: [{ name: "Mono Suppressor", price: 32000 }],
      Underbarrel: [{ name: "Horizontal Foregrip", price: 5000 }, { name: "Vertical Foregrip", price: 7500 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }]
    }
  }
];


/* --- js/data/weapons/medium/p90.js --- */
window.WEAPON_P90 = [
  {
    name: "P90",
    category: "Medium",
    description: "The P90 is a fan favorite SMG known for its iconic bullpup design and massive 50-round magazine, allowing for sustained fire and quick reloads.",
    obtaining: "Police Level 3",
    requirement: "Police LVL 20",
    price: { buy: 250000, reBuy: 5000, sell: 1500 },
    stats: { ammo: "50/700", ammoPrice: "$500 for 50", damage: "Head-9/Torso-7/Limbs-7", firerate: 909, reload: 3.8, accuracy: "±0.70m @ 50m" },
    attachments: {
      Optics: [{ name: "Holographic Sight", price: 12500 }, { name: "Reflex Sight", price: 20000 }, { name: "ACOG", price: 250000 }],
      Muzzle: [{ name: "Mono Suppressor", price: 32000 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }]
    }
  }
];


/* --- js/data/weapons/medium/spas-12.js --- */
window.WEAPON_SPAS_12 = [
  {
    name: "SPAS-12",
    category: "Medium",
    description: "6-round Medium shotgun firing 8 pellets per shot with a 0.8-second reload.",
    price: { buy: 2000000, reBuy: 6000, sell: 1800 },
    stats: { ammo: "6/90", ammoPrice: "$360 for 6", pellets: 8, damage: "Head-7/Torso-5/Limbs-4", firerate: 200, reload: 0.8, accuracy: "±3.50m @ 25m" },
    attachments: {
      Optics: [{ name: "Holographic Sight", price: 12500 }, { name: "Reflex Sight", price: 20000 }, { name: "ACOG", price: 250000 }],
      Muzzle: [{ name: "Mono Suppressor", price: 32000 }],
      Underbarrel: [{ name: "Horizontal Foregrip", price: 5000 }, { name: "Vertical Foregrip", price: 7500 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }],
      Ammunition: [{ name: "Rubber Slugs", price: 25000 }, { name: "12 Gauge Slugs", price: 35000 }, { name: "Dragon's Breath", price: 2500000 }]
    }
  }
];


/* --- js/data/weapons/medium/ump-45.js --- */
window.WEAPON_UMP_45 = [
  {
    name: "UMP 45",
    category: "Medium",
    description: "Police SMG with 30-round magazines and a 2-second reload.",
    price: { buy: 9000, reBuy: 500, sell: 150 },
    stats: { ammo: "30/240", ammoPrice: "$300 for 30", damage: "Head-9/Torso-7/Limbs-6", firerate: 750, reload: 2, accuracy: "±1.70m @ 50m" },
    attachments: {
      Optics: [{ name: "Holographic Sight", price: 12500 }, { name: "Reflex Sight", price: 20000 }, { name: "ACOG", price: 250000 }],
      Muzzle: [{ name: "Mono Suppressor", price: 32000 }],
      Underbarrel: [{ name: "Horizontal Foregrip", price: 5000 }, { name: "Vertical Foregrip", price: 7500 }],
      Tactical: [{ name: "Flashlight", price: 5000 }, { name: "Tactical Laser", price: 50000 }]
    }
  }
];

window.__WANTED_DATA_BUNDLE_CATEGORIES = ["weapons"];

/* AUTO-GENERATED — do not edit directly. Run ./build-bundle.sh to regenerate. */

/* --- js/data/atms/atms.js --- */
window.ATMS_DATA = [

  { name: "Green ATM", rarity: "COMMON", rarityPercent: "40.06%", price: 150 },
  { name: "Blue ATM", rarity: "COMMON", rarityPercent: "28.04%", price: 250 },
  { name: "Purple ATM", rarity: "UNCOMMON", rarityPercent: "16.02%", price: 400 },
  { name: "Red ATM", rarity: "UNCOMMON", rarityPercent: "10.02%", price: 650 },
  { name: "Gold ATM", rarity: "EPIC", rarityPercent: "4.01%", price: 2000 },
  { name: "Sapphire ATM", rarity: "EPIC", rarityPercent: "1.20%", price: 2500 },
  { name: "Ruby ATM", rarity: "MYTHIC", rarityPercent: "0.40%", price: 10000 },
  { name: "Emerald ATM", rarity: "MYTHIC", rarityPercent: "0.20%", price: 20000 },
  { name: "Amethyst ATM", rarity: "LEGENDARY", rarityPercent: "0.04%", price: 100000 },
  { name: "Diamond ATM", rarity: "LEGENDARY", rarityPercent: "0.004%", price: 500000 },
  { name: "Void ATM", rarity: "LEGENDARY", rarityPercent: "0.0004%", price: 1000000 },

];

/* --- js/data/atms/vaults.js --- */
window.VAULTS_DATA = [

  { name: "Regular Vault",  rarity: "COMMON",      rarityPercent: "53.54%",          priceMin: 7500,   priceMax: 9000   },
  { name: "Silver Vault",   rarity: "COMMON",      rarityPercent: "26.34%",          priceMin: 9500,   priceMax: 11000   },
  { name: "Gold Vault",     rarity: "UNCOMMON",    rarityPercent: "16.96%",          priceMin: 12500,  priceMax: 20000  },
  { name: "Sapphire Vault", rarity: "EPIC",        rarityPercent: "2.19%",           priceMin: 30000,  priceMax: 50000  },
  { name: "Ruby Vault",     rarity: "MYTHIC",      rarityPercent: "0.61%",           priceMin: 60000,  priceMax: 75000  },
  { name: "Emerald Vault",  rarity: "LEGENDARY",   rarityPercent: "0.28%",           priceMin: 100000, priceMax: 150000 },
  { name: "Amethyst Vault", rarity: "LEGENDARY",   rarityPercent: "0.09%",           priceMin: 250000, priceMax: 275000 },
  { name: "Diamond Vault",  rarity: "UNOBTAINABLE",rarityPercent: "Admin Abuse Only",priceMin: 300000, priceMax: 325000 },

];

/* --- js/data/category-guides.js --- */
(function (root) {
  const guides = {
    weapons: [
      {
        title: 'How to compare weapon stats',
        paragraphs: [
          'Start with the weapon category and intended role, then compare damage, firing rate, ammunition, reload time, accuracy, and buy price where those values are recorded. A low price alone does not tell you how a weapon performs.',
          'The damage sort uses the highest listed hit value per shot; it does not include firing cadence, accuracy, or how often shots connect. Use it as a quick filter, then open a weapon record to review the full stats and available attachments.'
        ]
      },
      {
        title: 'Weapon categories and records',
        paragraphs: [
          'The index groups light and medium weapons, heavy weapons, explosives, equipment, and golden entries using the wiki category data. Golden availability and purchase availability are different: check the obtaining and price fields instead of assuming every listed weapon can be bought.'
        ]
      }
    ],
    vehicles: [
      {
        title: 'Choosing a vehicle',
        paragraphs: [
          'Use the Cars, Motorcycles, and Air Vehicles sections to compare like with like. The speed sort compares recorded top speed; the vehicle type and listed contract price are shown on cards, while details such as handling, seats, health, and armor appear when documented.',
          'Top speed is only one part of a vehicle choice. Check handling for maneuverability, seats for group travel, and armor or health when those fields are available. Missing values mean the wiki has not recorded that stat, not that the vehicle has none.'
        ]
      },
      {
        title: 'Compare upgrade costs by vehicle class',
        paragraphs: [
          'Upgrade bonuses and prices vary by vehicle subcategory, so do not assume the same engine upgrade costs the same amount on every car. In the wiki\'s current notes, a Race engine for a Muscle vehicle is listed at $80,000 for +3.9% top speed and +0.9% acceleration; for a Sport vehicle, it is $400,000 for +10.6% top speed and +2.2% acceleration.',
          'Compare the full cost with the stat you want to improve before spending, and confirm the current garage price in-game because updates can change upgrade values.'
        ]
      }
    ],
    missions: [
      {
        title: 'Reading the mission index',
        paragraphs: [
          'Mission sections are grouped by the recorded mission type or issuer. Each record can include its difficulty, objective, location, and rewards; use the detail page for the full description when one is available.',
          'The easiest-first and hardest-first controls sort by the wiki’s recorded difficulty rating, then by the mission title. This is a comparison aid, not a required quest sequence or a guarantee about how difficult a particular run will feel.'
        ]
      }
    ],
    valuables: [
      {
        title: 'Comparing valuables',
        paragraphs: [
          'Sell price helps compare the listed value of an item; weight helps estimate how much value it adds to a bag. Where both are recorded, the value-per-kilogram label is calculated from listed price divided by listed weight. It is a carrying-efficiency comparison, not a promise about what a particular run will yield.',
          'Some records are marked non-contract or have no listed price. Check those labels and the source or rarity details before comparing them with ordinary sellable loot.'
        ]
      }
    ],
    'gun-crates': [
      {
        title: 'Planning a crate visit',
        paragraphs: [
          'Each crate record identifies its documented weapon contents and may include a location and cooldown. Use the location sort to compare routes, then compare the included weapon with its own item record before deciding whether the detour is worthwhile.',
          'The wiki lists only crate details recorded by contributors. A listed cooldown or location does not indicate a guaranteed spawn at the moment you arrive.'
        ]
      }
    ],
    npcs: [
      {
        title: 'Finding an NPC',
        paragraphs: [
          'Sort by location to group characters by where the wiki records them, or by team to see the associated role. Open an NPC record for its description and any additional documented information before travelling across the map.',
          'Locations and roles can change with game updates. Treat the record as the latest information maintained by contributors and verify it in-game if an NPC is not where expected.'
        ]
      }
    ],
    atms: [
      {
        title: 'ATMs and vaults',
        paragraphs: [
          'ATM records list the values and rarity details that are available, while vault records can include cash ranges and rarity. Use the matching section and sort control to compare the type of cash point you are looking for.',
          'A cash range is a recorded range, not a guaranteed payout on every visit. Fields that are unknown or unlisted are left out rather than inferred.'
        ]
      }
    ],
    events: [
      {
        title: 'Using the event archive',
        paragraphs: [
          'Event records preserve the names, descriptions, rewards, and dates that contributors have documented. Past-event labels distinguish archive information from activities currently available in-game.',
          'Limited rewards and event availability can change between updates. Use the event record to identify what was documented, then check the game for current availability.'
        ]
      }
    ],
    items: [
      {
        title: 'What item records contain',
        paragraphs: [
          'Item pages collect the recorded purpose, location, price, and other listed stats for tools and equipment. Open an item for its full description and use the related NPC or location guide when you need to find where it is obtained.',
          'A missing value means the wiki does not currently have a verified entry for that field. It is not a substitute for checking the in-game source.'
        ]
      }
    ],
    locations: [
      {
        title: 'Using the interactive map',
        paragraphs: [
          'Use the map legend to show or hide location types, then select a marker to inspect its label. Zoom and pan to separate nearby markers; the alphabetical legend can also help locate a named place without scanning the full map.',
          'Map markers represent locations documented by the wiki. A marker identifies a place, not whether an activity, robbery, or loot spawn is currently available.'
        ]
      }
    ],
    store: [
      {
        title: 'Comparing store listings',
        paragraphs: [
          'Review the listed Robux price alongside each bundle description so you can see what is included before opening the in-game store. Sort by price or name to compare the currently documented entries.',
          'The wiki records store information for reference; offers and prices may change in-game. Confirm the current purchase details before spending Robux.'
        ]
      }
    ],
    'promo-codes': [
      {
        title: 'Redeem a Wanted code',
        steps: [
          'Complete the Wanted tutorial first; current code walkthroughs report that the code menu unlocks after the tutorial.',
          'Open Menu in the top-right of the game, choose Shop, then open Codes.',
          'Enter the code in the code field and select Redeem. Check the in-game response to confirm whether the reward was granted.'
        ],
        paragraphs: [
          'This menu path was cross-checked against current Wanted code walkthroughs on December 4, 2026. Roblox or DevvGames may change the game interface; if the labels move, follow the current in-game menu.'
        ]
      },
      {
        title: 'Why a code may be rejected',
        paragraphs: [
          'Check the spelling and capitalization, remove any accidental spaces, and confirm the code is in the Active list. It may have expired since the wiki last checked it, already been redeemed on your account, or have an eligibility condition set by the game.',
          'Active is the status recorded by this wiki, not a guarantee of acceptance. The game’s response is authoritative for your account; rewards shown here are the rewards recorded by contributors.'
        ]
      }
    ],
    'tips-and-tricks': [
      {
        title: 'How to use these guides',
        paragraphs: [
          'The guides combine the wiki’s item, mission, vehicle, and valuables records into practical comparisons. Use the linked catalogs to check the underlying values, especially when planning a purchase or comparing a route.',
          'Game strategies can change after updates. Treat recommendations as community guidance based on the information shown here, and verify current prices, rewards, and activity availability in-game.'
        ]
      },
      {
        title: 'Compare budget cars by what you need',
        paragraphs: [
          'The vehicle catalog lists the Beam as a $85,000 Sedan with four seats, 42 top speed, 33 acceleration, and 55 braking. The Contender is listed at $65,000 as a two-seat Muscle car, with 40 top speed, 31 acceleration, and 53 braking. Both are recorded as available from Bayview Motors.',
          'In these recorded figures, the Beam costs $20,000 more and adds two seats with slightly higher listed speed, acceleration, and braking. Choose based on the trade-off that matters to you, and compare the vehicle detail page before buying because handling and durability also affect how a car feels.'
        ]
      },
      {
        title: 'Read mission rewards in context',
        paragraphs: [
          'The mission catalog lists Bang & Clear - Part 1 at 600 Police XP and $20,000, and Part 2 at 1,000 Police XP and $60,000; both are marked Easy. The higher listed reward does not show how long a mission takes or what it costs to complete, so it is not enough to calculate earnings per minute.',
          'Before choosing a mission, check its objective, location, issuer, and whether it belongs to a sequence. Treat the reward as one comparison point, then confirm current requirements and payouts in-game.'
        ]
      },
      {
        title: 'Help keep the records useful',
        steps: [
          'Name the catalog entry and the exact stat or detail that needs correction.',
          'Include the value you observed and any relevant context, such as vehicle class or mission stage. Add a screenshot when it helps show the in-game value.',
          'Send the correction to the Wanted Wiki community so a contributor can review it against the current game.'
        ],
        linkLabel: 'Corrections and contributions:',
        links: [
          { href: 'https://discord.gg/3NqFCz5sRx', label: 'Wanted Wiki Discord' }
        ],
        paragraphs: [
          'Catalog entries are community-maintained references, not official game data. Prices, rewards, and availability can change; unrecorded details should be treated as unknown rather than guessed.'
        ]
      }
    ]
  };

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[character]);
  }

  function renderCategoryGuide(category) {
    const sections = guides[category];
    if (!sections?.length) return '';

    return `<div class="wiki-reference-guides" aria-label="${escapeHtml(category.replace(/-/g, ' '))} guide">${sections.map((section, index) => `
      <section class="tips-guide-section" aria-labelledby="wiki-guide-${escapeHtml(category)}-${index}">
        <h3 id="wiki-guide-${escapeHtml(category)}-${index}">${escapeHtml(section.title)}</h3>
        ${section.steps?.length ? `<ol>${section.steps.map(step => `<li>${escapeHtml(step)}</li>`).join('')}</ol>` : ''}
        ${section.paragraphs.map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join('')}
        ${section.links?.length ? `<p class="wiki-guide-sources"><strong>${escapeHtml(section.linkLabel || 'Related reference:')}</strong> ${section.links.map(link => `<a href="${escapeHtml(link.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)}</a>`).join(' · ')}</p>` : ''}
      </section>`).join('')}
    </div>`;
  }

  root.WANTED_CATEGORY_GUIDES = guides;
  root.renderCategoryGuide = renderCategoryGuide;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = guides;
  }
})(typeof window === 'object' ? window : globalThis);

/* --- js/data/contributors/contributors.js --- */
window.CONTRIBUTORS_CONTRIBUTORS = [
  { name: "Justin", contributions: "Him" },
  { name: "RedRuby", contributions: "Vault Images" },
  { name: "Borgaboo", contributions: "Various Wiki Images" },
  { name: "VibinLaz3r", contributions: "Rod Loot" },
  { name: "Doggy", contributions: "Warden Stats" },
];

/* --- js/data/contributors/managers.js --- */
window.CONTRIBUTORS_MANAGERS = [
  { name: "Davy", title: "Wiki Manager" }
];

/* --- js/data/contributors/staff.js --- */
window.CONTRIBUTORS_STAFF = [
  { name: "MeepMeep", title: "Wiki Staff" },
  { name: "Professor Proish", title: "Wiki Staff" },
  { name: "Hyper", title: "Wiki Staff" },
];

/* --- js/data/events/christmas-2025.js --- */
window.EVENT_CHRISTMAS_2025 = [
  {
    id: "christmas-2025",
    title: "Christmas 2025 (Past Event)",
    date: "December 2025",
    dateColor: "#ffffffff",
    dateOutline: "#59ff00ff",
    description: "The first annual Christmas event in Wanted! Santa crashed his sleigh and needed help recovering presents and ornaments scattered across the map.",
    features: [
      "New NPC: Santa (located in the Park)",
      "Limited Time Christmas Missions",
      "Event Items: Ornaments & Presents",
      "Exclusive Rewards: Cash, Christmas 2025 Plate, LED Reindeer, Snowflake Rims, Nutcracker Furniture"
    ],
    image: "christmas-2025"
  }
];

/* --- js/data/events/easter-2026.js --- */
window.EVENT_EASTER_2026 = [
  {
    id: "easter-2026",
    title: "Easter 2026 (Past Event)",
    date: "April 2026",
    dateColor: "#ffffffff",
    dateOutline: "#ff70faff",
    description: "The first annual Easter event in Wanted! The Easter Bunny has dropped eggs all across the map, and it's up to you to collect them!",
    features: [
      "New NPC: Easter Bunny (located in the Park)",
      "Limited Time Easter Eggs",
      "Event Items: Eggs",
      "Exclusive Rewards: Cash, Easter 2026 Car Bunny Ears, Easter 2026 License Plate, 2026 Egg Hunt Trophy"
    ],
    image: "easter-2026"
  }
];

/* --- js/data/events/halloween-2026.js --- */
window.EVENT_HALLOWEEN_2026 = [
  {
    id: "halloween-2026",
    title: "Halloween 2026",
    date: "October 2026",
    dateColor: "rgb(255, 255, 255)",
    dateOutline: "rgb(255, 183, 0)",
    description: "The first annual Halloween event in Wanted! Mutants have taken over the map and need to be defeated.",
    features: [
      "New NPC: Boorgaboo (located at Bayview and Syndicate Base)",
      "Limited Time Halloween Missions",
      "Event Items: Mutant Parts, new vehicles and weapons",
      "Exclusive Rewards: Vehicles, Weapons, Halloween 2026 Plate, Halloween Furniture, Vehicle Decorations"
    ],
    image: "halloween-2026"
  }
];

/* --- js/data/events/july-4th-2026.js --- */
window.EVENT_JULY_4TH_2026 = [
  {
    id: "july-4th-2026",
    title: "4th of July 2026",
    date: "July 2026",
    dateColor: "#ffffffff",
    dateOutline: "#ff0000ff",
    description: "The first annual 4th of July event in Wanted!",
    features: [
      "Limited Time Firework Show at Boardwalk",
      "Event Items: Firework, Sparkler, USA Flag and New Limited Furniture",
      "Exclusive Rewards: 2026 Firework Wrap"
    ],
    image: "july-4th-2026"
  }
];

/* --- js/data/gun-crates/ak-47-crate.js --- */
window.GUN_CRATE_AK_47 = [

  {
    id: "ak-47-crate",
    name: "AK-47 Crate",
    description: "One of the most common crates in the game. It gives you a free AK-47 with a Mono Suppressor and Horizontal Foregrip pre-attached.",
    gun: "AK-47",
    cooldown: "4 Days",
    location: "Syndicate Headquarters - Next to Erik's Armory"
  },

];


/* --- js/data/gun-crates/arx-160-crate.js --- */
window.GUN_CRATE_ARX_160 = [

  {
    id: "arx-160-crate",
    name: "ARX-160 Crate",
    gun: "ARX-160",
    cooldown: "2 Hours",
    location: "Bayview - Back of the Laundromat next to Ofy's Value Pawn"
  },

];

/* --- js/data/gun-crates/aug-a1-crate.js --- */
window.GUN_CRATE_AUG_A1 = [

  {
    id: "aug-a1-crate",
    name: "AUG A1 Crate",
    description: "One of the most common crates in the game. It is a crate that gives you a free AUG A1",
    gun: "AUG A1",
    cooldown: "3 Days",
    location: "Crystal Club & Resort - Balcony of the Crystal Club"
  },

];

/* --- js/data/gun-crates/awm-crate.js --- */
window.GUN_CRATE_AWM = [

  {
    id: "awm-crate",
    description: "It is a crate that gives you a free AWM, useful for missions that require a sniper rifle.",
    name: "AWM Crate",
    gun: "AWM",
    cooldown: "5 Days",
    location: "On top of the construction crane near the Oasis Bank"
  },

];

/* --- js/data/gun-crates/benelli-m1014-crate.js --- */
window.GUN_CRATE_BENELLI_M1014 = [

  {
    id: "benelli-m1014-crate",
    description: "It is a crate that gives you a free Benelli M1014 with a Tactical Laser and Vertical Foregrip pre-attached",
    name: "Benelli M1014 Crate",
    gun: "Benelli M1014",
    cooldown: "1 Day",
    location: "Inside the Lighthouse in Suncrest Hills"
  },

];

/* --- js/data/gun-crates/glock-18c-crate.js --- */
window.GUN_CRATE_GLOCK_18C = [

  {
    id: "glock-18c-crate",
    description: "It is a crate that gives you a free Glock 18C with a Reflex Sight, Pistol Suppressor, and Pistol Stock pre-attached.",
    name: "Glock 18c Crate",
    gun: "Glock 18c",
    cooldown: "2 Days",
    location: "Inside one of the warehouses in the Port"
  },

];

/* --- js/data/gun-crates/light-carbine-crate.js --- */
window.GUN_CRATE_LIGHT_CARBINE = [

  {
    id: "light-carbine-crate",
    name: "Light Carbine Crate",
    gun: "Light Carbine",
    cooldown: null,
    location: "Oasis City - Middle of the Oasis Bank laser obstacle course"
  },

];

/* --- js/data/gun-crates/m4a1-crate.js --- */
window.GUN_CRATE_M4A1 = [

  {
    id: "m4a1-crate",
    showMoreButton: false,
    description: "It is a crate that gives you a free M4A1 with an ACOG Sight, Horizontal Foregrip, and Tactical Laser pre-attached.",
    name: "M4A1 Crate",
    gun: "M4A1",
    cooldown: "5 Days",
    location: "Harris Airports baggage area, next to where the planes dock"
  },

];

/* --- js/data/gun-crates/model-870-crate.js --- */
window.GUN_CRATE_MODEL_870 = [

  {
    id: "model-870-crate",
    name: "Model 870 Crate",
    gun: "Model 870",
    cooldown: null,
    location: "Bayview Sewers"
  },

];

/* --- js/data/gun-crates/rpg-7-crate.js --- */
window.GUN_CRATE_RPG_7 = [

  {
    id: "rpg-7-crate",
    showMoreButton: false,
    description: "It is a crate that gives you a free RPG-7",
    name: "RPG-7 Crate",
    gun: "RPG-7",
    cooldown: "5 Days",
    location: "Inside Fort Emberreach's tower"
  },

];

/* --- js/data/gun-crates/sawn-off-crate.js --- */
window.GUN_CRATE_SAWN_OFF = [

  {
    id: "sawn-off-crate",
    name: "Sawn-Off Crate",
    gun: "Sawn-Off",
    cooldown: null,
    location: "Bayview - Inside Ofy's Value Pawn"
  },

];

/* --- js/data/gun-crates/skorpion-crate.js --- */
window.GUN_CRATE_SKORPION = [

  {
    id: "skorpion-crate",
    name: "Skorpion Crate",
    gun: "Skorpion",
    cooldown: "1 Hour",
    location: "Bayview - Behind Ofy's Value Pawn, inside the middle storage room"
  },

];

/* --- js/data/gun-crates/ump-45-crate.js --- */
window.GUN_CRATE_UMP_45 = [

  {
    id: "ump-45-crate",
    description: "It is a crate that gives you a free UMP 45 with a Holographic Sight and Tactical Laser pre-attached",
    name: "UMP 45 Crate",
    gun: "UMP 45",
    cooldown: "1 Day",
    location: "Inside the Oasis City Police Station next to Justin's Armory"
  },

];

/* --- js/data/gun-crates/uzi-crate.js --- */
window.GUN_CRATE_UZI = [

  {
    id: "uzi-crate",
    description: "It is a crate that gives you a free Uzi with an Uzi Stock pre-attached",
    name: "Uzi Crate",
    gun: "Uzi",
    cooldown: "1 Day",
    location: "Outside Fort Emberreach's - Desert Area in a RV"
  },

];

/* --- js/data/Items/Dropables/mystery-gift.js --- */
window.ITEM_DROPABLES_MYSTERY_GIFT = [
  {
    name: "Mystery Gift",
    description: "A mysterious gift with very good content",
    location: "Daily login reward",
    possibleDrops: [
      "Golden Deagle",
      "Golden AK-47",
      "Barrett M82",
      "Golden Barrett M82",
      "50k Cash",
      "100k Cash",
      "1mil Cash",
      "GoldBook",
      "Pearl Necklace",
      "GPU",
      "Amethyst Ring",
      "Diamond Ring",
      "Rollie",
      "Sapphire",
      "Ruby",
      "Emerald",
      "Amethyst",
      "Diamond",
      "Airdrop Marker",
      "Airstrike Marker",
      "Money Printer",
    ],
  }
];
/* --- js/data/Items/Dropables/printer.js --- */
window.ITEM_DROPABLES_PRINTER = [
  {
    name: "Money Printer",
    description: "The Money Printer produces a cash payout every 30 seconds. Each print amount and the number of prints before it breaks follow the listed odds, which determine its expected lifetime yield.",
    location: "Robux store, daily login reward, or the wheel at crystal club & resort",
    printerStats: {
      intervalSeconds: 30,
      cashOutcomes: [
        { amount: 2000, chance: 41.0 },
        { amount: 2250, chance: 28.7 },
        { amount: 2500, chance: 12.3 },
        { amount: 2750, chance: 6.2 },
        { amount: 3000, chance: 4.1 },
        { amount: 3500, chance: 2.5 },
        { amount: 4000, chance: 1.6 },
        { amount: 5000, chance: 0.8 },
        { amount: 7500, chance: 0.4 },
        { amount: 10000, chance: 0.2 },
        { amount: 12500, chance: 0.1 },
        { amount: 15000, chance: 0.04 },
      ],
      printOutcomes: [
        { count: 20, chance: 58.0 },
        { count: 30, chance: 23.2 },
        { count: 40, chance: 8.7 },
        { count: 50, chance: 4.6 },
        { count: 60, chance: 3.5 },
        { count: 100, chance: 1.2 },
        { count: 150, chance: 0.6 },
        { count: 200, chance: 0.3 },
      ],
    },
  }
];
/* --- js/data/Items/Tools/buzzsaw.js --- */
window.ITEM_TOOLS_BUZZSAW = [
  {
    name: "Buzzsaw",
    description: "Used to break the reinforced glass, decent melee weapon",
    location: "Ofy's Value Pawn",
    contractPrice: 2000,
    stats: {
      ammo: "1/8",
      ammoPrice: "$250 for 1",
      damage: "10 per 0.2s",
    }
  }
];
/* --- js/data/Items/Tools/skeleton-key.js --- */
window.ITEM_TOOLS_SKELETON_KEY = [
  {
    name: "Skeleton Key",
    description: "Used to open the door to fight the Crypt Keeper during the Halloween event.",
    possibleDrops: [
      "Special Mutants",
    ],
  }
];
/* --- js/data/Items/Tools/speakers-amulet.js --- */
window.ITEM_TOOLS_SPEAKERS_AMULET = [
  {
    name: "Speakers Amulet",
    description: "Used to speak to ghosts during the Halloween event.",
    location: "Badlands Church",
  }
];
/* --- js/data/Items/Tools/vault-cracker.js --- */
window.ITEM_TOOLS_VAULT_CRACKER = [
  {
    name: "Vault Cracker",
    description: "Used to open the Jewelry Store vaults, very useful",
    location: "Oasis City Port",
    contractPrice: 5000,
    stats: {
      ammo: "1/2",
      ammoPrice: "$5000 for 1",
    }
  }
];
/* --- js/data/missions/Bert/air-support.js --- */
window.MISSIONS_BERT_AIR_SUPPORT = [

  {
    id: "air-support",
    image: "air-support",
    title: "Air Support",
    location: "Police Station – Talk to Bert",
    description: "There's a lot of reasons to have a bird in the air. From rapid response to search and rescue and everything in between, a helicopter just makes everything easier.",
    howToComplete: "Provide air support for 20 minutes in a helicopter",
    difficulty: "EASY",
    missionType: "Bert",
    rewards: ["800 Police XP", "$30,000"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Bert/all-points-bulletin.js --- */
window.MISSIONS_BERT_ALL_POINTS_BULLETIN = [

  {
    id: "all-points-bulletin",
    image: "all-points-bulletin",
    title: "All Points Bulletin - Part 1",
    location: "Police Station – Talk to Bert",
    description: "These are the criminals on the Most Wanted list: they're the most dangerous of the bunch.\n\nIf you can manage to take them down, the reward is massive. Be careful though.",
    howToComplete: "Arrest 1 criminal with 5 stars and collect 10,000 of police bounty cash",
    difficulty: "EASY",
    missionType: "Bert",
    rewards: ["900 Police XP", "$30,000"],
    tipsAndInfo: []
  }

];

/* --- js/data/missions/Bert/bang-and-clear.js --- */
window.MISSIONS_BERT_BANG_AND_CLEAR = [

  {
    id: "bang-and-clear",
    image: "bang-and-clear",
    title: "Bang & Clear - Part 1",
    location: "Police Station – Talk to Bert",
    description: "Every raid is a risk: that's why we have to use every tool at our disposal. We use these non-lethal munitions to keep ourselves safe. Every once in a while a stun grenade ends up in a crib and people complain. That's life though. The baby probably had it coming to them.",
    howToComplete: "Arrest 5 criminals disoriented by flashbangs",
    difficulty: "EASY",
    missionType: "Bert",
    rewards: ["600 Police XP", "$20,000"],
    tipsAndInfo: []
  },

  {
    id: "bang-and-clear-2",
    image: "bang-and-clear",
    title: "Bang & Clear - Part 2",
    location: "Police Station – Talk to Bert",
    description: "Every raid is a risk: that's why we have to use every tool at our disposal. We use these non-lethal munitions to keep ourselves safe. Every once in a while a stun grenade ends up in a crib and people complain. That's life though. The baby probably had it coming to them.",
    howToComplete: "Arrest 15 criminals disoriented by flashbangs",
    difficulty: "EASY",
    missionType: "Bert",
    rewards: ["1,000 Police XP", "$60,000"],
    tipsAndInfo: []
  }
];

/* --- js/data/missions/Bert/bulletproof.js --- */
window.MISSIONS_BERT_BULLETPROOF = [

  {
    id: "bulletproof",
    image: "bulletproof",
    title: "Bulletproof",
    location: "Police Station – Talk to Bert",
    description: "The real weight of your armor doesn't come from the gear and ceramic plates, it's about what it does to your mind. It's a constant, physical reminder that you might be killed today. It warps your reality - and, pretty soon, everyone looks like an enemy, like a target. And that's how you look like to everyone else.",
    howToComplete: "Block 1000 bullets using shield",
    difficulty: "EASY",
    missionType: "Bert",
    rewards: ["400 Police XP", "$7,500"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Bert/calling-all-units.js --- */
window.MISSIONS_BERT_CALLING_ALL_UNITS = [
  {
    id: "calling-all-units",
    image: "calling-all-units",
    title: "Calling All Units",
    location: "Police Station – Talk to Bert",
    description: "We're seeing new reports of increased Syndicate activity. They're running together in bigger numbers now. You're going to need a big squad in order to deal with them safely.",
    howToComplete: "Make a police crew with 5 Roblox friends and arrest 20 syndicates",
    difficulty: "HARD",
    missionType: "Bert",
    rewards: ["1,000 Police XP", "$50,000"],
    tipsAndInfo: []
  }
];

/* --- js/data/missions/Bert/community-outreach.js --- */
window.MISSIONS_BERT_COMMUNITY_OUTREACH = [

  {
    id: "community-outreach",
    image: "community-outreach",
    title: "Community Outreach",
    location: "Police Station – Talk to Bert",
    description: "A big part of the job is putting on a friendly face for the community. Being there for your neighbors. Go out there, knock on some doors, and shake some hands. Get to know the people you're fighting for.",
    howToComplete: "Patrol Suncrest Hills and Oakwood Estate for 5 minutes",
    difficulty: "EASY",
    missionType: "Bert",
    rewards: ["150 Police XP", "$3,000"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Bert/con-air.js --- */
window.MISSIONS_BERT_CON_AIR = [

  {
    id: "con-air",
    image: "con-air",
    title: "Con Air",
    location: "Police Station – Talk to Bert",
    description: "We need you down at the airport ASAP: there's been a hijacking. A crew snuck into the cargo plane as it was refueling and took the controls.\n\nMake your way on before takeoff and thwart the robbery before they get away with the plane and everything in it.",
    howToComplete: "Patrol Cargo Plane for 30 minutes, arrest 10 criminals at Cargo Plane and collect 30,000 of police bounty cash",
    difficulty: "HARD",
    missionType: "Bert",
    rewards: ["1,100 Police XP", "$60,000"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Bert/cop-killer.js --- */
window.MISSIONS_BERT_COP_KILLER = [

  {
    id: "cop-killer",
    image: "cop-killer",
    title: "Cop Killer",
    location: "Police Station – Talk to Bert",
    description: "Cops aren't exactly popular. You never know who has it out for you. If you're not looking over your shoulder, one day someone will walk right up and shoot you in the back.",
    howToComplete: "Arrest 5 criminals for assaulting an officer",
    difficulty: "EASY",
    missionType: "Bert",
    rewards: ["400 Police XP", "$7,500"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Bert/counter-intel.js --- */
window.MISSIONS_BERT_COUNTER_INTEL = [

  {
    id: "counter-intel",
    image: "counter-intel",
    title: "Counter-Intel",
    location: "Police Station – Talk to Bert",
    description: "Ofy is an agent of a much larger criminal organization known as the Syndicate. We need to learn more, so it is time for you to go undercover. Infiltrate the Syndicate hideout and make a copy of any useful information you find.",
    howToComplete: "Locate the Criminal Hideout at the Badlands and seize the Syndicate Intel.",
    difficulty: "EASY",
    missionType: "Bert",
    rewards: ["150 Police XP", "$3,000"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Bert/dirty-money.js --- */
window.MISSIONS_BERT_DIRTY_MONEY = [
  {
    id: "dirty-money-1",
    image: "dirty-money-1",
    title: "Dirty Money - Part 1",
    location: "Police Station – Talk to Bert",
    description: "The intel you gathered suggests that Buck Moneymaker has ties to the Syndicate. He owns two banks: one downtown and one smaller bank in the Badlands. Raid them both.",
    howToComplete: "Raid both Downtown Bank and Badlands Bank for their files",
    difficulty: "EASY",
    missionType: "Bert",
    rewards: ["500 Police XP", "$5,000"],
    tipsAndInfo: [],
  },
  {
    id: "dirty-money-2",
    image: "dirty-money-2",
    title: "Dirty Money - Part 2",
    location: "Police Station – Talk to Bert",
    description: "A lot of money moves through this city - and not all of it is legitimate. Seize the inventory manifests for the Jewelry Store and the City Port. Let's see what they're hiding.",
    howToComplete: "Seize the inventory manifests for the Jewelry Store and the City Port",
    difficulty: "EASY",
    missionType: "Bert",
    rewards: ["750 Police XP", "$10,500"],
    tipsAndInfo: [],
  },
  {
    id: "dirty-money-3",
    image: "dirty-money-3",
    title: "Dirty Money - Part 3",
    location: "Police Station – Talk to Bert",
    description: "Buck is using the bank to launder his dirty money. Every so often he gets a big shipment of rare jewels and stores them in the main vault downtown. Raid the vault and bring back any evidence you find.",
    howToComplete: "Seize the inventory Sapphire Files and Ruby Files",
    difficulty: "EASY",
    missionType: "Bert",
    rewards: ["1,500 Police XP", "$50,500"],
    tipsAndInfo: [],
  },
];

/* --- js/data/missions/Bert/first-responder.js --- */
window.MISSIONS_BERT_FIRST_RESPONDER = [

  {
    id: "first-responder",
    image: "first-responder",
    title: "First Responder - Part 1",
    location: "Police Station – Talk to Bert",
    description: "Sometimes you're gonna be first on the scene. You won't have time to wait - you'll just have to act. People will need you to step up. Their lives will be in your hands.",
    howToComplete: "Revive 3 people",
    difficulty: "EASY",
    missionType: "Bert",
    rewards: ["150 Police XP", "$3,000"],
    tipsAndInfo: []
  },

  {
    id: "first-responder-2",
    image: "first-responder",
    title: "First Responder - Part 2",
    location: "Police Station – Talk to Bert",
    description: "Sometimes you're gonna be first on the scene. You won't have time to wait - you'll just have to act. People will need you to step up. Their lives will be in your hands.",
    howToComplete: "Revive 10 people",
    difficulty: "EASY",
    missionType: "Bert",
    rewards: ["500 Police XP", "$5,000"],
    tipsAndInfo: []
  },

  {
    id: "first-responder-3",
    image: "first-responder",
    title: "First Responder - Part 3",
    location: "Police Station – Talk to Bert",
    description: "Sometimes you're gonna be first on the scene. You won't have time to wait - you'll just have to act. People will need you to step up. Their lives will be in your hands.",
    howToComplete: "Revive 15 people",
    difficulty: "EASY",
    missionType: "Bert",
    rewards: ["800 Police XP", "$10,000"],
    tipsAndInfo: []
  },
];

/* --- js/data/missions/Bert/hot-pursuit.js --- */
window.MISSIONS_BERT_HOT_PURSUIT = [

  {
    id: "hot-pursuit",
    image: "hot-pursuit",
    title: "Hot Pursuit",
    location: "Police Station – Talk to Bert",
    description: "If you want to be effective in a high speed chase, you're going to have to master the pit maneuver. Position yourself behind their vehicle and slam their rear: they'll go spinning.",
    howToComplete: "Perform 3 successful PIT maneuvers",
    difficulty: "EASY",
    missionType: "Bert",
    rewards: ["150 Police XP", "$3,000"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Bert/introduction.js --- */
window.MISSIONS_BERT_INTRODUCTION = [

  {
    id: "introduction-bert",
    image: "introduction-bert",
    title: "Introduction - Bert",
    location: "Police Station – Talk to Bert",
    description: "Bert is the Captain of the Oasis City Police. Word is he's been looking for you specifically. Go meet him up at the Police Station and see what he wants. If it was that bad, you'd be in cuffs already.",
    howToComplete: "Go to the Police Station and talk to Bert",
    difficulty: "EASY",
    missionType: "Bert",
    rewards: ["150 Police XP", "$10,000"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Bert/loss-prevention.js --- */
window.MISSIONS_BERT_LOSS_PREVENTION = [

  {
    id: "loss-prevention",
    image: "loss-prevention",
    title: "Loss Prevention - Part 1",
    location: "Police Station – Talk to Bert",
    description: "We got a tip that a crew is going to hit the Pear Store. Go stake it out and roll in when they least expect it.",
    howToComplete: "Arrest 5 criminals at Pear Store and confiscate 3 PearTech items",
    difficulty: "EASY",
    missionType: "Bert",
    rewards: ["500 Police XP", "$5,000"],
    tipsAndInfo: []
  },

  {
    id: "loss-prevention-2",
    image: "loss-prevention",
    title: "Loss Prevention - Part 2",
    location: "Police Station – Talk to Bert",
    description: "We got a tip that a crew is going to hit the Pear Store. Go stake it out and roll in when they least expect it.",
    howToComplete: "PAtrol Pear Store for 15 minutes and confiscate 10 Gold PearTech items",
    difficulty: "MEDIUM",
    missionType: "Bert",
    rewards: ["700 Police XP", "$10,000"],
    tipsAndInfo: []
  }
];

/* --- js/data/missions/Bert/night-shift.js --- */
window.MISSIONS_BERT_NIGHT_SHIFT = [

  {
    id: "night-shift",
    image: "night-shift",
    title: "Night Shift",
    location: "Police Station – Talk to Bert",
    description: "Night-time is when all the real dangerous types come out. You're going to have to keep your wits about you. Go take a look around downtown at night and you'll see what I mean.",
    howToComplete: "Patrol Downtown at night for 30 minutes and arrest 10 Syndicates at night",
    difficulty: "EASY",
    missionType: "Bert",
    rewards: ["900 Police XP", "$50,000"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Bert/oasis-eight.js --- */
window.MISSIONS_BERT_OASIS_EIGHT = [

  {
    id: "oasis-eight",
    image: "oasis-eight",
    title: "Oasis Eight",
    location: "Police Station – Talk to Bert",
    description: "There's a robbery in progress at the jewelry store. Manager tells us they're after the store's most prized possession: a huge diamond. Get down there and stop them before it's too late.",
    howToComplete: "Patrol Jewelry Store for 60 minutes, dismantle 10 drills, and confiscate the Diamond.",
    difficulty: "MEDIUM",
    missionType: "Bert",
    rewards: ["1,400 Police XP", "$100,000"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Bert/officer-down.js --- */
window.MISSIONS_BERT_OFFICER_DOWN = [

  {
    id: "officer-down",
    image: "officer-down",
    title: "Officer Down - Part 1",
    location: "Police Station – Talk to Bert",
    description: "Fight or flight. That's when your stomach overrides your brain - and forces you to act. No matter how bad it looks, no matter how afraid you get: never leave your brothers and sisters behind. That's our code.",
    howToComplete: "Revive 10 officers under fire",
    difficulty: "MEDIUM",
    missionType: "Bert",
    rewards: ["600 Police XP", "$15,000"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Bert/on-patrol.js --- */
window.MISSIONS_BERT_ON_PATROL = [

  {
    id: "on-patrol",
    image: "on-patrol",
    title: "On Patrol - Part 1",
    location: "Police Station – Talk to Bert",
    description: "You're only as effective as the man sitting next to you. Surround yourself with the best and you will become the best. Build a crew of people that have your back, soldiers you trust. Then you'll be invincible.",
    howToComplete: "Play with your crew for 20 minutes and patrol Jewelry Store for 10 minutes",
    difficulty: "EASY",
    missionType: "Bert",
    rewards: ["600 Police XP", "$15,000"],
    tipsAndInfo: []
  },

  {
    id: "on-patrol-2",
    image: "on-patrol",
    title: "On Patrol - Part 2",
    location: "Police Station – Talk to Bert",
    description: "You're only as effective as the man sitting next to you. Surround yourself with the best and you will become the best. Build a crew of people that have your back, soldiers you trust. Then you'll be invincible.",
    howToComplete: "Play with your crew for 1 hour total, patrol Bank for 20 minutes total and arrest 3 criminals at Bank",
    difficulty: "EASY",
    missionType: "Bert",
    rewards: ["900 Police XP", "$15,000"],
    tipsAndInfo: []
  },

  {
    id: "on-patrol-3",
    image: "on-patrol",
    title: "On Patrol - Part 3",
    location: "Police Station – Talk to Bert",
    description: "You're only as effective as the man sitting next to you. Surround yourself with the best and you will become the best. Build a crew of people that have your back, soldiers you trust. Then you'll be invincible.",
    howToComplete: "Play with your crew for 4 hour total, patrol Downtown for 30 minutes total and arrest 10 criminals at Downtown",
    difficulty: "EASY",
    missionType: "Bert",
    rewards: ["1,100 Police XP", "$40,000"],
    tipsAndInfo: []
  },

  {
    id: "on-patrol-7",
    image: "on-patrol",
    title: "On Patrol - Part 7",
    location: "Police Station – Talk to Bert",
    description: "You're only as effective as the man sitting next to you. Surround yourself with the best and you will become the best. Build a crew of people that have your back, soldiers you trust. Then you'll be invincible.",
    howToComplete: "Play with your crew for 72 hours, dismantle 5 drills, and arrest 25 criminals at Jewelry Store.",
    difficulty: "HARD",
    missionType: "Bert",
    rewards: ["3,600 Police XP", "$1,000,000"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Bert/police-sharpshooter.js --- */
window.MISSIONS_BERT_POLICE_SHARPSHOOTER = [
  {
    id: "police-sharpshooter",
    image: "police-sharpshooter",
    title: "Police Sharpshooter - Part 1",
    location: "Police Station – Talk to Bert",
    description: "It's time to prove your marksmanship. Take out targets from over 100m away using a high-powered rifle. You know what Whitman and Oswald had in common? They were both marine snipers, trained right here in the U.S. of A. With a little training, you'll be able to do the same thing.",
    howToComplete: "Take down 10 criminals from over 100m away",
    difficulty: "HARD",
    missionType: "Bert",
    rewards: ["1,100 Police XP", "$60,000"],
    tipsAndInfo: []
  }
];

/* --- js/data/missions/Bert/public-relations.js --- */
window.MISSIONS_BERT_PUBLIC_RELATIONS = [

  {
    id: "public-relations-1",
    image: "public-relations-1",
    title: "Public Relations - Part 1",
    location: "Police Station – Talk to Bert",
    description: "It's time to trade in that boring cruiser of yours for something more exciting. Our image, as a department, is important. What else are we going to do with all that tax money?",
    howToComplete: "Patrol for 30 minutes in a Contender",
    difficulty: "EASY",
    missionType: "Bert",
    rewards: ["250 Police XP", "$5,000"],
    tipsAndInfo: []
  },

  {
    id: "public-relations-2",
    image: "public-relations-2",
    title: "Public Relations - Part 2",
    location: "Police Station – Talk to Bert",
    description: "It's time to trade in that boring cruiser of yours for something more exciting. Our image, as a department, is important. What else are we going to do with all that tax money?",
    howToComplete: "Patrol for 30 minutes in a Vanguard",
    difficulty: "MEDIUM",
    missionType: "Bert",
    rewards: ["400 Police XP", "$7,500"],
    tipsAndInfo: []
  },

  {
    id: "public-relations-3",
    image: "public-relations-3",
    title: "Public Relations - Part 3",
    location: "Police Station – Talk to Bert",
    description: "It's time to trade in that boring cruiser of yours for something more exciting. Our image, as a department, is important. What else are we going to do with all that tax money?",
    howToComplete: "Patrol for 30 minutes in a Pulse 477",
    difficulty: "EASY",
    missionType: "Bert",
    rewards: ["600 Police XP", "$15,000"],
    tipsAndInfo: []
  },

  {
    id: "public-relations-4",
    image: "public-relations-4",
    title: "Public Relations - Part 4",
    location: "Police Station – Talk to Bert",
    description: "It's time to trade in that boring cruiser of yours for something more exciting. Our image, as a department, is important. What else are we going to do with all that tax money?",
    howToComplete: "Patrol for 30 minutes in a Zorvello",
    difficulty: "MEDIUM",
    missionType: "Bert",
    rewards: ["900 Police XP", "$30,000"],
    tipsAndInfo: []
  }
];

/* --- js/data/missions/Bert/rough-cargo.js --- */
window.MISSIONS_BERT_ROUGH_CARGO = [

  {
    id: "rough-cargo",
    image: "rough-cargo",
    title: "Rough Cargo",
    location: "Police Station – Talk to Bert",
    description: "Word around town is the Syndicate is going after military airdrops. We can't let them get access to that kind of hardware. Go to the airport and seize the flight log so we can make it there first.",
    howToComplete: "Seize the fligh logs at the airport inside the tower and arrest 15 criminals near an airdrop",
    difficulty: "EASY",
    missionType: "Bert",
    rewards: ["1700 Police XP", "$100,000"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Bert/search-and-seizure.js --- */
window.MISSIONS_BERT_SEARCH_AND_SEIZURE = [

  {
    id: "search-and-seizure",
    image: "search-and-seizure",
    title: "Search & Seizure - Part 1",
    location: "Police Station – Talk to Bert",
    description: "These scumbags are just running around with bags of stolen gear - as if we don't have eyes. Go out there and shake them down. If they ask you for a warrant, just give me a call.",
    howToComplete: "Confiscate $2,000 worth of stolen goods",
    difficulty: "EASY",
    missionType: "Bert",
    rewards: ["800 Police XP", "$5,000"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Bert/service-fee.js --- */
window.MISSIONS_BERT_SERVICE_FEE = [

  {
    id: "service-fee",
    image: "service-fee",
    title: "Service Fee",
    location: "Police Station – Talk to Bert",
    description: "Gas station ATMs are a prime target for criminals. It's easy money - until you get caught. Patrol gas stations and look for any suspicious activity.",
    howToComplete: "Patrol Gas Stations for 5 minutes, arrest 1 criminal for ATM robbery.",
    difficulty: "EASY",
    missionType: "Bert",
    rewards: ["150 Police XP", "$3,000"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Bert/smash-and-grab.js --- */
window.MISSIONS_BERT_SMASH_AND_GRAB = [

  {
    id: "smash-and-grab",
    image: "smash-and-grab",
    title: "Smash & Grab - Part 1",
    location: "Police Station – Talk to Bert",
    description: "Suit up: we received another call. Jewelry heist in progress. Armed suspects. Bring them back in cuffs, and don't forget the jewelry either.",
    howToComplete: "Patrol Jewelry Store for 20 minutes and confiscate 10 jewelry items",
    difficulty: "EASY",
    missionType: "Bert",
    rewards: ["400 Police XP", "$5,000"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Bert/stolen-goods.js --- */
window.MISSIONS_BERT_STOLEN_GOODS = [

  {
    id: "stolen-goods",
    image: "stolen-goods",
    title: "Stolen Goods",
    location: "Police Station – Talk to Bert",
    description: "We received a tip about a shady pawn shop peddling stolen goods. I've had my eyes on this spineless crook for a while. Go down there and sweat him.",
    howToComplete: "Interrogate Ofy as Police and seize the stolen goods.",
    difficulty: "EASY",
    missionType: "Bert",
    rewards: ["150 Police XP", "$3,000"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Bert/tactical-unit.js --- */
window.MISSIONS_BERT_TACTICAL_UNIT = [

  {
    id: "tactical-unit",
    image: "tactical-unit",
    title: "Tactical Unit",
    location: "Police Station – Talk to Bert",
    description: "It's time to familiarize yourself with special weapons and tactics, S.W.A.T.\n\nHostage rescue. High-risk warrants and standoffs. Counter-terrorism. These all require specialized tools, and a unique approach.",
    howToComplete: "Take down 10 criminals using P90",
    difficulty: "EASY",
    missionType: "Bert",
    rewards: ["900 Police XP", "$50,000"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Bert/the-italian-job.js --- */
window.MISSIONS_BERT_THE_ITALIAN_JOB = [

  {
    id: "the-italian-job",
    image: "the-italian-job",
    title: "The Italian Job",
    location: "Police Station – Talk to Bert",
    description: "We got a call of a heist happening downtown at the central bank. Gold is their target - don't let them get away.",
    howToComplete: "Patrol Bank for 30 minutes, arrest 10 criminals and confiscate 5 Gold bars",
    difficulty: "MEDIUM",
    missionType: "Bert",
    rewards: ["600 Police XP", "$20,000"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Bert/when-pigs-fly.js --- */
window.MISSIONS_BERT_WHEN_PIGS_FLY = [

  {
    id: "when-pigs-fly",
    image: "when-pigs-fly",
    title: "When Pigs Fly",
    location: "Police Station – Talk to Bert",
    description: "Criminals freeze up when the spotlight is on them. They hear the loudspeaker and the dogs and they know their time is up. Where do you even go when we're bearing down on you from the sky like that?",
    howToComplete: "Purchase the Maverick and provide air support for 60 minutes.",
    difficulty: "MEDIUM",
    missionType: "Bert",
    rewards: ["1,400 Police XP", "$300,000"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Christmas/jingle-balls.js --- */
window.MISSIONS_CHRISTMAS_JINGLE_BALLS = [

  {
    id: "jingle-balls",
    image: "jingle-balls",
    title: "Jingle Balls - Part 1",
    location: "Park – Talk to Santa",
    description: "Mrs. Claus doesn't think our tree is fancy enough... In the spirit of Christmas, can you find me some ornaments?",
    howToComplete: "Give Santa 5 Red Ornaments, 5 Green Ornaments, and 5 Blue Ornaments.",
    difficulty: "CHRISTMAS",
    missionType: "Christmas",
    rewards: ["$40,000", "Christmas 2025 Plate"],
    tipsAndInfo: []
  },

  {
    id: "jingle-balls-2",
    image: "jingle-balls",
    title: "Jingle Balls - Part 2",
    location: "Park – Talk to Santa",
    description: "Mrs. Claus doesn't think our tree is fancy enough... In the spirit of Christmas, can you find me some extra expensive ornaments?",
    howToComplete: "Give Santa 8 Gold Ornaments, 2 White Ornaments, and 1 Diamond.",
    difficulty: "CHRISTMAS",
    missionType: "Christmas",
    rewards: ["$250,000", "Nutcracker Furniture"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Christmas/santas-helper.js --- */
window.MISSIONS_CHRISTMAS_SANTAS_HELPER = [

  {
    id: "santas-helper",
    image: "santas-helper",
    title: "Santas Helper",
    location: "Park – Talk to Santa",
    description: "I was flying over the mountains into the city and a gust of wind knocked my sleigh and presents out of the sky! Please, help me find them! Christmas depends on it!",
    howToComplete: "Give Santa 1 Small Present, 1 Big Present, and 1 Huge Present.",
    difficulty: "CHRISTMAS",
    missionType: "Christmas",
    rewards: ["$25,000"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Christmas/toy-drive.js --- */
window.MISSIONS_CHRISTMAS_TOY_DRIVE = [

  {
    id: "1-toy-drive",
    image: "1-toy-drive",
    title: "Toy Drive- Part 1",
    location: "Park – Talk to Santa",
    description: "It turns out there were some priceless toys in this year's presents that I can't afford to lose. Bring them back to me and I'll make it worth your while!",
    howToComplete: "Give Santa 1 Nutcracker, 1 Candy Cane, and 1 Gold Phone.",
    difficulty: "CHRISTMAS",
    missionType: "Christmas",
    rewards: ["$60,000", "LED Reindeer Furniture"],
    tipsAndInfo: [],
  },

  {
    id: "2-toy-drive",
    image: "2-toy-drive",
    title: "Toy Drive - Part 2",
    location: "Park – Talk to Santa",
    description: "Kids are getting more and more spoiled every year! These toys will be harder to find, but I'll put in a good word for you with the Easter Bunny if you succeed!",
    howToComplete: "Give Santa 1 GPU, 1 Gold Book, and 1 Snow Globe.",
    difficulty: "CHRISTMAS",
    missionType: "Christmas",
    rewards: ["$100,000", "Snowflake Rims"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Dan/forbidden-meat.js --- */
window.MISSIONS_DAN_FORBIDDEN_MEAT = [

  {
    id: "forbidden-meat",
    image: "forbidden-meat",
    title: "Forbidden Meat",
    location: "Dans Diner – Talk to Dan",
    description: "Business has been rough lately: meat prices have skyrocketed. If you can help find an alternative supply, we'll be able to stay open. Find a good meat source, and use the grinder in the back room to see if it makes for good burger meat.",
    howToComplete: "Put a player inside the meat grinder to make them into burgers.",
    difficulty: "MEDIUM",
    missionType: "Dan",
    rewards: ["$20,000", "Meat Grinder Furniture"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Easter/syndicegg.js --- */
window.MISSIONS_EASTER_SYNDICEGG = [

  {
    id: "syndicegg",
    image: "syndicegg",
    title: "Syndicegg",
    location: "Park – Talk to The Easter Bunny",
    description: "Word around town is you've been looking for eggs. I can hook you up, but you're going to need to do some stuff for me first.",
    howToComplete: "Sell $200,000 worth of loot to Sir B. Eliminate 1 Police with Golden Deagle, Rob 1 Gold Vault, Play with your crew for 24 hours.",
    difficulty: "EASTER",
    missionType: "Easter",
    rewards: [],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Easter/the-egg-hunt.js --- */
window.MISSIONS_EASTER_THE_EGG_HUNT = [

  {
    id: "the-egg-hunt",
    image: "the-egg-hunt",
    title: "The Egg Hunt - Part 1",
    location: "Park – Talk to The Easter Bunny",
    description: "i'm looking for my eggs, have you seen them??? i've been looking all over!! if you can find them, i have lots of cool rewards!!! :O",
    howToComplete: "Give the Easter Bunny 6 Eggs.",
    difficulty: "EASTER",
    missionType: "Easter",
    rewards: ["Easter Plate 2026", "$50,000"],
    tipsAndInfo: []
  },

  {
    id: "the-egg-hunt-2",
    image: "the-egg-hunt",
    title: "The Egg Hunt - Part 2",
    location: "Park – Talk to The Easter Bunny",
    description: "i'm looking for my eggs, have you seen them??? i've been looking all over!! if you can find them, i have lots of cool rewards!!! :O",
    howToComplete: "Give the Easter Bunny 12 Eggs.",
    difficulty: "EASTER",
    missionType: "Easter",
    rewards: ["Easter Bag", "$125,000"],
    tipsAndInfo: []
  },

  {
    id: "the-egg-hunt-3",
    image: "the-egg-hunt",
    title: "The Egg Hunt - Part 3",
    location: "Park – Talk to The Easter Bunny",
    description: "i'm looking for my eggs, have you seen them??? i've been looking all over!! if you can find them, i have lots of cool rewards!!! :O",
    howToComplete: "Give the Easter Bunny 18 Eggs.",
    difficulty: "EASTER",
    missionType: "Easter",
    rewards: ["Bunny Ears Car Mod", "2026 Egg Hunt Trophy Furniture", "$125,000"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Erik/artisan.js --- */
window.MISSIONS_ERIK_ARTISAN = [

  {
    id: "artisan",
    image: "artisan",
    title: "Artisan - Part 1",
    location: "Criminal Outpost – Talk to Erik",
    description: "I've been brainstorming some ideas for gun modifications, but I'm too busy to test them myself. I want you to follow these instructions exactly, test them out, and then get back to me: Mod UMP 45 with Holographic Sight and a Tactical Laser.",
    howToComplete: "Mod the UMP 45 with a Holographic Sight and a Tactical Laser.",
    difficulty: "EASY",
    missionType: "Erik",
    rewards: ["$20,000"],
    tipsAndInfo: []
  },

  {
    id: "artisan-2",
    image: "artisan",
    title: "Artisan - Part 2",
    location: "Criminal Outpost – Talk to Erik",
    description: "Back for more? Let's get to it. Same as last time: set up the gun, test it out, and head back here. Mod the Model 870 with 12 Gauge Slugs and Vertical Foregrip.",
    howToComplete: "Mod the Model 870 with 12 Gauge Slugs and a Vertical Foregrip.",
    difficulty: "EASY",
    missionType: "Erik",
    rewards: ["$25,000"],
    tipsAndInfo: []
  },

  {
    id: "artisan-3",
    image: "artisan",
    title: "Artisan - Part 3",
    location: "Criminal Outpost – Talk to Erik",
    description: "Let's get right into it. Set up the gun, test it out, and come back: Mod Uzi with Mono Suppressor and Uzi Stock.",
    howToComplete: "Mod the Uzi with a Mono Suppressor and an Uzi Stock.",
    difficulty: "EASY",
    missionType: "Erik",
    rewards: ["$40,000"],
    tipsAndInfo: []
  },

  {
    id: "artisan-4",
    image: "artisan",
    title: "Artisan - Part 4",
    location: "Criminal Outpost – Talk to Erik",
    description: "Let's get right into it. Set up the gun, test it out, and come back: Bring me a modded AK-47 with Mono Suppressor, Tactical Laser, and Horizontal Foregrip.",
    howToComplete: "Mod the AK-47 with a Mono Suppressor, a Tactical Laser, and a Horizontal Foregrip.",
    difficulty: "MEDIUM",
    missionType: "Erik",
    rewards: ["$60,000"],
    tipsAndInfo: []
  },

  {
    id: "artisan-5",
    image: "artisan",
    title: "Artisan - Part 5",
    location: "Criminal Outpost – Talk to Erik",
    description: "Let's get right into it. Set up the gun, test it out, and come back: Bring me a modded Glock 18c with Pistol Suppressor, Reflex Sight and Glock Stock.",
    howToComplete: "Mod the Glock 18c with a Pistol Suppressor, a Reflex Sight, and a Glock Stock.",
    difficulty: "MEDIUM",
    missionType: "Erik",
    rewards: ["$75,000"],
    tipsAndInfo: []
  },

  {
    id: "artisan-6",
    image: "artisan",
    title: "Artisan - Part 6",
    location: "Criminal Outpost – Talk to Erik",
    description: "Let's get right into it. Set up the gun, test it out, and come back: Bring me a modded M4A1 with ACOG, Horizontal Foregrip, and Tactical Laser.",
    howToComplete: "Mod the M4A1 with an ACOG, a Horizontal Foregrip, and a Tactical Laser.",
    difficulty: "HARD",
    missionType: "Erik",
    rewards: ["$85,000"],
    tipsAndInfo: []
  },

  {
    id: "artisan-7",
    image: "artisan",
    title: "Artisan - Part 7",
    location: "Criminal Outpost – Talk to Erik",
    description: "Let's get right into it. Set up the gun, test it out, and come back: Bring me a modded AWM with Reflex Sight, Mono Suppressor and Tactical Laser.",
    howToComplete: "Mod the AWM with a Reflex Sight, a Mono Suppressor, and a Tactical Laser.",
    difficulty: "HARD",
    missionType: "Erik",
    rewards: ["$100,000"],
    tipsAndInfo: []
  },

  {
    id: "artisan-8",
    image: "artisan",
    title: "Artisan - Part 8",
    location: "Criminal Outpost – Talk to Erik",
    description: "Let's get right into it. Set up the gun, test it out, and come back: Bring me a modded M60 with Rifle Scope and M60 Bipod.",
    howToComplete: "Mod the M60 with a Rifle Scope and an M60 Bipod.",
    difficulty: "HARD",
    missionType: "Erik",
    rewards: ["$200,000"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Game/bank-heist.js --- */
window.MISSIONS_GAME_BANK_HEIST = [

  {
    id: "bank-heist",
    image: "bank-heist",
    title: "Bank Heist",
    location: "Tutorial",
    description: "We've been watching you. Don't know who we are? Good, let's keep it that way for now. If you want to be a real criminal, you're going to have to prove you're worthy by doing a big job. Hit the central bank downtown and that will get you our respect.",
    howToComplete: "Locate the Bank, use the elevator, rob the vault, and escape.",
    difficulty: "EASY",
    missionType: "Game",
    rewards: ["$5,000"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Game/get-rolling.js --- */
window.MISSIONS_GAME_GET_ROLLING = [

  {
    id: "get-rolling",
    image: "get-rolling",
    title: "Get Rolling",
    location: "Tutorial",
    description: "Navigating the terrain of the Oasis is challenging, so let's get you a new set of wheels. Go to the Bayview Dealership and ask for Cody. He'll be expecting you.",
    howToComplete: "Locate the Dealership, talk to Cody, and purchase the Nomad for free.",
    difficulty: "EASY",
    missionType: "Game",
    rewards: ["$5,000"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Military/introduction.js --- */
window.MISSIONS_MILITARY_INTRODUCTION = [

  {
    id: "introduction-chief",
    image: "introduction-chief",
    title: "Introduction - Chief",
    location: "Fort Emberreach – Talk to Chief",
    description: "Chief is the leader of the military cell at Fort Emberreach. Rumor has it he's the one who took over things there after the Vortex corporation abandoned the base. Go to Fort Emberreach and establish contact.",
    howToComplete: "Go to Fort Emberreach and talk to Chief",
    difficulty: "EASY",
    missionType: "Military",
    rewards: ["150 Military XP", "$10,000"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Military/lab-raider.js --- */
window.MISSIONS_MILITARY_LAB_RAIDER = [

  {
    id: "lab-raider",
    image: "lab-raider",
    title: "Lab Raider",
    location: "Fort Emberreach – Talk to Chief",
    description: "Deep in the lab, Vortex was doing some crazy experiments. I don't even understand what they were doing with some of this stuff. That's not for me to think about though. People will pay up for these as anomalies, so let's get crackin'!",
    howToComplete: "Find Suspicious Cake; Find Neutrino Cola; Find Void Rose",
    difficulty: "MEDIUM",
    missionType: "Military",
    rewards: ["500 Military XP", "$8,000"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Military/lab-smuggler.js --- */
window.MISSIONS_MILITARY_LAB_SMUGGLER = [

  {
    id: "lab-smuggler",
    image: "lab-smuggler-1",
    title: "Lab Smuggler - Part 1",
    location: "Fort Emberreach – Talk to Chief",
    description: "Get in there, grab anything that looks worthwhile, and get back out before the place seals shut. Bring it all to me and I'll get in touch with buyers. Let's make some money!",
    howToComplete: "Sell $30,000 worth of military loot to Chief",
    difficulty: "EASY",
    missionType: "Military",
    rewards: ["200 Military XP", "$10,000"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Military/restore-power.js --- */
window.MISSIONS_MILITARY_RESTORE_POWER = [

  {
    id: "restore-power",
    image: "restore-power",
    title: "Restore Power - Part 1",
    location: "Fort Emberreach – Talk to Chief",
    description: "We need you to spearhead our bunker assault – right now it's impossible for us to maneuver down there. Get in there, get the power on, and clear us a path.",
    howToComplete: "Locate Bunker 01; Restore floor power",
    difficulty: "MEDIUM",
    missionType: "Military",
    rewards: ["250 Military XP", "$7,500"],
    tipsAndInfo: []
  },
  {
    id: "restore-power-2",
    image: "restore-power-2",
    title: "Restore Power - Part 2",
    location: "Fort Emberreach – Talk to Chief",
    description: "We need you to spearhead our bunker assault – right now it's impossible for us to maneuver down there. Get in there, get the power on, and clear us a path.",
    howToComplete: "Reach Floor 2; Power on all 6 electrical panels",
    difficulty: "MEDIUM",
    missionType: "Military",
    rewards: ["400 Military XP", "$12,000"],
    tipsAndInfo: []
  }

];

/* --- js/data/missions/Military/supply-hunt.js --- */
window.MISSIONS_MILITARY_SUPPLY_HUNT = [

  {
    id: "supply-hunt",
    image: "supply-hunt",
    title: "Supply Hunt",
    location: "Fort Emberreach – Talk to Chief",
    description: "We're stretched thin down there: our supply chain isn't looking so hot. We're going to have to cannibalize the bunker for supplies. Break open those storage crates and let's see what we can find.",
    howToComplete: "Open 40 Green Military Cargo Crates; Open 5 Red Military Cargo Crates",
    difficulty: "MEDIUM",
    missionType: "Military",
    rewards: ["300 Military XP", "$6,000"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Military/tank-buster.js --- */
window.MISSIONS_MILITARY_TANK_BUSTER = [

  {
    id: "tank-buster",
    image: "tank-buster",
    title: "Tank Buster - Part 1",
    location: "Fort Emberreach – Talk to Chief",
    description: "We've got a problem: a big one. After Vortex pulled out, they left their stupid automated defense tank behind. We can't make a move on the bunker until we take that thing out. Hit it hard: aim for the sides and back corners, it will do the trick.",
    howToComplete: "Kill the Fort Emberreach tank 1 time",
    difficulty: "MEDIUM",
    missionType: "Military",
    rewards: ["200 Military XP", "$3,000"],
    tipsAndInfo: [],
  },
  {
    id: "tank-buster-2",
    image: "tank-buster",
    title: "Tank Buster - Part 2",
    location: "Fort Emberreach – Talk to Chief",
    description: "We've got a problem: a big one. After Vortex pulled out, they left their stupid automated defense tank behind. We can't make a move on the bunker until we take that thing out. Hit it hard: aim for the sides and back of it with explosives. It'll do the trick.",
    howToComplete: "Kill the Fort Emberreach tank 5 times",
    difficulty: "MEDIUM",
    missionType: "Military",
    rewards: ["500 Military XP", "$8,000"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Sir B/contraband.js --- */
window.MISSIONS_SIR_B_CONTRABAND = [

  {
    id: "contraband",
    image: "contraband",
    title: "Contraband - Part 1",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "We have some clients looking to procure powerful firearms. Ghost guns only, no serial numbers, nothing store bought. When you find them, sell them to Rod at the port. He'll facilitate the transaction.",
    howToComplete: "Sell 1 found Uzi, 1 found UMP 45, and 1 found AK-47 to Rod at the port.",
    difficulty: "EASY",
    missionType: "Sir. B",
    rewards: ["400 Syndicate XP", "$10,000"],
    tipsAndInfo: []
  },

  {
    id: "contraband-2",
    image: "contraband",
    title: "Contraband - Part 2",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "We have some clients looking to procure powerful firearms. Ghost guns only, no serial numbers, nothing store bought. When you find them, sell them to Rod at the port. He'll facilitate the transaction.",
    howToComplete: "Sell 1 found Glock 18c, 1 found Benelli M1014, and 1 found SPAS-12 to Rod at the port.",
    difficulty: "MEDIUM",
    missionType: "Sir. B",
    rewards: ["650 Syndicate XP", "$15,000"],
    tipsAndInfo: []
  },

  {
    id: "contraband-3",
    image: "contraband",
    title: "Contraband - Part 3",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "We have some clients looking to procure powerful firearms. Ghost guns only, no serial numbers, nothing store bought. When you find them, sell them to Rod at the port. He'll facilitate the transaction.",
    howToComplete: "Sell 1 found AWM, 1 found RPG-7, and 1 found ARX-160 to Rod at the port.",
    difficulty: "MEDIUM",
    missionType: "Sir. B",
    rewards: ["1,050 Syndicate XP", "$30,000"],
    tipsAndInfo: []
  },

  {
    id: "contraband-4",
    image: "contraband",
    title: "Contraband - Part 4",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "We have some clients looking to procure powerful firearms. Ghost guns only, no serial numbers, nothing store bought. When you find them, sell them to Rod at the port. He'll facilitate the transaction.",
    howToComplete: "Sell 1 found M60 and 1 found Kriss Vector to Rod at the port.",
    difficulty: "HARD",
    missionType: "Sir. B",
    rewards: ["1,400 Syndicate XP", "$50,000"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Sir B/crime-squad.js --- */
window.MISSIONS_SIR_B_CRIME_SQUAD = [

  {
    id: "crime-squad",
    image: "crime-squad",
    title: "Crime Squad - Part 1",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "The Syndicate is growing - it's time you become a squad leader. Recruit others to the cause. We're going to need all the help we can get.",
    howToComplete: "Make a crew with a friend and play with them, then return to Sir B.",
    difficulty: "EASY",
    missionType: "Sir. B",
    rewards: ["350 Syndicate XP", "$15,000"],
    tipsAndInfo: []
  },

  {
    id: "crime-squad-2",
    image: "crime-squad",
    title: "Crime Squad - Part 2",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "You're part of a brotherhood now. From now on until the day you die, wherever you are, every member of the Syndicate is your brother. People die. The Syndicate lives forever.",
    howToComplete: "Play with your crew for 60 minutes, rob 2 Vaults, and crack 1 Jewelry Vault.",
    difficulty: "EASY",
    missionType: "Sir. B",
    rewards: ["500 Syndicate XP", "$25,000"],
    tipsAndInfo: []
  },

  {
    id: "crime-squad-3",
    image: "crime-squad",
    title: "Crime Squad - Part 3",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Your squad has been selected for a special operation. Hit the big ones: the bank and the jewelry store.",
    howToComplete: "Play with your crew for 4 hours, Rob 6 Vaults, and Crack 3 Jewelry Vaults.",
    difficulty: "MEDIUM",
    missionType: "Sir. B",
    rewards: ["900 Syndicate XP", "$40,000"],
    tipsAndInfo: []
  },

  {
    id: "crime-squad-4",
    image: "crime-squad",
    title: "Crime Squad - Part 4",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Your squad is being deployed on a jewelry store operation. Crack the vault and kill any cops standing in your way.",
    howToComplete: "Play with your crew for 6 hours, Eliminate 10 police while wanted, and Crack 5 Jewelry Vaults.",
    difficulty: "MEDIUM",
    missionType: "Sir. B",
    rewards: ["1,400 Syndicate XP", "$60,000"],
    tipsAndInfo: []
  },

  {
    id: "crime-squad-5",
    image: "crime-squad",
    title: "Crime Squad - Part 5",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Today you're being sent directly into enemy territory. Deploy your squad to Fort Emberreach and hack the secure crates. Kill everyone you see.",
    howToComplete: "Play with your crew for 12 hours, Hack 3 Secure Crates",
    difficulty: "MEDIUM",
    missionType: "Sir. B",
    rewards: ["1,600 Syndicate XP", "$80,000"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Sir B/data-disk.js --- */
window.MISSIONS_SIR_B_DATA_DISK = [

  {
    id: "data-disk",
    image: "data-disk",
    title: "Data Disk",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "One of my agents was en route with critical information when their plane suddenly crash-landed... no survivors. The plane went down somewhere around Frostspire Summit. Find out what happened and retrieve the data.",
    howToComplete: "Locate the Crash Site and find the Data Disk.",
    difficulty: "EASY",
    missionType: "Sir. B",
    rewards: ["200 Syndicate XP", "$5,000"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Sir B/diamonds-and-pearls.js --- */
window.MISSIONS_SIR_B_DIAMONDS_AND_PEARLS = [

  {
    id: "diamonds-and-pearls",
    image: "diamonds-and-pearls",
    title: "Diamonds And Pearls",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Another order for Ofy. Sell a bag to Ofy containing 6 Pearl Necklaces and 2 Diamonds - all at once.",
    howToComplete: "Sell Ofy a bag containing 6 Pearl Necklaces and 2 Diamonds, all at once.",
    difficulty: "HARD",
    missionType: "Sir. B",
    rewards: ["2,200 Syndicate XP", "$50,000"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Sir B/fence.js --- */
window.MISSIONS_SIR_B_FENCE = [

  {
    id: "fence",
    image: "fence",
    title: "Fence - Part 1",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "You're gonna need connections to survive and make a name for yourself as a criminal. Money talks. Work with my associate Ofy and sell $10,000 worth of stolen goods through the pawn shop.",
    howToComplete: "Sell $10,000 worth of stolen goods to Ofy at the pawn shop.",
    difficulty: "EASY",
    missionType: "Sir. B",
    rewards: ["100 Syndicate XP", "$3,000"],
    tipsAndInfo: []
  },

  {
    id: "fence-2",
    image: "fence",
    title: "Fence - Part 2",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "That was a good start, but now let's up the ante. This time, sell $30,000 worth of stolen goods through the pawn shop. Pull off bigger jobs, get paid more. That's the name of the game.",
    howToComplete: "Sell $30,000 worth of stolen goods through the pawn shop.",
    difficulty: "EASY",
    missionType: "Sir. B",
    rewards: ["150 Syndicate XP", "$7,500"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Sir B/front-toward-enemy.js --- */
window.MISSIONS_SIR_B_FRONT_TOWARD_ENEMY = [

  {
    id: "front-toward-enemy",
    image: "front-toward-enemy",
    title: "Front Toward Enemy",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "We're going to need some more firepower. Establish a broker contract for the purchase of RPG-7 rocket launchers.",
    howToComplete: "Unlock the RPG-7 contract and turn in to Sir B.",
    difficulty: "MEDIUM",
    missionType: "Sir. B",
    rewards: ["600 Syndicate XP", "$20,000"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Sir B/fuel-depot.js --- */
window.MISSIONS_SIR_B_FUEL_DEPOT = [

  {
    id: "fuel-depot",
    image: "fuel-depot",
    title: "Fuel Depot",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "We've been in the shadows for far too long. I think it's time we come out of hiding. I want to put a real scare into those cops, so let's make some fireworks. Fuel Tankers are the target. You'll need explosives to really make them go boom. Find 3 different tankers and light them up.",
    howToComplete: "Destroy 3 of the 5 tankers located at the Bank, Military, Airport, Gas Station (near Pawn Shop), and Crystal Resort.",
    difficulty: "EASY",
    missionType: "Sir. B",
    rewards: ["$25,000"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Sir B/gem-collector.js --- */
window.MISSIONS_SIR_B_GEM_COLLECTOR = [

  {
    id: "gem-collector",
    image: "gem-collector",
    title: "Gem Collector - Part 1",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "There's high demand for rare gems on the black market. If you can bring me some, I'll make it worth your while.",
    howToComplete: "Find 10 Sapphires and bring them to Sir B.",
    difficulty: "EASY",
    missionType: "Sir. B",
    rewards: ["400 Syndicate XP", "$8,000"],
    tipsAndInfo: []
  },

  {
    id: "gem-collector-2",
    image: "gem-collector",
    title: "Gem Collector - Part 2",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "There's high demand for rare gems on the black market. If you can bring me some, I'll make it worth your while.",
    howToComplete: "Find 6 Rubies and bring them to Sir B.",
    difficulty: "MEDIUM",
    missionType: "Sir. B",
    rewards: ["700 Syndicate XP", "$16,000"],
    tipsAndInfo: []
  },

  {
    id: "gem-collector-3",
    image: "gem-collector",
    title: "Gem Collector - Part 3",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "There's high demand for rare gems on the black market. If you can bring me some, I'll make it worth your while.",
    howToComplete: "Find 6 Emeralds and bring them to Sir B.",
    difficulty: "MEDIUM",
    missionType: "Sir. B",
    rewards: ["900 Syndicate XP", "$50,000"],
    tipsAndInfo: []
  },

  {
    id: "gem-collector-4",
    image: "gem-collector",
    title: "Gem Collector - Part 4",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "There's high demand for rare gems on the black market. If you can bring me some, I'll make it worth your while.",
    howToComplete: "Find 6 Diamonds and bring them to Sir B.",
    difficulty: "HARD",
    missionType: "Sir. B",
    rewards: ["1,300 Syndicate XP", "$100,000"],
    tipsAndInfo: []
  },

  {
    id: "gem-collector-5",
    image: "gem-collector",
    title: "Gem Collector - Part 5",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "There's high demand for rare gems on the black market. If you can bring me some, I'll make it worth your while.",
    howToComplete: "Find 6 Amethysts and bring them to Sir B.",
    difficulty: "HARD",
    missionType: "Sir. B",
    rewards: ["1,600 Syndicate XP", "$100,000"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Sir B/going-loud.js --- */
window.MISSIONS_SIR_B_GOING_LOUD = [

  {
    id: "going-loud",
    image: "going-loud",
    title: "Going Loud",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "The Syndicate is at war. We need to strike the police before they strike us. Take out 8 officers and don't get caught. Show them we're serious.",
    howToComplete: "Eliminate 8 police while wanted and escape 4 stars with $5,000 bounty.",
    difficulty: "EASY",
    missionType: "Sir. B",
    rewards: ["600 Syndicate XP", "$7,000"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Sir B/hidden-cargo.js --- */
window.MISSIONS_SIR_B_HIDDEN_CARGO = [

  {
    id: "hidden-cargo",
    image: "hidden-cargo",
    title: "Hidden Cargo",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "We received word that the government has a special order on the manifest at the cargo port sometime today. Go to the port and find what they're hiding.",
    howToComplete: "Collect 1 Secret Files from a cargo crate and turn in to Sir B.",
    difficulty: "MEDIUM",
    missionType: "Sir. B",
    rewards: ["1,000 Syndicate XP", "$50,000"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Sir B/incriminating-data.js --- */
window.MISSIONS_SIR_B_INCRIMINATING_DATA = [

  {
    id: "incriminating-data",
    image: "incriminating-data",
    title: "Incriminating Data",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "From what I could decrypt on the disk, members of the city's government are implicated in some shady dealings - things they don't want to come to light. They'll do anything to keep the word from getting out, including going to war with The Syndicate. We need more evidence so we can stop them.",
    howToComplete: "Find 3 Flash Drives and bring them to Sir B.",
    difficulty: "MEDIUM",
    missionType: "Sir. B",
    rewards: ["300 Syndicate XP", "$6,000"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Sir B/lights-out.js --- */
window.MISSIONS_SIR_B_LIGHTS_OUT = [

  {
    id: "lights-out",
    image: "lights-out",
    title: "Lights Out",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "We don't want the cops sniffing around our business, so let's hit them where it hurts. Disable three of their cruisers; that'll keep them from interfering with our operations. Don't get caught.",
    howToComplete: "Disable 3 police cars and escape 3 stars with $2,500 bounty.",
    difficulty: "EASY",
    missionType: "Sir. B",
    rewards: ["300 Syndicate XP", "$5,000"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Sir B/lockpicker.js --- */
window.MISSIONS_SIR_B_LOCKPICKER = [

  {
    id: "lockpicker",
    image: "lockpicker",
    title: "Lockpicker - Part 1",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "A real professional is one who can open a safe without destroying it. You did well with the last job, this time I want you to go after luxury homes. Rich people only. Search their houses, porches, garages and crack any safes you find.",
    howToComplete: "Rob 10 Personal Safes.",
    difficulty: "MEDIUM",
    missionType: "Sir. B",
    rewards: ["200 Syndicate XP", "$8,000"],
    tipsAndInfo: []
  },

  {
    id: "lockpicker-2",
    image: "lockpicker",
    title: "Lockpicker - Part 2",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Every safe can be cracked, it just depends how skilled you are. Those luxury homes were more lucrative than I'd realized. Rob 30 more house safes and see what you find.",
    howToComplete: "Rob 20 House Safes.",
    difficulty: "MEDIUM",
    missionType: "Sir. B",
    rewards: ["300 Syndicate XP", "$20,000"],
    tipsAndInfo: []
  },

  {
    id: "lockpicker-3",
    image: "lockpicker",
    title: "Lockpicker - Part 3",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "No lock is pick-proof, but high-security cylinders raise time, skill, and tool requirements significantly. Practice makes perfect - crack 50 house safes. Then you'll be a master locksmith.",
    howToComplete: "Rob 50 House Safes.",
    difficulty: "MEDIUM",
    missionType: "Sir. B",
    rewards: ["600 Syndicate XP", "$50,000"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Sir B/most-wanted.js --- */
window.MISSIONS_SIR_B_MOST_WANTED = [

  {
    id: "most-wanted",
    image: "most-wanted",
    title: "Most Wanted",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Word of your exploits has gotten around - Captain Bert has put an APB out on you. Don't let them catch you. Escape and lay low for awhile.",
    howToComplete: "Escape 5 stars with $20,000 bounty.",
    difficulty: "MEDIUM",
    missionType: "Sir. B",
    rewards: ["600 Syndicate XP", "$9,000"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Sir B/nightstalker.js --- */
window.MISSIONS_SIR_B_NIGHTSTALKER = [

  {
    id: "nightstalker",
    image: "nightstalker",
    title: "Nightstalker",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "It's time to clean house. Operating under the cover of darkness gives us the element of surprise. Kill anyone you deem dangerous to The Syndicate.",
    howToComplete: "Get 20 kills at night.",
    difficulty: "MEDIUM",
    missionType: "Sir. B",
    rewards: ["1,000 Syndicate XP", "$100,000"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Sir B/oasis-eleven.js --- */
window.MISSIONS_SIR_B_OASIS_ELEVEN = [

  {
    id: "oasis-eleven",
    image: "oasis-eleven",
    title: "Oasis Eleven - Part 1",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Every so often, a huge shipment of valuables comes through the bank. We have intel that a shipment of gold is coming through soon. Break in, get the gold, and get out.",
    howToComplete: "Rob 3 Gold Vaults.",
    difficulty: "EASY",
    missionType: "Sir. B",
    rewards: ["600 Syndicate XP", "$15,000"],
    tipsAndInfo: []
  },

  {
    id: "oasis-eleven-2",
    image: "oasis-eleven",
    title: "Oasis Eleven - Part 2",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Every so often, a huge shipment of valuables comes through the bank. This time, there's going to be a shipment of gems: sapphires. Steal as many as you can. ",
    howToComplete: "Rob 2 Sapphire Vaults.",
    difficulty: "MEDIUM",
    missionType: "Sir. B",
    rewards: ["1000 Syndicate XP", "$25,000"],
    tipsAndInfo: []
  },

  {
    id: "oasis-eleven-3",
    image: "oasis-eleven",
    title: "Oasis Eleven - Part 3",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Every so often, a huge shipment of valuables comes through the bank. Ruby Vaults are particularly valuable. Comes with a larger amount of cash too. ",
    howToComplete: "Rob 2 Ruby Vaults.",
    difficulty: "MEDIUM",
    missionType: "Sir. B",
    rewards: ["1500 Syndicate XP", "$50,000"],
    tipsAndInfo: []
  },

  {
    id: "oasis-eleven-4",
    image: "oasis-eleven",
    title: "Oasis Eleven - Part 4",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Every so often, a huge shipment of valuables comes through the bank. Emeralds are among the rarest and most expensive gems. Bring back as many as you can.",
    howToComplete: "Rob 1 Emerald Vault.",
    difficulty: "MEDIUM",
    missionType: "Sir. B",
    rewards: ["2,000 Syndicate XP", "$100,000"],
    tipsAndInfo: []
  },

  {
    id: "oasis-eleven-5",
    image: "oasis-eleven",
    title: "Oasis Eleven - Part 5",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Every so often, a huge shipment of valuables comes through the bank. Amethysts are as rare as it gets. Pulling off just one Amethyst heist will make you rich.",
    howToComplete: "Rob 1 Amethyst Vault.",
    difficulty: "HARD",
    missionType: "Sir. B",
    rewards: ["3,000 Syndicate XP", "$150,000"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Sir B/one-mans-trash.js --- */
window.MISSIONS_SIR_B_ONE_MANS_TRASH = [

  {
    id: "one-mans-trash",
    image: "one-mans-trash",
    title: "One Man's Trash",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Sometimes you find things where you least expect them...",
    howToComplete: "Collect 1 Diamond from a trash can.",
    difficulty: "HARD",
    missionType: "Sir. B",
    rewards: ["2,200 Syndicate XP", "$100,000"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Sir B/payday.js --- */
window.MISSIONS_SIR_B_PAYDAY = [

  {
    id: "payday",
    image: "payday",
    title: "Payday",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "You're becoming a real pro... Let's try a bigger heist. Steal $50,000 from the bank vault. Don't forget about the gold.",
    howToComplete: "Steal $50,000 from the bank vault and find 15 Gold Bars.",
    difficulty: "EASY",
    missionType: "Sir. B",
    rewards: ["500 Syndicate XP", "$12,000"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Sir B/phantom.js --- */
window.MISSIONS_SIR_B_PHANTOM = [

  {
    id: "phantom",
    image: "phantom",
    title: "Phantom",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "If you want to be a top criminal, you're going to need speed. The Spectre is best in class: engine, aerodynamics, the works.",
    howToComplete: "Unlock the Spectre car and turn in to Sir B.",
    difficulty: "HARD",
    missionType: "Sir. B",
    rewards: ["1,600 Syndicate XP", "$500,000"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Sir B/ring-collector.js --- */
window.MISSIONS_SIR_B_RING_COLLECTOR = [

  {
    id: "ring-collector",
    image: "ring-collector",
    title: "Ring Collector - Part 1",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Expensive rings fetch a high price on the black market. A client of mine wants some samples - could be a lucrative deal for both of us.",
    howToComplete: "Bring Sir B 2 Sapphire Rings, 2 Ruby Rings, and 2 Emerald Rings.",
    difficulty: "EASY",
    missionType: "Sir. B",
    rewards: ["250 Syndicate XP", "$5,000"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Sir B/silk-road.js --- */
window.MISSIONS_SIR_B_SILK_ROAD = [

  {
    id: "silk-road",
    image: "silk-road",
    title: "Silk Road",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Cash isn't always king.We might want to investigate alternate sources of moving money around, ones that won't alert the feds. I want to run a little experiment, bring me 4 bitcoins and 4 GPUs.",
    howToComplete: "Find and bring 4 bitcoins and 4 GPUs to Sir. B at the Syndicate Base.",
    difficulty: "HARD",
    missionType: "Sir. B",
    rewards: ["3,000 Syndicate XP", "$100,000"],
    tipsAndInfo: []
  },

];
/* --- js/data/missions/Sir B/smuggler.js --- */
window.MISSIONS_SIR_B_SMUGGLER = [

  {
    id: "smuggler",
    image: "smuggler",
    title: "Smuggler - Part 1",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "You're trusted now. From now on, bring all stolen goods to me. I'll pay a hefty premium, double what Ofy was paying. For your trouble.",
    howToComplete: "Sell $30,000 worth of loot to Sir B.",
    difficulty: "EASY",
    missionType: "Sir. B",
    rewards: ["200 Syndicate XP", "$5,000"],
    tipsAndInfo: []
  },

  {
    id: "smuggler-2",
    image: "smuggler",
    title: "Smuggler - Part 2",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "I have buyers waiting, so let's do some more business together. Up the volume to $100,000 this time. The more we flip, the more you're paid.",
    howToComplete: "Sell $100,000 worth of loot to Sir B.",
    difficulty: "EASY",
    missionType: "Sir. B",
    rewards: ["300 Syndicate XP", "$7,500"],
    tipsAndInfo: []
  },

  {
    id: "smuggler-3",
    image: "smuggler",
    title: "Smuggler - Part 3",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "You've proven yourself capable, now let's really get serious. $300,000 of volume this time. My buyers are waiting - don't disappoint me.",
    howToComplete: "Sell $300,000 worth of loot to Sir B.",
    difficulty: "EASY",
    missionType: "Sir. B",
    rewards: ["450 Syndicate XP", "$30,000"],
    tipsAndInfo: []
  },

  {
    id: "smuggler-4",
    image: "smuggler",
    title: "Smuggler - Part 4",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "You didn't seem to have any trouble with that, let's make it $500,000 this time. Remember, time is money. My money.",
    howToComplete: "Sell $500,000 worth of loot to Sir B.",
    difficulty: "MEDIUM",
    missionType: "Sir. B",
    rewards: ["600 Syndicate XP", "$50,000"],
    tipsAndInfo: []
  },

  {
    id: "smuggler-5",
    image: "smuggler",
    title: "Smuggler - Part 5",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "We're in the big leagues now: seven figures. One million. You know what they say: the first million is always the hardest.",
    howToComplete: "Sell $1,000,000 worth of loot to Sir B.",
    difficulty: "MEDIUM",
    missionType: "Sir. B",
    rewards: ["1,000 Syndicate XP", "$100,000"],
    tipsAndInfo: []
  },

  {
    id: "smuggler-6",
    image: "smuggler",
    title: "Smuggler - Part 6",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "You're probably wondering by now why I keep badgering you to make money. That's because the Syndicate is an expensive operation - it takes a lot of money to keep our little rebellion afloat. You're a key player now. Don't disappoint us.",
    howToComplete: "Sell $1,000,000 worth of loot to Sir B.",
    difficulty: "MEDIUM",
    missionType: "Sir. B",
    rewards: ["1,600 Syndicate XP", "$400,000"],
    tipsAndInfo: []
  },

  {
    id: "smuggler-7",
    image: "smuggler",
    title: "Smuggler - Part 7",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Financing an operation like this is no easy task. We need all the money we can get. This one is a hefty price tag, but you'll be paid handsomely if you succeed.",
    howToComplete: "Sell $4,000,000 worth of loot to Sir B.",
    difficulty: "HARD",
    missionType: "Sir. B",
    rewards: ["3,200 Syndicate XP", "$1,000,000"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Sir B/stealth-pilot.js --- */
window.MISSIONS_SIR_B_STEALTH_PILOT = [

  {
    id: "stealth-pilot",
    image: "stealth-pilot",
    title: "Stealth Pilot",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "The Syndicate needs a vehicle that can conduct airborne raids. Go speak to Davis, our contact at the heliport. He'll walk you through the licensing and red tape.",
    howToComplete: "Purchase the MD 500 helicopter.",
    difficulty: "MEDIUM",
    missionType: "Sir. B",
    rewards: ["1,400 Syndicate XP", "$300,000"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Sir B/submariner.js --- */
window.MISSIONS_SIR_B_SUBMARINER = [

  {
    id: "submariner",
    image: "submariner",
    title: "Submariner",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "This time the bulk order is going to Ofy. Ofy has a client who is in need of some new fancy watches. Sell Ofy a bag containing 3 Rollies, all at once.",
    howToComplete: "Sell Ofy a bag containing 3 Rollies, all at once.",
    difficulty: "HARD",
    missionType: "Sir. B",
    rewards: ["1,400 Syndicate XP", "$30,000"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Sir B/syndicate-dogs.js --- */
window.MISSIONS_SIR_B_SYNDICATE_DOGS = [

  {
    id: "syndicate-dogs",
    image: "syndicate-dogs",
    title: "Syndicate Dogs - Part 1",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "It's time for you to learn how to pull a proper jewel heist. You're gonna need the proper tools first. Go purchase the Buzzsaw from Ofy's pawn shop. It's the only thing strong enough to get through the display cases.",
    howToComplete: "Purchase a Buzzsaw from Ofy's pawn shop, locate the Jewelry Store, and break 5 display cases.",
    difficulty: "EASY",
    missionType: "Sir. B",
    rewards: ["200 Syndicate XP", "$5,000"],
    tipsAndInfo: []
  },

  {
    id: "syndicate-dogs-2",
    image: "syndicate-dogs",
    title: "Syndicate Dogs - Part 2",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "The jewelry vault is reinforced - high explosives won't cut it. You'll need a specialized drill. Go see Rod at the Port. He'll have what you need to break in.",
    howToComplete: "Find a Vault Cracker, break into the Jewelry Vault, and break 20 Jewelry Cases.",
    difficulty: "MEDIUM",
    missionType: "Sir. B",
    rewards: ["350 Syndicate XP", "$10,000"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Sir B/teller.js --- */
window.MISSIONS_SIR_B_TELLER = [

  {
    id: "teller",
    image: "teller",
    title: "Teller - Part 1",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "I'll let you in on a little secret: the entire system is designed to keep you down and poor. Banks are charging you money to get your own money out of the machine. Whoever thought you'd pay cash to get cash? That's where we've gotten to. They own you.",
    howToComplete: "Rob 20 ATMs and 20 Cash Registers.",
    difficulty: "EASY",
    missionType: "Sir. B",
    rewards: ["150 Syndicate XP", "$6,000"],
    tipsAndInfo: []
  },

  {
    id: "teller-2",
    image: "teller",
    title: "Teller - Part 2",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "If people actually had any understanding of our banking and monetary system, there would be a revolution by tomorrow morning. You work hard, and your money gets deposited into a bank. They're stealing from you, too.",
    howToComplete: "Rob 60 ATMs and 60 Cash Registers.",
    difficulty: "MEDIUM",
    missionType: "Sir. B",
    rewards: ["300 Syndicate XP", "$15,000"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Sir B/the-deposit.js --- */
window.MISSIONS_SIR_B_THE_DEPOSIT = [

  {
    id: "the-deposit",
    image: "the-deposit",
    title: "The Deposit",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Petty theft isn't glamorous, but every master thief starts small. I'd rather be a thief than a slave with a white collar, wouldn't you? Hit 4 gas stations around Oasis. They keep their money in a safe in the back. Just dust for prints and crack the combo lock.",
    howToComplete: "Rob 4 Gas Station Safes.",
    difficulty: "EASY",
    missionType: "Sir. B",
    rewards: ["150 Syndicate XP", "$5,000"],
    tipsAndInfo: [],
  },

];

/* --- js/data/missions/Sir B/the-estate.js --- */
window.MISSIONS_SIR_B_THE_ESTATE = [

  {
    id: "the-estate",
    image: "the-estate",
    title: "The Estate",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "I need you to establish a new Syndicate safehouse. Somewhere nicer than this: somewhere low heat, where we can broker more deals.",
    howToComplete: "Purchase the Modern Brickstone house.",
    difficulty: "MEDIUM",
    missionType: "Sir. B",
    rewards: ["1,100 Syndicate XP", "$100,000"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Sir B/the-files.js --- */
window.MISSIONS_SIR_B_THE_FILES = [

  {
    id: "the-files",
    image: "the-files",
    title: "The Files",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "The government, the military - they've all been paid off. There's a black corporation conducting dangerous experiments: apparently they're who is responsible for the mysterious Anomaly. Infiltrate the Military Base and recover any documents you find on this. We need to figure out what's going on.",
    howToComplete: "Find 3 Secret Files at the Military Base and bring them to Sir B.",
    difficulty: "MEDIUM",
    missionType: "Sir. B",
    rewards: ["450 Syndicate XP", "$7,500"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Sir B/the-heaviest-bag.js --- */
window.MISSIONS_SIR_B_THE_HEAVIEST_BAG = [

  {
    id: "the-heaviest-bag",
    image: "the-heaviest-bag",
    title: "The Heaviest Bag",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Money doesn't buy happiness - it buys freedom. Fill your loot bag to the brim - $500,000 worth.",
    howToComplete: "Get a bag with a total value of $500,000.",
    difficulty: "MEDIUM",
    missionType: "Sir. B",
    rewards: ["2,200 Syndicate XP", "$100,000"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Sir B/timepiece.js --- */
window.MISSIONS_SIR_B_TIMEPIECE = [

  {
    id: "timepiece",
    image: "timepiece",
    title: "Timepiece",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Ripping off rich people is the easiest way to make money in the crime game. There's this rich banking corporate type - Buck Moneymaker. He goes around flashing that watch of his, a priceless timepiece. I want you to steal it from him. Check his office in the bank and bring it to me.",
    howToComplete: "Locate Buck's Office in the bank, steal the Priceless Watch, and return it to Sir B.",
    difficulty: "EASY",
    missionType: "Sir. B",
    rewards: ["100 Syndicate XP", "$3,000"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Sir B/upgrade.js --- */
window.MISSIONS_SIR_B_UPGRADE = [

  {
    id: "upgrade",
    image: "upgrade",
    title: "Upgrade - Part 1",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "I have a client that wants to buy tech, but only in bulk. All or nothing. Sell me a bag containing 2 PearBooks, 2 PearPads, and 2 Flash Drives.",
    howToComplete: "Sell a bag containing 2 PearBooks, 2 PearPads, and 2 Flash Drives to Sir B.",
    difficulty: "EASY",
    missionType: "Sir. B",
    rewards: ["400 Syndicate XP", "$6,000"],
    tipsAndInfo: []
  },

  {
    id: "upgrade-2",
    image: "upgrade",
    title: "Upgrade - Part 2",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "I have a client that wants to buy tech, but only in bulk. All or nothing. Sell me a bag containing 2 GoldPads, 1 HDD, 1 PSU, and 1 GPU.",
    howToComplete: "Sell a bag containing 2 GoldPads, 1 HDD, 1 PSU, and 1 GPU to Sir B.",
    difficulty: "EASY",
    missionType: "Sir. B",
    rewards: ["700 Syndicate XP", "$10,000"],
    tipsAndInfo: []
  },

  {
    id: "upgrade-3",
    image: "upgrade",
    title: "Upgrade - Part 3",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "I have a client that wants to buy tech, but only in bulk. All or nothing. Sell me a bag containing 2 GoldBooks, 2 GoldPhones, 1 GoldPods, and 1 Bitcoin",
    howToComplete: "Sell a bag containing 2 GoldBooks, 2 GoldPhones, 1 GoldPods, and 1 Bitcoin to Sir B.",
    difficulty: "MEDIUM",
    missionType: "Sir. B",
    rewards: ["1,000 Syndicate XP", "$20,000"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Sir B/wargames.js --- */
window.MISSIONS_SIR_B_WARGAMES = [

  {
    id: "wargames",
    image: "wargames",
    title: "WarGames - Part 1",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "The Syndicate is gearing up for a raid on Fort Emberreach. We're going to need everyone we can get for this operation. Break into the base, plunder their weapons, and kill everyone you see.",
    howToComplete: "Hack 1 Secure Crate, Open 10 Military Chests, and Get 10 kills at Military.",
    difficulty: "MEDIUM",
    missionType: "Sir. B",
    rewards: ["700 Syndicate XP", "$10,000"],
    tipsAndInfo: []
  },

  {
    id: "wargames-2",
    image: "wargames",
    title: "WarGames - Part 2",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Fort Emberreach is at the heart of the entire government operation. Raze the base. This raid will be a bullet straight through their hearts.",
    howToComplete: "Hack 5 Secure Crate, Open 15 Military Chests, and Get 20 kills at Military.",
    difficulty: "MEDIUM",
    missionType: "Sir. B",
    rewards: ["1,500 Syndicate XP", "$50,000"],
    tipsAndInfo: []
  },

];

/* --- js/data/missions/Sir B/weapons-cache.js --- */
window.MISSIONS_SIR_B_WEAPONS_CACHE = [

  {
    id: "weapons-cache",
    image: "weapons-cache",
    title: "Weapons Cache - Part 1",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "The Syndicate has hidden various weapons caches around the Oasis, but we've lost track of some of them. If you can locate them, I'll be in your debt.",
    howToComplete: "Locate the Glock 18c, AK 47, and Benelli M1014 hidden caches.",
    difficulty: "EASY",
    missionType: "Sir. B",
    rewards: ["300 Syndicate XP", "$5,000"],
    tipsAndInfo: []
  },

  {
    id: "weapons-cache-2",
    image: "weapons-cache",
    title: "Weapons Cache - Part 2",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "The Syndicate has hidden various weapons caches around the Oasis, but we've lost track of some of them. If you can locate them, I'll be in your debt.",
    howToComplete: "Locate the AUG A1, Locate the AWM, and Locate the RPG-7.",
    difficulty: "EASY",
    missionType: "Sir. B",
    rewards: ["500 Syndicate XP", "$10,000"],
    tipsAndInfo: []
  },

];

/* --- js/data/npcs/bert.js --- */
window.NPC_BERT = [
  {
    name: "Bert",
    team: "POLICE",
    location: "Oasis City Police Station",
    description: "Officer recruiting undercover agents from criminal ranks via the Loyalty Test mission."
  }
];

/* --- js/data/npcs/cody.js --- */
window.NPC_CODY = [
  {
    name: "Cody",
    team: "NEUTRAL",
    location: "Bayview Motors",
    description: "The owner of Bayview Motors, offering car sales and custom modifications."
  }
];

/* --- js/data/npcs/dan.js --- */
window.NPC_DAN = [
  {
    name: "Dan",
    team: "NEUTRAL",
    location: "Dans Diner",
    description: "Diner owner facing meat shortages. Seeks alternative supplies through the Forbidden Meat mission."
  }
];

/* --- js/data/npcs/davy.js --- */
window.NPC_DAVY = [
  {
    name: "Davy",
    team: "NEUTRAL",
    location: "Davis Heliport",
    description: "The owner of Davis Heliport, offering helicopters and other flying vehicles for sale."
  }
];

/* --- js/data/npcs/erik.js --- */
window.NPC_ERIK = [
  {
    name: "Erik",
    team: "CRIMINAL",
    location: "Syndicate Headquarters",
    description: "Arms dealer specializing in guns, ammo, and modifications. Offers Artisan missions for testing gun mods."
  }
];

/* --- js/data/npcs/justin.js --- */
window.NPC_JUSTIN = [
  {
    name: "Justin",
    team: "NEUTRAL",
    location: "Lock n' Load Armory",
    description: "Owner of Lock n’ Load Armory, specializing in the sale and modification of weapons."
  }
];

/* --- js/data/npcs/ofy.js --- */
window.NPC_OFY = [
  {
    name: "Ofy",
    team: "CRIMINAL",
    location: "Ofy's Value Pawn",
    description: "Ofy is the main person to sell your hard-earned (stolen) loot to. He gives you cash instantly, but at a lower price than Sir B."
  }
];

/* --- js/data/npcs/rod.js --- */
window.NPC_ROD = [
  {
    name: "Rod",
    team: "CRIMINAL",
    location: "Oasis City Port",
    description: "The current manager of Oasis City Port, specializing in overseas trading. You can sell guns to him for 35% of their rebuy price, get information about loot crates, and buy vault crackers from him.",
    dialogue: {
      "[Browser Shop]": [
        { dialogue: "Buy Vault Cracker [$10,000]" }
      ],
      "Any valuable crates today? [$200]": [
        { dialogue: "There's a weird crate that hardly weighs anything [2 Bitcoin]" },
        { dialogue: "There's a strange order on the manifest. It looks to be from the government [2 Secret Files and Flash Drive]" },
        { dialogue: "There's a shipment of diamonds on the manifest today [2 Diamonds]" },
        { dialogue: "Some illicit cargo came in today [1 Money Printer]" },
        { dialogue: "Big shipment of gems just came in [4 Gems Total (Diamonds, Amethyst, Emeralds, Rubies, Sapphires)]" },
        { dialogue: "An order from the bank came in - big cash shipment [+10K Cash]" },
        { dialogue: "Saw an order from Oasis Jewelry [5 Jewelry Total (Rollie, Amethyst/Diamond/Emerald/Ruby/Sapphire Rings, Pearl Necklace, Gold Chain)]" },
        { dialogue: "There's an order here for some expensive tech parts [PearPods, HDDs, PearWatches, PSU, GPU]" },
        { dialogue: "There's some real heavy weapons [AWM, RPG, M60, M4A1]" },
        { dialogue: "I saw a shipment of some military-grade weapons [AWM, ARX, SPAS, RPG, AK47]" },
        { dialogue: "Looks like a shipment of gold pear tech [2 Goldbooks, 2 Goldphones, 2 Gold Pods, 2 Gold Watches]" }
      ],
      "I want to sell a gun": [
        { dialogue: "You need to equip a gun first" },
        { dialogue: "I can get you $[Cash] for your [Gun Name]" }
      ],
      "Who are you?": [
        { dialogue: "I am the foreman here. This is my operation. Everything that comes in and out of this city comes through me first" }
      ],
      "Nevermind": [
        { dialogue: "Back to work [Exit Dialogue]" }
      ]
    }
  }
];

/* --- js/data/npcs/sir-b.js --- */
window.NPC_SIRB = [
  {
    name: "Sir.B",
    team: "CRIMINAL",
    location: "Syndicate Headquarters",
    description: "Syndicate leader directing operations against law enforcement and specializing in black market dealing.",
    dialogue: {
      "[Join/Leave The Syndicate]": [
        { dialogue: "We've been expecting you Username [joining]" },
        { dialogue: "So it shall be [leaving]" }
      ],
      "[See Missions]": [
        { dialogue: "See available missions" }
      ],
      "I'd like to sell my loot": [
        { dialogue: "You don't have anything to sell right now" },
        { dialogue: "For everything, I can get you $[Cash]. It'll take me 4 hours to smuggle and resell things. After that, you'll get paid" }
      ],
      "Nevermind": [
        { dialogue: "See you again [Exit Dialogue]" }
      ]
    }
  }
];

/* --- js/data/npcs/softy.js --- */
window.NPC_SOFTY = [
  {
    name: "Softy",
    team: "NEUTRAL",
    location: "Crystal Club & Resort",
    description: "Crystal Club & Resort employee currently assigned to the Daily Wheel Spin, available after 15 minutes of playtime."
  }
];

/* --- js/data/promo-codes/active.js --- */
window.PROMO_CODES_ACTIVE = [
  { code: "MILITARY", reward: "x2 Basic Vehicle Crates", active: true, isNew: true },
  { code: "DEVV", reward: "$10,000 Cash", active: true },
  { code: "UZI", reward: "Uzi Weapon", active: true },
  { code: "WANTED", reward: "$10,000 Cash", active: true },
  { code: "BOOM", reward: "10 C4", active: true },
  { code: "FRAG", reward: "Frag Grenade", active: true },
];
/* --- js/data/promo-codes/expired.js --- */
window.PROMO_CODES_EXPIRED = [
  { code: "HELIX", reward: "x2 Basic Vehicle Crates", active: false },
  { code: "50K", reward: "50k Bones and x2 Basic Vehicle Crates", active: false },
  { code: "HALLOWEEN", reward: "2k Bones and x2 Basic Vehicle Crates", active: false },
  { code: "MOTORCYCLE", reward: "x2 Basic Vehicle Crates and Motorcycle Helmet furniture", active: false },
  { code: "LAUNDER", reward: "x2 Basic Vehicle Crates", active: false },
  { code: "FREECRATE", reward: "x1 Basic Vehicle Crate", active: false },
  { code: "SANTA", reward: "$10,000 Cash", active: false },
  { code: "ZORVELLO", reward: "Zorvello Chair Funiture", active: false },
  { code: "EASTER", reward: "Egg Display Furniture", active: false },
  { code: "ADMINABUSE", reward: "Sir. B's Car Cowboy Hat", active: false },
  { code: "USA250", reward: "2026 Firework Wrap", active: false },
  { code: "FIREWORKS", reward: "10x Fireworks", active: false },
  { code: "PITY", reward: "x2 Basic Vehicle Crates", active: false },
  { code: "SAWNOFF", reward: "Sawn Off Shotgun and 2x Basic Vehicle Crates", active: false },
  { code: "POLICE", reward: "x2 Basic Vehicle Crates", active: false },
  { code: "EVIDENCE", reward: "x2 Basic Vehicle Crates", active: false },
];

/* --- js/data/store/bag-boosts.js --- */
window.STORE_BAG_BOOSTS = [
  { name: " +30 Bag Boost: 12 Hours", robuxPrice: 1249, description: "Increases your bag capacity by 30 for 12 hours. [Time goes down even when not in-game]" },
  { name: " +20 Bag Boost: 12 Hours", robuxPrice: 875, description: "Increases your bag capacity by 20 for 12 hours. [Time goes down even when not in-game]" },
  { name: "+15 Bag Boost: 12 Hours", robuxPrice: 499, description: "Increases your bag capacity by 15 for 12 hours. [Time goes down even when not in-game]" },
  { name: "+5 Bag Boost: 12 Hours", robuxPrice: 125, description: "Increases your bag capacity by 5 for 12 hours. [Time goes down even when not in-game]" },
  { name: "+10 Bag Boost: 12 Hours", robuxPrice: 25, description: "Increases your bag capacity by 10 for 12 hours. [Time goes down even when not in-game]" }
];

/* --- js/data/store/cash.js --- */
window.STORE_CASH = [
  { name: "Get 5,000,000 Cash", robuxPrice: 4565, description: "Instantly adds 5,000,000 cash to your account." },
  { name: "Get 2,500,000 Cash", robuxPrice: 2499, description: "Instantly adds 2,500,000 cash to your account." },
  { name: "Get 1,000,000 Cash", robuxPrice: 1125, description: "Instantly adds 1,000,000 cash to your account." },
  { name: "Get 400,000 Cash", robuxPrice: 475, description: "Instantly adds 400,000 cash to your account." },
  { name: "Get 100,000 Cash", robuxPrice: 125, description: "Instantly adds 200,000 cash to your account." },
];

/* --- js/data/store/money-printers.js --- */
window.STORE_MONEY_PRINTERS = [
  { name: "Daily Printer", robuxPrice: 45, description: "Gives you one Money Printer at 50% of the price." },
  { name: "x11 Money Printers", robuxPrice: 845, description: "Gives x11 Money Printers and and extra 2 for first purchase." },
  { name: "Money Printer", robuxPrice: 95, description: "Gives x1 Money Printer." }
];

/* --- js/data/store/other.js --- */
window.STORE_OTHER = [
  { name: "Restore Daily Login Streak", robuxPrice: 65, description: "Restores your daily login streak."},
  { name: "Restore Lost Items", robuxPrice: 25, description: "Restores items lost after death." },
  { name: "x10 Basic Vehicle Crate", robuxPrice: 250, description: "Gives 10 Tier 1 Vehicle Crates" },
  { name: "x50 Basic Vehicle Crate", robuxPrice: 1065, description: "Gives 50 Tier 1 Vehicle Crates" },
  { name: "x200 Basic Vehicle Crate", robuxPrice: 3939, description: "Gives 200 Tier 1 Vehicle Crates" },
  { name: "x10 Premium Vehicle Crate", robuxPrice: 1065, description: "Gives 10 Tier 2 Vehicle Crates" },
  { name: "x50 Premium Vehicle Crate", robuxPrice: 4375, description: "Gives 50 Tier 2 Vehicle Crates" },
  { name: "x200 Premium Vehicle Crate", robuxPrice: 13749, description: "Gives 200 Tier 2 Vehicle Crates" }
];

/* --- js/data/store/packs.js --- */
window.STORE_PACKS = [
  { name: "Starter Pack", robuxPrice: 20, description: "Starter bundle containing Model 870 Contract, C4 Contract, 100k Cash and the Beam Car" },
  { name: "Zoro + Zorvello", robuxPrice: 3125, description: "Unlocks the Zoro & Zorvello car." },
  { name: "Weapon Pack", robuxPrice: 115, description: "A bundle of weapons containing the RPG, Benelli M1014, UMP 45 and Uzi." },
  { name: "Mini-Vec Pack", robuxPrice: 815, description: "Includes the Mini Bird helicopter and Kriss Vector." },
  { name: "Vanguard Pack", robuxPrice: 1249, description: "Includes the Vanguard car, SPAS-12 and x3 Money Printers" }
];

/* --- js/data/valuables/4th-of-july.js --- */
window.VALUABLES_4TH_OF_JULY = [

  { name: "USA Flag", description: "", rarity: "4TH_OF_JULY", price: 10000, priceNonContract: false, weight: 2, commonLocation: "4th of July Event" },

];

/* --- js/data/valuables/christmas.js --- */
window.VALUABLES_CHRISTMAS = [

  { name: "Green Ornament", description: "", rarity: "CHRISTMAS", price: 75, priceNonContract: false, weight: 1, commonLocation: "Small Presents" },
  { name: "Blue Ornament", description: "", rarity: "CHRISTMAS", price: 100, priceNonContract: false, weight: 1, commonLocation: "Small Presents" },
  { name: "Red Ornament", description: "", rarity: "CHRISTMAS", price: 125, priceNonContract: false, weight: 1, commonLocation: "Small Presents" },
  { name: "Striped Ornament", description: "", rarity: "CHRISTMAS", price: 275, priceNonContract: false, weight: 1, commonLocation: "Small Presents" },
  { name: "Candy Cane", description: "", rarity: "CHRISTMAS", price: 777, priceNonContract: false, weight: 2, commonLocation: "Huge Presents" },
  { name: "Gold Ornament", description: "", rarity: "CHRISTMAS", price: 1000, priceNonContract: false, weight: 1, commonLocation: "Huge Presents" },
  { name: "Nutcracker", description: "", rarity: "CHRISTMAS", price: 1892, priceNonContract: false, weight: 3, commonLocation: "Huge Presents" },
  { name: "Snowglobe", description: "", rarity: "CHRISTMAS", price: 8888, priceNonContract: false, weight: 6, commonLocation: "Huge Presents" },
  { name: "White Ornament", description: "", rarity: "CHRISTMAS", price: 15000, priceNonContract: false, weight: 1, commonLocation: "Huge Presents" },

];

/* --- js/data/valuables/easter.js --- */
window.VALUABLES_EASTER = [

  { name: "Planetary Egg", description: "", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "Hidden within the Orrery Observatory (requires 1 Diamond)" },
  { name: "Pear Egg", description: "", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "Found inside the Pear Store" },
  { name: "Soldier Egg", description: "", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "Tucked inside hackable crates at Fort Emberreach" },
  { name: "Waterfall Egg", description: "", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "Hidden behind the waterfall near Frostpire Mountain" },
  { name: "Secure Egg", description: "", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "A rare find discovered within safes" },
  { name: "Void Egg", description: "", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "Recovered from the Anomaly at Frostpire Mountain" },
  { name: "Cargo Egg", description: "", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "Stashed inside shipping boxes at the Docks" },
  { name: "Golden Egg", description: "", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "Locked within the Oasis Bank vault" },
  { name: "Crypto Egg", description: "", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "Earned by successfully selling a Bitcoin" },
  { name: "Amethyst Egg", description: "", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "Locked within the Oasis Bank vault" },
  { name: "Parachute Egg", description: "", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "Recovering from falling Airdrop crates" },
  { name: "Carnival Egg", description: "", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "At the top of the Ferris Wheel near the Jewelry Store" },
  { name: "Diamond Egg", description: "", rarity: "EASTER", category: "Easter", price: 8888, priceNonContract: false, weight: 1, commonLocation: "Secured within the Oasis City Jewelry Store" },
  { name: "Big Red Egg", description: "", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 20, commonLocation: "Resting atop the bridge near the Police Station" },
  { name: "Prisoner Egg", description: "", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "Locked inside a jail cell at the Police Station" },
  { name: "Construction Egg", description: "", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "Perched on the construction crane near Oasis Bank" },
  { name: "Glass Egg", description: "", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "Displayed inside Ofy's Value Pawn" },
  { name: "Syndicate Egg", description: "", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "Granted upon completing the Syndicegg Mission" },

];

/* --- js/data/valuables/electronics.js --- */
window.VALUABLES_ELECTRONICS = [

  { name: "PearWatch", description: "", rarity: "COMMON", category: "Electronics", price: 200, weight: 2, commonLocation: "Pear Store" },
  { name: "PearPods", description: "", rarity: "COMMON", category: "Electronics", price: 300, weight: 3, commonLocation: "Pear Store" },
  { name: "HDD", description: "", rarity: "COMMON", category: "Electronics", price: 400, weight: 2, commonLocation: "Computers" },
  { name: "PearPhone", description: "", rarity: "COMMON", category: "Electronics", price: 400, weight: 2, commonLocation: "Pear Store" },
  { name: "GoldWatch", description: "", rarity: "UNCOMMON", category: "Electronics", price: 400, weight: 2, commonLocation: "Pear Store" },
  { name: "PearPad", description: "", rarity: "COMMON", category: "Electronics", price: 500, weight: 3, commonLocation: "Pear Store" },
  { name: "GoldPods", description: "", rarity: "UNCOMMON", category: "Electronics", price: 600, weight: 3, commonLocation: "Pear Store" },
  { name: "GoldPhone", description: "", rarity: "COMMON", category: "Electronics", price: 700, weight: 2, commonLocation: "Pear Store" },
  { name: "PSU", description: "", rarity: "COMMON", category: "Electronics", price: 800, weight: 6, commonLocation: "Computers" },
  { name: "GoldPad", description: "", rarity: "EPIC", category: "Electronics", price: 900, weight: 3, commonLocation: "Pear Store" },
  { name: "PearBook", description: "", rarity: "UNCOMMON", category: "Electronics", price: 1000, weight: 6, commonLocation: "Pear Store" },
  { name: "Flash Drive", description: "", rarity: "RARE", category: "Electronics", price: 1200, weight: 7, commonLocation: "Computers" },
  { name: "GoldBook", description: "", rarity: "EPIC", category: "Electronics", price: 1500, weight: 6, commonLocation: "Pear Store" },
  { name: "GPU", description: "", rarity: "EPIC", category: "Electronics", price: 9001, weight: 6, commonLocation: "Computers" },

];

/* --- js/data/valuables/gems.js --- */
window.VALUABLES_GEMS = [

  { name: "Silver Bar", rarity: "COMMON", category: "Gems", price: 250, weight: 2, commonLocation: "Bank of Oasis",
    description: "" },
  { name: "Gold Bar", rarity: "UNCOMMON", category: "Gems", price: 400, weight: 2, commonLocation: "Bank of Oasis",
    description: "" },
  { name: "Sapphire", rarity: "EPIC", category: "Gems", price: 2500, weight: 4, commonLocation: "Bank of Oasis",
    description: "" },
  { name: "Ruby", rarity: "EPIC", category: "Gems", price: 10000, weight: 4, commonLocation: "Bank of Oasis",
    description: "" },
  { name: "Gold Brick", rarity: "EPIC", category: "Gems", price: 1400, weight: 3, commonLocation: null,
    description: "" },
  { name: "Gold Bricks", rarity: "LEGENDARY", category: "Gems", price: 2400, weight: 6, commonLocation: null,
    description: "" },
  { name: "Emerald", rarity: "MYTHIC", category: "Gems", price: 25000, weight: 4, commonLocation: "Bank of Oasis",
    description: "" },
  { name: "Amethyst", rarity: "MYTHIC", category: "Gems", price: 30000, weight: 4, commonLocation: "Bank of Oasis",
    description: "" },
  { name: "Diamond", rarity: "LEGENDARY", category: "Gems", price: 50000, weight: 4, commonLocation: "Oasis City Jewelry",
    description: "" },

];


/* --- js/data/valuables/halloween.js --- */
window.VALUABLES_HALLOWEEN = [

  { name: "Ritual Skull Halloween", description: "", rarity: "HALLOWEEN", category: "Halloween", price: 1666, priceNonContract: false, weight: 5, commonLocation: "Obtained after defeating the boss during the Halloween event", sellRewards: [{ currency: "Bones", amount: 6666 }] },
  { name: "Mutant Arm", description: "", rarity: "HALLOWEEN", category: "Halloween", price: 75, priceNonContract: false, weight: 4, commonLocation: "Kill normal mutants", sellRewards: [{ currency: "Bones", amount: 250 }] },
  { name: "Mutant Head", description: "", rarity: "HALLOWEEN", category: "Halloween", price: 100, priceNonContract: false, weight: 2, commonLocation: "Kill normal mutants", sellRewards: [{ currency: "Bones", amount: 350 }] },
  { name: "Soldier Arm", description: "", rarity: "HALLOWEEN", category: "Halloween", price: 150, priceNonContract: false, weight: 4, commonLocation: "Kill soldier mutants", sellRewards: [{ currency: "Bones", amount: 260 }] },
  { name: "Soldier Head", description: "", rarity: "HALLOWEEN", category: "Halloween", price: 350, priceNonContract: false, weight: 2, commonLocation: "Kill soldier mutants", sellRewards: [{ currency: "Bones", amount: 777 }] },
  { name: "Hunter Arm", description: "", rarity: "HALLOWEEN", category: "Halloween", price: 100, priceNonContract: false, weight: 4, commonLocation: "Kill hunter mutants", sellRewards: [{ currency: "Bones", amount: 312 }] },
  { name: "Hunter Head", description: "", rarity: "HALLOWEEN", category: "Halloween", price: 250, priceNonContract: false, weight: 2, commonLocation: "Kill hunter mutants", sellRewards: [{ currency: "Bones", amount: 666 }] },
  { name: "Blazing Arm", description: "", rarity: "HALLOWEEN", category: "Halloween", price: 350, priceNonContract: false, weight: 5, commonLocation: "Kill blazing mutants", sellRewards: [{ currency: "Bones", amount: 900 }] },
  { name: "Blazing Head", description: "", rarity: "HALLOWEEN", category: "Halloween", price: 900, priceNonContract: false, weight: 3, commonLocation: "Kill blazing mutants", sellRewards: [{ currency: "Bones", amount: 2500 }] },
  { name: "Radioactive Arm", description: "", rarity: "HALLOWEEN", category: "Halloween", price: 400, priceNonContract: false, weight: 5, commonLocation: "Kill radioactive mutants", sellRewards: [{ currency: "Bones", amount: 2400 }] },
  { name: "Radioactive Head", description: "", rarity: "HALLOWEEN", category: "Halloween", price: 750, priceNonContract: false, weight: 4, commonLocation: "Kill radioactive mutants", sellRewards: [{ currency: "Bones", amount: 3000 }] },
  { name: "Bloater Arm", description: "", rarity: "HALLOWEEN", category: "Halloween", price: 500, priceNonContract: false, weight: 6, commonLocation: "Kill bloater mutants", sellRewards: [{ currency: "Bones", amount: 800 }] },
  { name: "Bloater Head", description: "", rarity: "HALLOWEEN", category: "Halloween", price: 750, priceNonContract: false, weight: 5, commonLocation: "Kill bloater mutants", sellRewards: [{ currency: "Bones", amount: 2080 }] },
  { name: "Screamer Arm", description: "", rarity: "HALLOWEEN", category: "Halloween", price: 250, priceNonContract: false, weight: 5, commonLocation: "Kill screamer mutants", sellRewards: [{ currency: "Bones", amount: 666 }] },
  { name: "Screamer Head", description: "", rarity: "HALLOWEEN", category: "Halloween", price: 500, priceNonContract: false, weight: 3, commonLocation: "Kill screamer mutants", sellRewards: [{ currency: "Bones", amount: 1560 }] },
  { name: "Nuclear Arm", description: "", rarity: "HALLOWEEN", category: "Halloween", price: 1200, priceNonContract: false, weight: 6, commonLocation: "Kill nuclear mutants", sellRewards: [{ currency: "Bones", amount: 5000 }] },
  { name: "Nuclear Head", description: "", rarity: "HALLOWEEN", category: "Halloween", price: 2000, priceNonContract: false, weight: 4, commonLocation: "Kill normal mutants", sellRewards: [{ currency: "Bones", amount: 10320 }] },
  { name: "Plasma Arm", description: "", rarity: "HALLOWEEN", category: "Halloween", price: 1250, priceNonContract: false, weight: 5, commonLocation: "Kill plasma mutants", sellRewards: [{ currency: "Bones", amount: 3500 }] },
  { name: "Plasma Head", description: "", rarity: "HALLOWEEN", category: "Halloween", price: 2500, priceNonContract: false, weight: 3, commonLocation: "Kill plasma mutants", sellRewards: [{ currency: "Bones", amount: 10320 }] },
  { name: "Jack O Lantern", description: "", rarity: "HALLOWEEN", category: "Halloween", price: 6666, priceNonContract: false, weight: 6, commonLocation: "Kill jack o lantern mutants", sellRewards: [{ currency: "Bones", amount: 8332 }] },
  { name: "Crypt Keeper Arm", description: "", rarity: "HALLOWEEN", category: "Halloween", price: 3000, priceNonContract: false, weight: 15, commonLocation: "Kill the crypt keeper", sellRewards: [{ currency: "Bones", amount: 10800 }] },
  { name: "Crypt Keeper Head", description: "", rarity: "HALLOWEEN", category: "Halloween", price: 10000, priceNonContract: false, weight: 10, commonLocation: "Kill the crypt keeper", sellRewards: [{ currency: "Bones", amount: 31200 }] },
  { name: "Streamer Head", description: "", rarity: "HALLOWEEN", category: "Halloween", price: 13337, priceNonContract: false, weight: 4, commonLocation: "Kill streamer mutants", sellRewards: [{ currency: "Bones", amount: 13337 }] },

];

/* --- js/data/valuables/jewelry.js --- */
window.VALUABLES_JEWELRY = [

  { name: "Silver Ring", description: "", rarity: "COMMON", category: "Jewelry", price: 100, weight: 1, commonLocation: "Oasis City Jewelry" },
  { name: "Gold Ring", description: "", rarity: "UNCOMMON", category: "Jewelry", price: 200, weight: 1, commonLocation: "Oasis City Jewelry" },
  { name: "Sapphire Ring", description: "", rarity: "UNCOMMON", category: "Jewelry", price: 300, weight: 1, commonLocation: "Oasis City Jewelry" },
  { name: "Silver Chain", description: "", rarity: "UNCOMMON", category: "Jewelry", price: 350, weight: 2, commonLocation: "Oasis City Jewelry" },
  { name: "Ruby Ring", description: "", rarity: "EPIC", category: "Jewelry", price: 500, weight: 1, commonLocation: "Oasis City Jewelry" },
  { name: "Gold Chain", description: "", rarity: "EPIC", category: "Jewelry", price: 800, weight: 2, commonLocation: "Oasis City Jewelry" },
  { name: "Emerald Ring", description: "", rarity: "EPIC", category: "Jewelry", price: 1500, weight: 2, commonLocation: "Oasis City Jewelry" },
  { name: "Pearl Necklace", description: "", rarity: "LEGENDARY", category: "Jewelry", price: 6666, weight: 2, commonLocation: "Oasis City Jewelry" },
  { name: "Amethyst Ring", description: "", rarity: "MYTHIC", category: "Jewelry", price: 20000, weight: 1, commonLocation: "Oasis City Jewelry" },
  { name: "Diamond Ring", description: "", rarity: "LEGENDARY", category: "Jewelry", price: 8000, weight: 1, commonLocation: "Oasis City Jewelry" },
  { name: "Rollie", description: "", rarity: "LEGENDARY", category: "Jewelry", price: 50000, weight: 2, commonLocation: "Oasis City Jewelry" },

];

/* --- js/data/valuables/military.js --- */
window.VALUABLES_MILITARY = [
  { name: "Vortex Admin Laptop", description: "", rarity: "EPIC", category: "Military", price: 2200, weight: 6, commonLocation: "Fort Emberreach", sellRewards: [{ currency: "Military XP", amount: 300 }] },
  { name: "Anomaly Detector", description: "", rarity: "EPIC", category: "Military", price: 500, weight: 7, commonLocation: "Fort Emberreach", sellRewards: [{ currency: "Military XP", amount: 50 }] },
  { name: "Anomaly Hazard Detector", description: "", rarity: "EPIC", category: "Military", price: 700, weight: 7, commonLocation: "Fort Emberreach", sellRewards: [{ currency: "Military XP", amount: 75 }] },
  { name: "Altered Fruit", description: "", rarity: "RARE", category: "Military", price: 800, weight: 2, commonLocation: "Fort Emberreach", sellRewards: [{ currency: "Military XP", amount: 60 }] },
  { name: "Comms Device", description: "", rarity: "RARE", category: "Military", price: 600, weight: 5, commonLocation: "Fort Emberreach", sellRewards: [{ currency: "Military XP", amount: 60 }] },
  { name: "Anti-Matter Capsule", description: "", rarity: "MYTHIC", category: "Military", price: 7777, weight: 10, commonLocation: "Fort Emberreach", sellRewards: [{ currency: "Military XP", amount: 1777 }] },
  { name: "Cryo Coolant", description: "", rarity: "EPIC", category: "Military", price: 750, weight: 4, commonLocation: "Fort Emberreach", sellRewards: [{ currency: "Military XP", amount: 125 }] },
  { name: "Ice Crystal", description: "", rarity: "EPIC", category: "Military", price: 2500, weight: 4, commonLocation: "Fort Emberreach", sellRewards: [{ currency: "Military XP", amount: 300 }] },
  { name: "Military Laptop", description: "", rarity: "EPIC", category: "Military", price: 1500, weight: 6, commonLocation: "Fort Emberreach", sellRewards: [{ currency: "Military XP", amount: 250 }] },
  { name: "Mutant DNA", description: "", rarity: "MYTHIC", category: "Military", price: 6666, weight: 2, commonLocation: "Fort Emberreach", sellRewards: [{ currency: "Military XP", amount: 600 }] },
  { name: "Nuclear Briefcase", description: "", rarity: "MYTHIC", category: "Military", price: 3000, weight: 8, commonLocation: "Fort Emberreach", sellRewards: [{ currency: "Military XP", amount: 500 }] },
  { name: "Potent Fruit", description: "", rarity: "EPIC", category: "Military", price: 4000, weight: 2, commonLocation: "Fort Emberreach", sellRewards: [{ currency: "Military XP", amount: 200 }] },
  { name: "Radioactive Fruit", description: "", rarity: "RARE", category: "Military", price: 100, weight: 4, commonLocation: "Fort Emberreach", sellRewards: [{ currency: "Military XP", amount: 250 }] },
  { name: "Secret Files", description: "", rarity: "MYTHIC", category: "Military", price: 3000, weight: 2, commonLocation: "Fort Emberreach", sellRewards: [{ currency: "Military XP", amount: 300 }] },
  { name: "Vortex Project Files", description: "", rarity: "EPIC", category: "Military", price: 600, weight: 2, commonLocation: "Fort Emberreach", sellRewards: [{ currency: "Military XP", amount: 125 }] },
  { name: "Lab Recorder", description: "", rarity: "UNCOMMON", category: "Military", price: 400, weight: 3, commonLocation: "Fort Emberreach", sellRewards: [{ currency: "Military XP", amount: 30 }] },
  { name: "Shortwave Radio", description: "", rarity: "UNCOMMON", category: "Military", price: 300, weight: 4, commonLocation: "Fort Emberreach", sellRewards: [{ currency: "Military XP", amount: 50 }] },
  { name: "Satcom Radio", description: "", rarity: "EPIC", category: "Military", price: 900, weight: 4, commonLocation: "Fort Emberreach", sellRewards: [{ currency: "Military XP", amount: 150 }] },
  { name: "Geiger Counter", description: "", rarity: "RARE", category: "Military", price: 150, weight: 1, commonLocation: "Fort Emberreach", sellRewards: [{ currency: "Military XP", amount: 25 }] },
  { name: "Lab Report", description: "", rarity: "UNCOMMON", category: "Military", price: 100, weight: 2, commonLocation: "Fort Emberreach", sellRewards: [{ currency: "Military XP", amount: 40 }] },
  { name: "Uranium Capsule", description: "", rarity: "EPIC", category: "Military", price: 2000, weight: 5, commonLocation: "Fort Emberreach", sellRewards: [{ currency: "Military XP", amount: 200 }] },
  { name: "Vortex Admin Tapes", description: "", rarity: "EPIC", category: "Military", price: 700, weight: 3, commonLocation: "Fort Emberreach", sellRewards: [{ currency: "Military XP", amount: 100 }] },
  { name: "Subject DNA", description: "", rarity: "EPIC", category: "Military", price: 1000, weight: 2, commonLocation: "Fort Emberreach", sellRewards: [{ currency: "Military XP", amount: 250 }] },
  { name: "Warp Drive", description: "", rarity: "EPIC", category: "Military", price: 1800, weight: 6, commonLocation: "Fort Emberreach", sellRewards: [{ currency: "Military XP", amount: 550 }] },
  { name: "Ritual Skull", description: "", rarity: "EXOTIC", category: "Military", price: 66666, weight: 5, commonLocation: "Fort Emberreach", sellRewards: [{ currency: "Military XP", amount: 2500 }] },
  { name: "Void Gem", description: "", rarity: "EXOTIC", category: "Military", price: 100000, weight: 15, commonLocation: "Fort Emberreach", sellRewards: [{ currency: "Military XP", amount: 4000 }] },
  { name: "Anti-Matter Gem", description: "", rarity: "EXOTIC", category: "Military", price: 12666, weight: 10, commonLocation: "Fort Emberreach", sellRewards: [{ currency: "Military XP", amount: 777 }] },
  { name: "Telecrystal", description: "", rarity: "MYTHIC", category: "Military", price: 6161, weight: 4, commonLocation: "Fort Emberreach", sellRewards: [{ currency: "Military XP", amount: 350 }] },
  { name: "Void Fruit", description: "", rarity: "EXOTIC", category: "Military", price: 15000, weight: 6, commonLocation: "Fort Emberreach", sellRewards: [{ currency: "Military XP", amount: 1000 }] },
];
/* --- js/data/valuables/miscellaneous.js --- */
window.VALUABLES_MISCELLANEOUS = [

];

/* --- js/data/valuables/mission-items.js --- */
window.VALUABLES_MISSION_ITEMS = [

  { name: "Priceless Watch", description: "", rarity: "MISSION", category: "Mission Items", price: 0, weight: 1, commonLocation: "Buck Moneymaker's Office at Bank of Oasis" },
  { name: "Data Disk", description: "", rarity: "MISSION", category: "Mission Items", price: 0, weight: 1, commonLocation: "Crash Site at Snowy Mountain" },

];

/* --- js/data/valuables/shoes.js --- */
window.VALUABLES_SHOES = [
  { name: "Solid Gold Slides ", description: "", rarity: "LEGENDARY", category: "Shoes", price: 14000, weight: 2, commonLocation: "Shoe Locker Store" },
  { name: "Luxury Slides ", description: "", rarity: "EPIC", category: "Shoes", price: 1400, weight: 2, commonLocation: "Shoe Locker Store" },
  { name: "Future Sneakers", description: "", rarity: "EPIC", category: "Shoes", price: 900, weight: 4, commonLocation: "Shoe Locker Store" },
  { name: "Sky James Golds", description: "", rarity: "UNCOMMON", category: "Shoes", price: 600, weight: 4, commonLocation: "Shoe Locker Store" },
  { name: "Sky James Reds", description: "", rarity: "UNCOMMON", category: "Shoes", price: 400, weight: 4, commonLocation: "Shoe Locker Store" },
  { name: "Black Boots", description: "", rarity: "UNCOMMON", category: "Shoes", price: 80, weight: 4, commonLocation: "Shoe Locker Store" },
  { name: "Brown Boots", description: "", rarity: "UNCOMMON", category: "Shoes", price: 80, weight: 4, commonLocation: "Shoe Locker Store" },
  { name: "Cheap White Sneakers", description: "", rarity: "COMMON", category: "Shoes", price: 40, weight: 2, commonLocation: "Shoe Locker Store" },
  { name: "Cheap Black Sneakers", description: "", rarity: "COMMON", category: "Shoes", price: 40, weight: 2, commonLocation: "Shoe Locker Store" },
  { name: "Cheap Brown Sneakers", description: "", rarity: "COMMON", category: "Shoes", price: 40, weight: 2, commonLocation: "Shoe Locker Store" },

];

/* --- js/data/valuables/tech.js --- */
window.VALUABLES_TECH = [
  { name: "Bitcoin", description: "", rarity: "LEGENDARY", category: "Tech", price: 59000, weight: 1, commonLocation: "Computers" },
  { name: "TPU", description: "", rarity: "LEGENDARY", category: "Tech", price: 15000, weight: 4, commonLocation: "Tech Shack Store" },
  { name: "Cheap Laptop", description: "", rarity: "UNCOMMON", category: "Tech", price: 200, weight: 2, commonLocation: "Tech Shack Store" },
  { name: "CPU Fan", description: "", rarity: "COMMON", category: "Tech", price: 40, weight: 2, commonLocation: "Tech Shack Store" },
  { name: "Batteries", description: "", rarity: "COMMON", category: "Tech", price: 20, weight: 1, commonLocation: "Tech Shack Store" },
  { name: "Capacitors", description: "", rarity: "COMMON", category: "Tech", price: 30, weight: 1, commonLocation: "Tech Shack Store" },
  { name: "Wires", description: "", rarity: "COMMON", category: "Tech", price: 40, weight: 2, commonLocation: "Tech Shack Store" },
  { name: "RAM", description: "", rarity: "COMMON", category: "Tech", price: 100, weight: 1, commonLocation: "Tech Shack Store" },

];

/* --- js/data/vehicles/Flying/Crates/panther.js --- */
window.VEHICLE_PANTHER = [

  {
    name: "Panther",
    category: "Air",
    obtaining: "Vehicle Crates",
    description: "The Panther is a flying vehicle that is obtained from Vehicle Crates. It is a fast and maneuverable vehicle that is perfect for transportation and combat",
    type: "flying",
    repairPrice: 0,
    repairPriceGarage: 0,
    contractPrice: "Un-Buyable",
    requirement: "Get from Premium Vehicle Crates",
    stats: {
      vehicleType: "Rotor",
      seats: 6,
      topSpeed: 100,
      handling: 100,
      spoolTime: 4,
      Health: "800",
      armor: 2
    }
  },

];

/* --- js/data/vehicles/Flying/Davis/maverick.js --- */
window.VEHICLE_MAVERICK = [

  {
    name: "Maverick",
    category: "Air",
    obtaining: "Davis' Heliport",
    description: "The Maverick is a fast and agile helicopter that is perfect for transportation and combat. It is a fan favorite among players for its speed and maneuverability",
    type: "flying",
    repairPrice: 0,
    repairPriceGarage: 0,
    contractPrice: 8000000,
    stats: {
      vehicleType: "Rotor",
      seats: 4,
      topSpeed: 76,
      handling: 62,
      spoolTime: 3.5,
      Health: "1000",
      armor: 2
    }
  },

];

/* --- js/data/vehicles/Flying/Davis/mini-bird.js --- */
window.VEHICLE_MINI_BIRD = [

  {
    name: "Mini Bird",
    category: "Air",
    obtaining: "Davis' Heliport",
    description: "The Mini Bird is a fast and agile helicopter that is perfect for transportation and combat. It is mostly bought because it is the cheapest flying vehicle.",
    type: "flying",
    repairPrice: 0,
    repairPriceGarage: 0,
    contractPrice: 1400000,
    stats: {
      vehicleType: "Rotor",
      seats: 2,
      topSpeed: 37,
      handling: 23,
      spoolTime: 3,
      Health: "250",
      armor: 0
    }
  },

];

/* --- js/data/vehicles/Flying/Davis/scout.js --- */
window.VEHICLE_SCOUT = [

  {
    name: "Scout",
    category: "Air",
    obtaining: "Davis' Heliport",
    description: "It is a fast and agile helicopter that is perfect for transportation and combat",
    type: "flying",
    repairPrice: 0,
    repairPriceGarage: 0,
    contractPrice: 3200000,
    stats: {
      vehicleType: "Rotor",
      seats: 4,
      topSpeed: 64,
      handling: 47,
      spoolTime: 5,
      Health: "400",
      armor: 1
    }
  },

];

/* --- js/data/vehicles/Flying/Military/nighthawk.js --- */
window.VEHICLE_NIGHTHAWK = [

  {
    name: "Nighthawk",
    category: "Military",
    obtaining: "Davis' Heliport",
    description: "Very good for teams with its turret system",
    type: "flying",
    repairPrice: 0,
    repairPriceGarage: 0,
    contractPrice: 10000000,
    requirement: "Military LVL 40",
    stats: {
      vehicleType: "Rotor",
      seats: 4,
      topSpeed: 82,
      handling: 96,
      spoolTime: 4.5,
      Health: "1000",
      armor: 3
    }
  },

];

/* --- js/data/vehicles/Ground/Badlands/rift.js --- */
window.VEHICLE_RIFT = [

  {
    name: "Rift",
    category: "Motorcycle",
    obtaining: "Randys Motorshop",
    description: "The best and rarest motorcycle",
    type: "ground",
    repairPrice: 7500,
    repairPriceGarage: 2250,
    contractPrice: "Un-Buyable",
    requirement: "Get from Premium Vehicle Crates",
    stats: {
      vehicleType: "Super",
      seats: 2,
      topSpeed: 79,
      acceleration: 68,
      braking: 77,
      Health: "Body-250/Wheels-100",
      armor: 0
    }
  }

];

/* --- js/data/vehicles/Ground/Badlands/road-hog.js --- */
window.VEHICLE_ROAD_HOG = [

  {
    name: "Road Hog",
    category: "Motorcycle",
    obtaining: "Randys Motorshop",
    description: "A beginner-friendly motorcycle.",
    type: "ground",
    repairPrice: 600,
    repairPriceGarage: 180,
    contractPrice: 30000,
    stats: {
      vehicleType: "Cruiser",
      seats: 2,
      topSpeed: 36,
      acceleration: 31,
      braking: 51,
      Health: "Body-200/Wheels-100",
      armor: 0
    }
  }

];

/* --- js/data/vehicles/Ground/Badlands/rooster.js --- */
window.VEHICLE_ROOSTER = [

  {
    name: "Rooster",
    category: "Motorcycle",
    obtaining: "Randys Motorshop",
    description: "Cheapest of the motorcycles, gets the job done",
    type: "ground",
    repairPrice: 600,
    repairPriceGarage: 180,
    contractPrice: 1000,
    stats: {
      vehicleType: "Off-Road",
      seats: 2,
      topSpeed: 26,
      acceleration: 31,
      braking: 46,
      Health: "Body-200/Wheels-100",
      armor: 0
    }
  }

];

/* --- js/data/vehicles/Ground/Badlands/shinobi.js --- */
window.VEHICLE_SHINOBI = [

  {
    name: "Shinobi",
    category: "Motorcycle",
    obtaining: "Randys Motorshop",
    description: "Most expensive motorcycle, not the rarest",
    type: "ground",
    repairPrice: 3000,
    repairPriceGarage: 900,
    contractPrice: 700000,
    stats: {
      vehicleType: "Sport",
      seats: 2,
      topSpeed: 61,
      acceleration: 44,
      braking: 59,
      Health: "Body-200/Wheels-100/Windows-100",
      armor: 0
    }
  }

];

/* --- js/data/vehicles/Ground/Bayview/aegis.js --- */
window.VEHICLE_AEGIS = [

  {
    name: "Aegis",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "A very sturdy and expensive vehicle.",
    type: "ground",
    repairPrice: 3000,
    repairPriceGarage: 900,
    contractPrice: 2500000,
    stats: {
      vehicleType: "L-SUT",
      seats: 8,
      topSpeed: 44,
      acceleration: 31,
      braking: 51,
      Health: "Body-750/Wheels-100/Windows-100",
      armor: 3
    }
  }

];

/* --- js/data/vehicles/Ground/Bayview/beam.js --- */
window.VEHICLE_BEAM = [

  {
    name: "Beam",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "It is a very cool car, but not many players have bought it because there are better options at a similar price.",
    type: "ground",
    repairPrice: 600,
    repairPriceGarage: 180,
    contractPrice: 85000,
    stats: {
      vehicleType: "Sedan",
      seats: 4,
      topSpeed: 42,
      acceleration: 33,
      braking: 55,
      Health: "Body-200/Wheels-100/Windows-100",
      armor: 0
    }
  },

];

/* --- js/data/vehicles/Ground/Bayview/contender.js --- */
window.VEHICLE_CONTENDER = [

  {
    name: "Contender",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "The Contender is one of the most basic vehicles in the game. It is a sports car that many players use for its looks.",
    type: "ground",
    repairPrice: 600,
    repairPriceGarage: 180,
    contractPrice: 65000,
    stats: {
      vehicleType: "Muscle",
      seats: 2,
      topSpeed: 40,
      acceleration: 31,
      braking: 53,
      Health: "Body-200/Wheels-100/Windows-100",
      armor: 0
    }
  },

];

/* --- js/data/vehicles/Ground/Bayview/crowline.js --- */
window.VEHICLE_CROWLINE = [

  {
    name: "Crowline",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "Not many players buy this one, but it looks very nice and old style",
    type: "ground",
    repairPrice: 600,
    repairPriceGarage: 180,
    contractPrice: 120000,
    stats: {
      vehicleType: "Sedan",
      seats: 4,
      topSpeed: 34,
      acceleration: 30,
      braking: 51,
      Health: "Body-200/Wheels-100/Windows-100",
      armor: 1
    }
  },

];

/* --- js/data/vehicles/Ground/Bayview/falcon-gt.js --- */
window.VEHICLE_FALCON_GT = [

  {
    name: "Falcon GT",
    category: "Car",
    description: "The Falcon GT is a fast and agile sports car that is perfect for transportation and combat",
    type: "ground",
    obtaining: "Bayview Motors",
    repairPrice: 7500,
    repairPriceGarage: 2250,
    contractPrice: 6200000,
    stats: {
      vehicleType: "Super",
      seats: 2,
      topSpeed: 70,
      acceleration: 62,
      braking: 74,
      Health: "Body-250/Wheels-100/Windows-100",
      armor: 0
    }
  },

];

/* --- js/data/vehicles/Ground/Bayview/g-cruiser.js --- */
window.VEHICLE_G_CRUISER = [

  {
    name: "G-Cruiser",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "The G-Cruiser is a heavily armored SUV, used by teams",
    type: "ground",
    repairPrice: 1500,
    repairPriceGarage: 450,
    contractPrice: 280000,
    stats: {
      vehicleType: "L-SUV",
      seats: 4,
      topSpeed: 41,
      acceleration: 28,
      braking: 46,
      Health: "Body-500/Wheels-100/Windows-100",
      armor: 3
    }
  },

];

/* --- js/data/vehicles/Ground/Bayview/gemstone.js --- */
window.VEHICLE_GEMSTONE = [

  {
    name: "Gemstone",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "Bought mainly for its cool design; it is not especially good at anything, and there are better options at a similar price.",
    type: "ground",
    repairPrice: 1500,
    repairPriceGarage: 450,
    contractPrice: 400000,
    stats: {
      vehicleType: "L-Sedan",
      seats: 4,
      topSpeed: 46,
      acceleration: 35,
      braking: 56,
      Health: "Body-200/Wheels-100/Windows-100",
      armor: 0
    }
  },

];

/* --- js/data/vehicles/Ground/Bayview/helix.js --- */
window.VEHICLE_HELIX = [

  {
    name: "Helix",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "A high-performance sports coupe built for speed, control, and sharp handling.",
    type: "ground",
    repairPrice: 2250,
    repairPriceGarage: 7500,
    contractPrice: 15000000,
    stats: {
      vehicleType: "Hyper",
      seats: 2,
      topSpeed: 76,
      acceleration: 66,
      braking: 79,
      Health: "Body-250/Wheels-100/Windows-100",
      armor: 0
    }
  },

];

/* --- js/data/vehicles/Ground/Bayview/mochi.js --- */
window.VEHICLE_MOCHI = [

  {
    name: "Mochi",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "Flippy floppy lights, but not bad for a beginner car",
    type: "ground",
    repairPrice: 600,
    repairPriceGarage: 180,
    contractPrice: 6000,
    stats: {
      vehicleType: "Roadster",
      seats: 2,
      topSpeed: 39,
      acceleration: 30,
      braking: 52,
      Health: "Body-200/Wheels-100/Windows-100",
      armor: 0
    }
  },

];

/* --- js/data/vehicles/Ground/Bayview/nomad.js --- */
window.VEHICLE_NOMAD = [

  {
    name: "Nomad",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "The Nomad is mostly bought by teams that do not have enough money for anything better.",
    type: "ground",
    repairPrice: 600,
    repairPriceGarage: 180,
    contractPrice: 24000,
    stats: {
      vehicleType: "SUV",
      seats: 4,
      topSpeed: 33,
      acceleration: 31,
      braking: 46,
      Health: "Body-400/Wheels-100/Windows-100",
      armor: 2
    }
  },

];

/* --- js/data/vehicles/Ground/Bayview/pulse-477.js --- */
window.VEHICLE_PULSE_477 = [

  {
    name: "Pulse 477",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "The Pulse 477 is a fast and agile sports car that is perfect for transportation and combat",
    type: "ground",
    repairPrice: 3000,
    repairPriceGarage: 900,
    contractPrice: 2400000,
    stats: {
      vehicleType: "Sport",
      seats: 2,
      topSpeed: 60,
      acceleration: 45,
      braking: 63,
      Health: "Body-200/Wheels-100/Windows-100",
      armor: 0
    }
  },

];

/* --- js/data/vehicles/Ground/Bayview/ranger.js --- */
window.VEHICLE_RANGER = [

  {
    name: "Ranger",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "One of the cheapest cars in the game; it mostly looks good to new players, though.",
    type: "ground",
    repairPrice: 600,
    repairPriceGarage: 180,
    contractPrice: 3000,
    stats: {
      vehicleType: "Truck",
      seats: 4,
      topSpeed: 30,
      acceleration: 29,
      braking: 44,
      Health: "Body-300/Wheels-100/Windows-100",
      armor: 0
    }
  },

];

/* --- js/data/vehicles/Ground/Bayview/razor.js --- */
window.VEHICLE_RAZOR = [

  {
    name: "Razor",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "The Razor is a fast and agile sports car that is perfect for transportation and combat",
    type: "ground",
    repairPrice: 7500,
    repairPriceGarage: 2250,
    contractPrice: 3500000,
    stats: {
      vehicleType: "Super",
      seats: 2,
      topSpeed: 63,
      acceleration: 55,
      braking: 67,
      Health: "Body-200/Wheels-100/Windows-100",
      armor: 0
    }
  },

];

/* --- js/data/vehicles/Ground/Bayview/spectre.js --- */
window.VEHICLE_SPECTRE = [

  {
    name: "Spectre",
    category: "Car",
    obtaining: "Bayview Motors",
    type: "ground",
    description: "The most expensive car in the game, bought for flex and speed",
    repairPrice: 7500,
    repairPriceGarage: 2250,
    contractPrice: 8000000,
    stats: {
      vehicleType: "Super",
      seats: 2,
      topSpeed: 74,
      acceleration: 67,
      braking: 76,
      Health: "Body-250/Wheels-100/Windows-100",
      armor: 0
    }
  },

];

/* --- js/data/vehicles/Ground/Bayview/stallion-450.js --- */
window.VEHICLE_STALLION_450 = [

  {
    name: "Stallion 450",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "It is a very cool-looking car and one of the most beginner-friendly and affordable cars in the game.",
    type: "ground",
    repairPrice: 600,
    repairPriceGarage: 180,
    contractPrice: 185000,
    stats: {
      vehicleType: "Muscle",
      seats: 2,
      topSpeed: 45,
      acceleration: 34,
      braking: 54,
      Health: "Body-200/Wheels-100/Windows-100",
      armor: 0
    }
  },

];

/* --- js/data/vehicles/Ground/Bayview/stinger.js --- */
window.VEHICLE_STINGER = [

  {
    name: "Stinger",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "A sleek sport coupe tuned for quick cornering and confident highway pulls.",
    type: "ground",
    repairPrice: 3000,
    repairPriceGarage: 900,
    contractPrice: 1400000,
    stats: {
      vehicleType: "Sport",
      seats: 2,
      topSpeed: 56,
      acceleration: 49,
      braking: 64,
      Health: "Body-200/Wheels-100/Windows-100",
      armor: 0
    }
  },

];

/* --- js/data/vehicles/Ground/Bayview/trackstar.js --- */
window.VEHICLE_TRACKSTAR = [

  {
    name: "Trackstar",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "A very sturdy vehicle.",
    type: "ground",
    repairPrice: 1500,
    repairPriceGarage: 450,
    contractPrice: 220000,
    stats: {
      vehicleType: "L-SUV",
      seats: 4,
      topSpeed: 47,
      acceleration: 36,
      braking: 50,
      Health: "Body-300/Wheels-100/Windows-100",
      armor: 2
    }
  },

];

/* --- js/data/vehicles/Ground/Bayview/vanguard.js --- */
window.VEHICLE_VANGUARD = [

  {
    name: "Vanguard",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "Let's be honest: you bought it for the mission or got it from the Robux pack.",
    type: "ground",
    repairPrice: 3000,
    repairPriceGarage: 900,
    contractPrice: 750000,
    stats: {
      vehicleType: "Sport",
      seats: 2,
      topSpeed: 53,
      acceleration: 36,
      braking: 57,
      Health: "Body-200/Wheels-100/Windows-100",
      armor: 0
    }
  },

];

/* --- js/data/vehicles/Ground/Bayview/zoro.js --- */
window.VEHICLE_ZORO = [

  {
    name: "Zoro",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "The Zoro is a very strong car but it lacks speed",
    type: "ground",
    repairPrice: 3000,
    repairPriceGarage: 900,
    contractPrice: 900000,
    stats: {
      vehicleType: "Sport",
      seats: 4,
      topSpeed: 48,
      acceleration: 38,
      braking: 51,
      Health: "Body-400/Wheels-100/Windows-100",
      armor: 2
    }
  },

];

/* --- js/data/vehicles/Ground/Bayview/zorvello.js --- */
window.VEHICLE_ZORVELLO = [

  {
    name: "Zorvello",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "The Zorvello is a very fast and agile sports car that is perfect for transportation and combat",
    type: "ground",
    repairPrice: 7500,
    repairPriceGarage: 2250,
    contractPrice: 5000000,
    stats: {
      vehicleType: "Super",
      seats: 2,
      topSpeed: 67,
      acceleration: 62,
      braking: 71,
      Health: "Body-250/Wheels-100/Windows-100",
      armor: 0
    }
  },

];

/* --- js/data/vehicles/Ground/Crates/empyrean.js --- */
window.VEHICLE_EMPYREAN = [

  {
    name: "Empyrean",
    category: "Car",
    description: "Fastest ground vehicle in the game, flex rights",
    type: "ground",
    obtaining: "Vehicle Crates",
    repairPrice: 7500,
    repairPriceGarage: 2250,
    contractPrice: "Un-Buyable",
    requirement: "Get from Premium Vehicle Crates",
    stats: {
      vehicleType: "Super",
      seats: 2,
      topSpeed: 77,
      acceleration: 67,
      braking: 80,
      Health: "Body-250/Wheels-100/Windows-100",
      armor: 0
    }
  },

];

/* --- js/data/vehicles/Ground/Crates/horizon.js --- */
window.VEHICLE_HORIZON = [

  {
    name: "Horizon",
    category: "Car",
    description: "Beginner-friendly, though it is difficult to obtain from crates, so I do not know whether it is worth it.",
    type: "ground",
    obtaining: "Vehicle Crates",
    repairPrice: 3000,
    repairPriceGarage: 900,
    contractPrice: "Un-Buyable",
    requirement: "Get from Premium or Basic Vehicle Crates",
    stats: {
      vehicleType: "Sport",
      seats: 2,
      topSpeed: 46,
      acceleration: 36,
      braking: 55,
      Health: "Body-200/Wheels-100/Windows-100",
      armor: 0
    }
  },

];

/* --- js/data/vehicles/Ground/Crates/pulse-477-rs.js --- */
window.VEHICLE_PULSE_477_RS = [

  {
    name: "Pulse 477 RS",
    category: "Car",
    description: "Fast but not the fastest. It is a speedy car, but let's be honest: you wanted the Empyrean.",
    type: "ground",
    obtaining: "Vehicle Crates",
    repairPrice: 3000,
    repairPriceGarage: 900,
    contractPrice: "Un-Buyable",
    requirement: "Get from Premium Vehicle Crates",
    stats: {
      vehicleType: "Sport",
      seats: 2,
      topSpeed: 66,
      acceleration: 60,
      braking: 67,
      Health: "Body-250/Wheels-100/Windows-100",
      armor: 0
    }
  },

];

/* --- js/data/vehicles/Ground/Crates/roku.js --- */
window.VEHICLE_ROKU = [

  {
    name: "Roku",
    category: "Car",
    description: "Beginner-friendly, though it is difficult to obtain from crates, so I do not know whether it is worth it.",
    type: "ground",
    obtaining: "Vehicle Crates",
    repairPrice: 3000,
    repairPriceGarage: 900,
    contractPrice: "Un-Buyable",
    requirement: "Get from Premium or Basic Vehicle Crates",
    stats: {
      vehicleType: "Sport",
      seats: 2,
      topSpeed: 36,
      acceleration: 33,
      braking: 51,
      Health: "Body-200/Wheels-100/Windows-100",
      armor: 0
    }
  },

];

/* --- js/data/vehicles/Ground/Crates/temporo.js --- */
window.VEHICLE_TEMPORO = [

  {
    name: "Temporo",
    category: "Car",
    description: "It looks like a car made out of LEGO, but it is very speedy.",
    type: "ground",
    obtaining: "Vehicle Crates",
    repairPrice: 7500,
    repairPriceGarage: 2250,
    contractPrice: "Un-Buyable",
    requirement: "Get from Premium Vehicle Crates",
    stats: {
      vehicleType: "Super",
      seats: 2,
      topSpeed: 71,
      acceleration: 62,
      braking: 72,
      Health: "Body-250/Wheels-100/Windows-100",
      armor: 0
    }
  },

];

/* --- js/data/vehicles/Ground/Daily/rival.js --- */
window.VEHICLE_RIVAL = [

  {
    name: "Rival",
    category: "Car",
    description: "Decent acceleration and speed, pretty decent for beginners",
    type: "ground",
    obtaining: "Daily Rewards Day 3",
    repairPrice: 600,
    repairPriceGarage: 180,
    contractPrice: "Un-Buyable",
    requirement: "Daily Rewards",
    stats: {
      vehicleType: "Muscle",
      seats: 2,
      topSpeed: 39,
      acceleration: 31,
      braking: 53,
      Health: "Body-200/Wheels-100/Windows-100",
      armor: 0
    }
  }

];

/* --- js/data/vehicles/Ground/Halloween/rattler.js --- */
window.VEHICLE_RATTLER = [

  {
    name: "Rattler",
    category: "Car",
    obtaining: "Halloween Event",
    description: "It is an average car.",
    type: "ground",
    repairPrice: 7500,
    repairPriceGarage: 2250,
    contractPrice: "Un-Buyable",
    requirement: "Halloween Even Shop",
    stats: {
      vehicleType: "Sport",
      seats: 2,
      topSpeed: 46,
      acceleration: 47,
      braking: 57,
      Health: "Body-400/Wheels-100/Windows-100",
      armor: 2
    }
  }

];

/* --- js/data/vehicles/Ground/Halloween/reaper.js --- */
window.VEHICLE_REAPER = [

  {
    name: "Reaper",
    category: "Motorcycle",
    obtaining: "Halloween Event",
    description: "It is a very good bike.",
    type: "ground",
    repairPrice: 7500,
    repairPriceGarage: 2250,
    contractPrice: "Un-Buyable",
    requirement: "Halloween Even Shop",
    stats: {
      vehicleType: "Super",
      seats: 2,
      topSpeed: 70,
      acceleration: 65,
      braking: 77,
      Health: "Body-200/Wheels-100",
      armor: 0
    }
  }

];

/* --- js/data/vehicles/Ground/Military/beartooth.js --- */
window.VEHICLE_BEARTOOTH = [
  {
    name: "Beartooth",
    category: "Military",
    obtaining: "Bayview Motors",
    description: "A four-seat L-SUV.",
    type: "ground",
    repairPrice: 600,
    repairPriceGarage: 180,
    contractPrice: 2000000,
    requirement: "Military LVL 30",
    stats: {
      vehicleType: "L-SUV",
      seats: 4,
      topSpeed: 42,
      acceleration: 34,
      braking: 55,
      Health: "Body-800/Wheels-300/Windows-400",
      armor: 4
    }
  }
];
/* --- js/data/vehicles/Ground/Military/mule.js --- */
window.VEHICLE_MULE = [

  {
    name: "Mule",
    category: "Military",
    obtaining: "Randys Motorshop",
    description: "A three-seat cruiser motorcycle.",
    type: "ground",
    repairPrice: 600,
    repairPriceGarage: 180,
    contractPrice: 25000,
    requirement: "Military LVL 20",
    stats: {
      vehicleType: "Cruiser",
      seats: 3,
      topSpeed: 46,
      acceleration: 40,
      braking: 57,
      Health: "Body-200/Wheels-100",
      armor: 0
    }
  }

];
/* --- js/data/vehicles/Ground/Police/interceptor.js --- */
window.VEHICLE_INTERCEPTOR = [

  {
    name: "Interceptor",
    category: "Car",
    description: "Pretty fast car for a police vehicle",
    type: "ground",
    obtaining: "Police Level 1",
    contractPrice: 40000,
    requirement: "Police LVL 10",
    repairPrice: 900,
    repairPriceGarage: 200,
    seats: 4,
    stats: {
      vehicleType: "Sedan",
      topSpeed: 40,
      acceleration: 31,
      braking: 52,
      Health: "Body-400/Wheels-100/Windows-100",
      armor: 2
    }
  },

];

/* --- js/data/vehicles/Ground/Police/warden.js --- */
window.VEHICLE_WARDEN = [

  {
    name: "Warden",
    category: "Car",
    description: "The Warden is a heavily armored police car that is used by the police to patrol the city",
    type: "ground",
    obtaining: "Police Level 5",
    repairPrice: 3000,
    repairPriceGarage: 900,
    contractPrice: 5000000,
    requirement: "Police LVL 40",
    stats: {
      vehicleType: "Tactical",
      seats: 8,
      topSpeed: 47,
      acceleration: 31,
      braking: 53,
      Health: "Body-1,500/Wheels-500/Windows-700",
      armor: 6
    }
  },

];

/* --- js/data/vehicles/Ground/Starter/cruiser.js --- */
window.VEHICLE_CRUISER = [

  {
    name: "Cruiser",
    category: "Car",
    obtaining: "Starter",
    description: "Your first car, brings back memories",
    type: "ground",
    repairPrice: 0,
    repairPriceGarage: 0,
    contractPrice: 250,
    stats: {
      vehicleType: "Sedan",
      seats: 4,
      topSpeed: 37,
      acceleration: 30,
      braking: 51,
      Health: "Body-200/Wheels-100/Windows-100",
      armor: 0
    }
  },

];

/* --- js/data/vehicles/Ground/Syndicate/blade.js --- */
window.VEHICLE_BLADE = [

  {
    name: "Blade",
    category: "Car",
    description: "Blade is a fast and very armored car, which makes it good at both escaping and chasing",
    type: "ground",
    obtaining: "Syndicate Level 5",
    repairPrice: 3000,
    repairPriceGarage: 900,
    contractPrice: 5000000,
    requirement: "Syndicate LVL 40",
    stats: {
      vehicleType: "Sport",
      seats: 2,
      topSpeed: 55,
      acceleration: 44,
      braking: 61,
      Health: "Body-1,000/Wheels-300/Windows-400",
      armor: 5
    }
  },

];

/* --- js/data/weapons/Equipment/ballistic-shield.js --- */
window.WEAPON_BALLISTIC_SHIELD = [
  {
    name: "Ballistic Shield",
    category: "Equipment",
    description: "Shield that can block bullets",
    obtaining: "Police Level 2",
    reBuyPrice: 3500,
    sellPrice: 1050,
    contractPrice: 10000,
    requirement: "Police LVL 10",
  }
];

/* --- js/data/weapons/Explosives/c4.js --- */
window.WEAPON_C4 = [
  {
    name: "C4",
    category: "Explosives",
    description: "Explosive used for destroying vault doors",
    reBuyPrice: 250,
    sellPrice: 75,
    contractPrice: 3000,
    stats: {
      ammo: "1/10",
      ammoPrice: "$250 for 1",
      damage: "35",
      firerate: 0,
      reload: 0,
      accuracy: "0"
    }
  }
];

/* --- js/data/weapons/Explosives/flashbang.js --- */
window.WEAPON_FLASHBANG = [
  {
    name: "Flashbang",
    category: "Explosives",
    description: "A throwable grenade that creates a bright flash of light and a loud noise, temporarily blinding and deafening anyone nearby.",
    obtaining: "Police Level 3",
    reBuyPrice: 1500,
    sellPrice: 450,
    contractPrice: 50000,
    requirement: "Police LVL 20",
    stats: {
      ammo: "1/2",
      ammoPrice: "1500 for 1",
      damage: "Head-0/Torso-0/Limbs-0",
      firerate: 0,
      reload: 0,
      accuracy: "0"
    }
  }
];

/* --- js/data/weapons/Explosives/grenade-launcher.js --- */
window.WEAPON_GRENADE_LAUNCHER = [
  {
    name: "Grenade Launcher",
    category: "Explosives",
    description: "A grenade launcher that shoots grenades",
    obtaining: "Police Level 4",
    reBuyPrice: 8000,
    sellPrice: 2400,
    contractPrice: 1200000,
    requirement: "Police LVL 30",
    stats: {
      ammo: "1/8",
      ammoPrice: "Cant buy ammo",
      damage: "80",
      firerate: 13,
      reload: 4.5,
      accuracy: "±12.20m @ 200m"
    }
  }
];

/* --- js/data/weapons/Explosives/m67.js --- */
window.WEAPON_M67 = [
  {
    name: "M67",
    category: "Explosives",
    description: "A throwable grenade that explodes after a few seconds",
    reBuyPrice: 1500,
    sellPrice: 450,
    contractPrice: 50000,
    stats: {
      ammo: "1/3",
      ammoPrice: "$1500 for 1",
      damage: "Head-100/Torso-100/Limbs-100",
      firerate: 0,
      reload: 0,
      accuracy: "0"
    }
  }
];

/* --- js/data/weapons/Explosives/rpg-7.js --- */
window.WEAPON_RPG_7 = [
  {
    name: "RPG-7",
    category: "Explosives",
    description: "A rocket launcher that shoots rockets",
    reBuyPrice: 10000,
    sellPrice: 3000,
    contractPrice: 725000,
    stats: {
      ammo: "1/6",
      ammoPrice: "$1000 for 1",
      damage: "80",
      firerate: 8,
      reload: 7,
      accuracy: "±12.20m @ 200m"
    }
  }
];

/* --- js/data/weapons/Golden/golden-ak-47.js --- */
window.WEAPON_GOLDEN_AK_47 = [

  {
    name: "Golden AK-47",
    category: "Golden",
    description: "Now in gold form",
    obtaining: "Airdrop",
    contractPrice: "Un-Buyable",
    sellPrice: 60000,
    stats: {
      ammo: "30/300",
      ammoPrice: "$600 for 10",
      damage: "Head-10/Torso-8/Limbs-8",
      firerate: 750,
      reload: 2,
      accuracy: "±1.50m @ 50m"
    },
    attachments: {
      Optics: [
        { name: "Holographic Sight", price: 12500 },
        { name: "Reflex Sight", price: 20000 },
          { name: "ACOG", price: 250000 }
      ],
      Muzzle: [
        { name: "Mono Suppressor", price: 32000 }
      ],
      Underbarrel: [
        { name: "Horizontal Foregrip", price: 5000 },
        { name: "Vertical Foregrip", price: 7500 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ]
    }
  },

];

/* --- js/data/weapons/Golden/golden-barrett-m82.js --- */
window.WEAPON_GOLDEN_BARRETT_M82 = [

  {
    name: "Golden Barrett M82",
    category: "Golden",
    description: "Now in gold form",
    obtaining: "Airdrop",
    contractPrice: "Un-Buyable",
    sellPrice: 300000,
    stats: {
      ammo: "5/30",
      ammoPrice: "$2000 for 5",
      damage: "Head-200/Torso-80/Limbs-80",
      firerate: 30,
      reload: 3.5,
      accuracy: "±0.40m @ 50m"
    },
    attachments: {
      Optics: [
        { name: "Holographic Sight", price: 12500 },
        { name: "Reflex Sight", price: 20000 },
          { name: "ACOG", price: 250000 },
        { name: "Rifle Scope", price: 1250000 },
        { name: "Nightforce Scope", price: 2500000 }
      ],
      Underbarrel: [
        { name: "Horizontal Foregrip", price: 5000 },
        { name: "Vertical Foregrip", price: 7500 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ]
    }
  },

];

/* --- js/data/weapons/Golden/golden-deagle.js --- */
window.WEAPON_GOLDEN_DEAGLE = [

  {
    name: "Golden Deagle",
    category: "Golden",
    description: "Now in gold form",
    obtaining: "Airdrop",
    sellPrice: 21000,
    contractPrice: "Un-Buyable",
    stats: {
      ammo: "8/160",
      ammoPrice: "$160 for 8",
      damage: "Head-40/Torso-25/Limbs-20",
      firerate: 200,
      reload: 3,
      accuracy: "±0.70m @ 25m"
    },
    attachments: {
      Optics: [
        { name: "Pistol Holo", price: 12500 },
        { name: "Reflex Sight", price: 20000 }
      ],
      Muzzle: [
        { name: "Pistol Suppressor", price: 16000 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ]
    }
  },

];

/* --- js/data/weapons/Golden/golden-m60.js --- */
window.WEAPON_GOLDEN_M60 = [

  {
    name: "Golden M60",
    category: "Golden",
    description: "Now in gold form",
    contractPrice: "Un-Buyable",
    obtaining: "Found in Military Crates, or Destroying the Tank",
    stats: {
      ammo: "100/800",
      ammoPrice: "$1000 for 100",
      damage: "Head-15/Torso-11/Limbs-9",
      firerate: 750,
      reload: 5,
      accuracy: "±5.30m @ 50m"
    },
    attachments: {
      Optics: [
        { name: "Holographic Sight", price: 12500 },
        { name: "Reflex Sight", price: 20000 },
        { name: "ACOG", price: 250000 },
        { name: "Rifle Scope", price: 1250000 }
      ],
      Muzzle: [
        { name: "Mono Suppressor", price: 32000 }
      ],
      Underbarrel: [
        { name: "M60 Bipod", price: 5000 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ]
    }
  },

];

/* --- js/data/weapons/Golden/golden-p90.js --- */
window.WEAPON_GOLDEN_P90 = [

  {
    name: "Golden P90",
    category: "Golden",
    description: "Now in gold form",
    contractPrice: "Un-Buyable",
    obtaining: "Found in Military Crates, or Destroying the Tank",
    stats: {
      ammo: "50/700",
      ammoPrice: "$500 for 50",
      damage: "Head-9/Torso-7/Limbs-7",
      firerate: 909,
      reload: 3.8,
      accuracy: "±0.70m @ 50m"
    },
    attachments: {
      Optics: [
        { name: "Holographic Sight", price: 12500 },
        { name: "Reflex Sight", price: 20000 },
        { name: "ACOG", price: 250000 }
      ],
      Muzzle: [
        { name: "Mono Suppressor", price: 32000 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ]
    }
  },

];

/* --- js/data/weapons/Golden/golden-svd.js --- */
window.WEAPON_GOLDEN_SVD = [

  {
    name: "Golden SVD",
    category: "Golden",
    description: "Now in gold form",
    contractPrice: "Un-Buyable",
    obtaining: "Found in Military Crates, or Destroying the Tank",
    stats: {
      ammo: "10/110",
      ammoPrice: "$600 for 10",
      damage: "Head-90/Torso-45/Limbs-45",
      firerate: 150,
      reload: 4,
      accuracy: "±0.40m @ 50m"
    },
    attachments: {
      Optics: [
        { name: "Holographic Sight", price: 12500 },
        { name: "Reflex Sight", price: 20000 },
        { name: "PSO Scope", price: 0 },
        { name: "ACOG", price: 250000 }
      ],
      Muzzle: [
        { name: "Mono Suppressor", price: 32000 }
      ],
      Underbarrel: [
        { name: "Horizontal Foregrip", price: 5000 },
        { name: "Vertical Foregrip", price: 7500 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ]
    }
  },

];

/* --- js/data/weapons/Heavy/ak-47.js --- */
window.WEAPON_AK_47 = [

  {
    name: "AK-47",
    category: "Heavy",
    description: "A very powerful rifle, but it lacks speed",
    reBuyPrice: 2000,
    sellPrice: 600,
    contractPrice: 90000,
    stats: {
      ammo: "30/300",
      ammoPrice: "$4500 for 30",
      damage: "Head-10/Torso-8/Limbs-8",
      firerate: 750,
      reload: 2,
      accuracy: "±1.50m @ 50m"
    },
    attachments: {
      Optics: [
        { name: "Holographic Sight", price: 12500 },
        { name: "Reflex Sight", price: 20000 },
        { name: "ACOG", price: 250000 }
      ],
      Muzzle: [
        { name: "Mono Suppressor", price: 32000 }
      ],
      Underbarrel: [
        { name: "Horizontal Foregrip", price: 5000 },
        { name: "Vertical Foregrip", price: 7500 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ]
    }
  },

];

/* --- js/data/weapons/Heavy/aug-a1.js --- */
window.WEAPON_AUG_A1 = [

  {
    name: "AUG A1",
    category: "Heavy",
    description: "SUCKS, VERY BAD GUN",
    reBuyPrice: 1000,
    sellPrice: 300,
    contractPrice: 25000,
    stats: {
      ammo: "30/270",
      ammoPrice: "$450 for 30",
      damage: "Head-8/Torso-7/Limbs-6",
      firerate: 681,
      reload: 3,
      accuracy: "±0.90m @ 50m"
    },
    attachments: {
      Optics: [
        { name: "AUG Scope", price: 100000 }
      ],
      Muzzle: [
        { name: "Mono Suppressor", price: 32000 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ]
    }
  },

];

/* --- js/data/weapons/Heavy/awm.js --- */
window.WEAPON_AWM = [

  {
    name: "AWM",
    category: "Heavy",
    description: "The AWM is a bolt-action sniper rifle renowned for its exceptional range and high damage output, making it a favorite among long-distance marksmen.",
    reBuyPrice: 8000,
    sellPrice: 2400,
    contractPrice: 2500000,
    stats: {
      ammo: "5/40",
      ammoPrice: "$750 for 5",
      damage: "Head-150/Torso-65/Limbs-50",
      firerate: 30,
      reload: 3.5,
      accuracy: "±0.40m @ 50m"
    },
    attachments: {
      Optics: [
        { name: "Holographic Sight", price: 12500 },
        { name: "Reflex Sight", price: 20000 },
        { name: "ACOG", price: 250000 },
        { name: "Rifle Scope", price: 1250000 }
      ],
      Muzzle: [
        { name: "Mono Suppressor", price: 32000 }
      ],
      Underbarrel: [
        { name: "Horizontal Foregrip", price: 5000 },
        { name: "Vertical Foregrip", price: 7500 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ]
    }
  },

];

/* --- js/data/weapons/Heavy/barrett-m82.js --- */
window.WEAPON_BARRETT_M82 = [

  {
    name: "Barrett M82",
    category: "Heavy",
    description: "A legendary sniper that can one-shot anyone with a headshot",
    obtaining: "Airdrop",
    contractPrice: "Un-Buyable",
    requirement: "Found in Airdrops",
    sellPrice: 30000,
    stats: {
      ammo: "5/30",
      ammoPrice: "$1000 for 5",
      damage: "Head-150/Torso-80/Limbs-80",
      firerate: 30,
      reload: 3.5,
      accuracy: "±0.40m @ 50m"
    },
    attachments: {
      Optics: [
        { name: "Holographic Sight", price: 12500 },
        { name: "Reflex Sight", price: 20000 },
          { name: "ACOG", price: 250000 },
        { name: "Rifle Scope", price: 1250000 },
        { name: "Nightforce Scope", price: 2500000 }
      ],
      Underbarrel: [
        { name: "Horizontal Foregrip", price: 5000 },
        { name: "Vertical Foregrip", price: 7500 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ]
    }
  },

];

/* --- js/data/weapons/Heavy/flamethrower.js --- */
window.WEAPON_FLAMETHROWER = [

  {
    name: "Flamethrower",
    category: "Heavy",
    description: "It is not that good, but it can be used to burn mutants.",
    reBuyPrice: 6000,
    sellPrice: 1800,
    contractPrice: "Un-Buyable",
    requirement: "Halloween Even Shop",
    stats: {
      ammo: "500/1500",
      ammoPrice: "$2500 for 500",
      damage: "Head-9/Torso-9/Limbs-9",
      firerate: 750,
      reload: 5,
      accuracy: "±4.40m @ 50m"
    },
  },

];

/* --- js/data/weapons/Heavy/fn-fal.js --- */
window.WEAPON_FN_FAL = [

  {
    name: "FN FAL",
    category: "Heavy",
    description: "The FN FAL is a heavy-hitting automatic rifle with excellent range and damage, making it a favorite for mid-to-long range engagements. It features moderate recoil and a solid magazine capacity, balancing power with control.",
    obtaining: "Syndicate Level 4",
    reBuyPrice: 3000,
    sellPrice: 900,
    contractPrice: 400000,
    requirement: "Syndicate LVL 30",
    stats: {
      ammo: "20/280",
      ammoPrice: "$200 for 20",
      damage: "Head-14/Torso-10/Limbs-9",
      firerate: 705,
      reload: 2.5,
      accuracy: "±1.10m @ 50m"
    },
    attachments: {
      Optics: [
        { name: "Holographic Sight", price: 12500 },
        { name: "Reflex Sight", price: 20000 },
        { name: "ACOG", price: 250000 }
      ],
      Muzzle: [
        { name: "Mono Suppressor", price: 32000 }
      ],
      Underbarrel: [
        { name: "Horizontal Foregrip", price: 5000 },
        { name: "Vertical Foregrip", price: 7500 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ]
    }
  },

];

/* --- js/data/weapons/Heavy/kar98k.js --- */
window.WEAPON_KAR98K = [

  {
    name: "Kar98k",
    category: "Heavy",
    description: "A very powerful sniper, but it lacks speed",
    reBuyPrice: 3000,
    sellPrice: 900,
    contractPrice: 350000,
    requirement: "Military LVL 30",
    stats: {
      ammo: "5/40",
      ammoPrice: "$250 for 5",
      damage: "Head-150/Torso-65/Limbs-50",
      firerate: 30,
      reload: 0.9,
      accuracy: "±0.40m @ 50m"
    },
    attachments: {
      Optics: [
        { name: "Holographic Sight", price: 12500 },
        { name: "Reflex Sight", price: 20000 },
        { name: "ACOG", price: 250000 },
        { name: "Riflescope", price: 1250000},
      ],
      Muzzle: [
        { name: "Mono Suppressor", price: 32000 }
      ],
      Underbarrel: [
        { name: "Horizontal Foregrip", price: 5000 },
        { name: "Vertical Foregrip", price: 7500 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ]
    }
  },

];

/* --- js/data/weapons/Heavy/m249-saw.js --- */
window.WEAPON_M249_SAW = [

  {
    name: "M249 SAW",
    category: "Heavy",
    description: "Overall a faster variant of the M60",
    reBuyPrice: 10000,
    sellPrice: 3000,
    contractPrice: 5000000,
    requirement: "Military LVL 40",
    stats: {
      ammo: "100/800",
      ammoPrice: "$1000 for 100",
      damage: "Head-15/Torso-11/Limbs-9",
      firerate: 895,
      reload: 5,
      accuracy: "±4.40m @ 50m"
    },
    attachments: {
      Optics: [
        { name: "Holographic Sight", price: 12500 },
        { name: "ACOG", price: 250000 },
      ],
      Muzzle: [
        { name: "Mono Suppressor", price: 32000 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ]
    }
  },

];

/* --- js/data/weapons/Heavy/m4a1.js --- */
window.WEAPON_M4A1 = [

  {
    name: "M4A1",
    category: "Heavy",
    description: "The M4A1 is a lightweight and versatile carbine known for its high rate of fire and low recoil. It’s a perfect all-rounder for players who need a reliable weapon in close-quarters combat and mid-range engagements.",
    reBuyPrice: 4000,
    sellPrice: 1200,
    contractPrice: 750000,
    stats: {
      ammo: "30/420",
      ammoPrice: "$600 for 30",
      damage: "Head-11/Torso-9/Limbs-8",
      firerate: 1000,
      reload: 2,
      accuracy: "±0.90m @ 50m"
    },
    attachments: {
      Optics: [
        { name: "Holographic Sight", price: 12500 },
        { name: "Reflex Sight", price: 20000 },
        { name: "ACOG", price: 250000 }
      ],
      Muzzle: [
        { name: "Mono Suppressor", price: 32000 }
      ],
      Underbarrel: [
        { name: "Horizontal Foregrip", price: 5000 },
        { name: "Vertical Foregrip", price: 7500 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ]
    }
  },

];

/* --- js/data/weapons/Heavy/m60.js --- */
window.WEAPON_M60 = [

  {
    name: "M60",
    category: "Heavy",
    description: "Most used gun in the game, very OP",
    reBuyPrice: 10000,
    sellPrice: 3000,
    contractPrice: 6400000,
    stats: {
      ammo: "100/800",
      ammoPrice: "$1000 for 100",
      damage: "Head-15/Torso-11/Limbs-9",
      firerate: 750,
      reload: 5,
      accuracy: "±5.30m @ 50m"
    },
    attachments: {
      Optics: [
        { name: "Holographic Sight", price: 12500 },
        { name: "Reflex Sight", price: 20000 },
        { name: "ACOG", price: 250000 },
        { name: "Rifle Scope", price: 1250000 }
      ],
      Muzzle: [
        { name: "Mono Suppressor", price: 32000 }
      ],
      Underbarrel: [
        { name: "M60 Bipod", price: 5000 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ]
    }
  },

];

/* --- js/data/weapons/Heavy/svd.js --- */
window.WEAPON_SVD = [

  {
    name: "SVD",
    category: "Heavy",
    description: "The SVD is a semi-automatic sniper rifle that balances power and rate of fire, making it effective for both aggressive and defensive playstyles.",
    reBuyPrice: 10000,
    sellPrice: 3000,
    contractPrice: 5000000,
    stats: {
      ammo: "10/110",
      ammoPrice: "$600 for 10",
      damage: "Head-90/Torso-45/Limbs-45",
      firerate: 150,
      reload: 4,
      accuracy: "±0.40m @ 50m"
    },
    attachments: {
      Optics: [
        { name: "Holographic Sight", price: 12500 },
        { name: "Reflex Sight", price: 20000 },
        { name: "PSO Scope", price: 0 },
        { name: "ACOG", price: 250000 }
      ],
      Muzzle: [
        { name: "Mono Suppressor", price: 32000 }
      ],
      Underbarrel: [
        { name: "Horizontal Foregrip", price: 5000 },
        { name: "Vertical Foregrip", price: 7500 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ]
    }
  },

];

/* --- js/data/weapons/Light/deagle.js --- */
window.WEAPON_DEAGLE = [

  {
    name: "Deagle",
    category: "Light",
    description: "A powerful pistol with high damage and recoil",
    obtaining: "Syndicate Level 3",
    reBuyPrice: 3500,
    sellPrice: 1050,
    contractPrice: 100000,
    requirement: "Syndicate LVL 20",
    stats: {
      ammo: "8/160",
      ammoPrice: "$80 for 8",
      damage: "Head-40/Torso-25/Limbs-20",
      firerate: 200,
      reload: 3,
      accuracy: "±0.70m @ 25m"
    },
    attachments: {
      Optics: [
        { name: "Pistol Holo", price: 12500 },
        { name: "Reflex Sight", price: 20000 }
      ],
      Muzzle: [
        { name: "Pistol Suppressor", price: 16000 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ]
    }
  },

];

/* --- js/data/weapons/Light/glock-18c.js --- */
window.WEAPON_GLOCK_18C = [

  {
    name: "Glock 18c",
    category: "Light",
    description: "A fully automatic pistol with high fire rate",
    reBuyPrice: 2000,
    sellPrice: 600,
    contractPrice: 400000,
    stats: {
      ammo: "19/285",
      ammoPrice: "$380 for 19",
      damage: "11-9-8",
      firerate: 750,
      reload: 3,
      accuracy: "±0.50m @ 25m"
    },
    attachments: {
      Optics: [
        { name: "Pistol Holo", price: 12500 },
        { name: "Reflex Sight", price: 20000 }
      ],
      Muzzle: [
        { name: "Pistol Suppressor", price: 16000 }
      ],
      Stock: [
        { name: "Pistol Stock", price: 70000 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ]
    }
  },

];

/* --- js/data/weapons/Light/light-carbine.js --- */
window.WEAPON_LIGHT_CARBINE = [

  {
    name: "Light Carbine",
    category: "Light",
    description: "A beginner friendly rifle",
    reBuyPrice: 300,
    sellPrice: 90,
    contractPrice: 2500,
    stats: {
      ammo: "15/150",
      ammoPrice: "$75 for 15",
      damage: "Head-9/Torso-8/Limb-7",
      firerate: 545,
      reload: 1.6,
      accuracy: "±1.10m @ 50m"
    },
    attachments: {
      Optics: [
        { name: "Holographic Sight", price: 12500 },
        { name: "Reflex Sight", price: 20000 },
        { name: "ACOG", price: 250000 }
      ],
      Muzzle: [
        { name: "Mono Suppressor", price: 32000 }
      ],
      Underbarrel: [
        { name: "Horizontal Foregrip", price: 5000 },
        { name: "Vertical Foregrip", price: 7500 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ]
    }
  },

];

/* --- js/data/weapons/Light/m9.js --- */
window.WEAPON_M9 = [

  {
    name: "M9",
    category: "Light",
    description: "A beginner friendly pistol",
    reBuyPrice: 100,
    sellPrice: 30,
    contractPrice: 250,
    stats: {
      ammo: "15/300",
      ammoPrice: "$150 for 15",
      damage: "Head-14/Torso-10/Limbs-8",
      firerate: 400,
      reload: 2.5,
      accuracy: "±0.40m @ 25m"
    },
    attachments: {
      Optics: [
        { name: "Reflex Sight", price: 12500 },
        { name: "Pistol Holo", price: 20000 }
      ],
      Muzzle: [
        { name: "Pistol Suppressor", price: 16000 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ]
    }
  },

];

/* --- js/data/weapons/Light/raging-bull.js --- */
window.WEAPON_RAGING_BULL = [

  {
    name: "Raging Bull",
    category: "Light",
    description: "A semi-automatic pistol.",
    reBuyPrice: 2500,
    sellPrice: 750,
    contractPrice: 100000,
    requirement: "Military LVL 20",
    stats: {
      ammo: "6/60",
      ammoPrice: "$90 for 6",
      damage: "Head-50/Torso-35/Limbs-25",
      firerate: 142,
      reload: 4.7,
      accuracy: "±0.70m @ 25m"
    },

    attachments: {
      Optics: [
        { name: "Holographic Sight", price: 12500 },
        { name: "Reflex Sight", price: 20000 },
      ],
      Muzzle: [
        { name: "Mono Suppressor", price: 32000 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ]
    }
  },

];
/* --- js/data/weapons/Light/raygun.js --- */
window.WEAPON_RAYGUN = [

  {
    name: "Raygun",
    category: "Light",
    description: "Powerful against mutants, but not so much against players.",
    obtaining: "Halloween Event",
    reBuyPrice: 2500,
    sellPrice: 750,
    contractPrice: "Un-Buyable",
    requirement: "Halloween Even Shop",
    stats: {
      ammo: "10/200",
      ammoPrice: "$50 for 10",
      damage: "Head-25/Torso-25/Limbs-25",
      firerate: 193,
      reload: 3.8,
      accuracy: "±0.30m @ 25m"
    },
  },

];

/* --- js/data/weapons/Light/sawn-off.js --- */
window.WEAPON_SAWN_OFF = [

  {
    name: "Sawn Off",
    category: "Light",
    description: "You will not do much with this one.",
    reBuyPrice: 150,
    sellPrice: 45,
    contractPrice: 800,
    stats: {
      ammo: "2/30",
      ammoPrice: "$20 for 2",
      damage: "Head-7/Torso-6/Limbs-4",
      pellets: 8,
      firerate: 193,
      reload: 3.8,
      accuracy: "±18.20m @ 25m"
    }
  }

];

/* --- js/data/weapons/Light/skorpion.js --- */
window.WEAPON_SKORPION = [

  {
    name: "Skorpion",
    category: "Light",
    description: "It is an average gun: not too good, not too bad.",
    reBuyPrice: 1000,
    sellPrice: 300,
    contractPrice: 25000,
    stats: {
      ammo: "20/220",
      ammoPrice: "$200 for 20",
      damage: "Head-9/Torso-8/Limbs-6",
      firerate: 1200,
      reload: 2,
      accuracy: "±0.70m @ 25m"
    },
    attachments: {
      Muzzle: [
        { name: "Pistol Suppressor", price: 16000 }
      ]
    }
  },

];

/* --- js/data/weapons/Light/uzi.js --- */
window.WEAPON_UZI = [

  {
    name: "Uzi",
    category: "Light",
    description: "Very annoying to go against",
    reBuyPrice: 500,
    sellPrice: 150,
    contractPrice: 6500,
    stats: {
      ammo: "25/250",
      ammoPrice: "$250 for 25",
      damage: "Head-7/Torso-6/Limbs-5",
      firerate: 1500,
      reload: 2.2,
      accuracy: "±0.90m @ 50m"
    },
    attachments: {
      Muzzle: [
        { name: "Mono Suppressor", price: 32000 }
      ],
      Stock: [
        { name: "Uzi Stock", price: 35000 }
      ]
    }
  },

];

/* --- js/data/weapons/Medium/aks-74u.js --- */
window.WEAPON_AKS_74U = [

  {
    name: "AKS-74U",
    category: "Medium",
    description: "Good for beginers",
    reBuyPrice: 750,
    sellPrice: 225,
    contractPrice: 15000,
    requirement: "Military LVL 10",
    stats: {
      ammo: "30/240",
      ammoPrice: "$150 for 30",
      damage: "Head-8/Torso-6/Limbs-6",
      firerate: 800,
      reload: 3,
      accuracy: "±1.70m @ 50m"
    },
    attachments: {
      Optics: [
        { name: "Holographic Sight", price: 12500 },
        { name: "Reflex Sight", price: 20000 },
        { name: "AGOC", price: 250000 },
      ],
      Muzzle: [
        { name: "Mono Suppressor", price: 32000 }
      ],
      Underbarrel: [
        { name: "Horizontal Foregrip", price: 5000 },
        { name: "Vertical Foregrip", price: 7500 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ]
    }
  },

];

/* --- js/data/weapons/Medium/arx-160.js --- */
window.WEAPON_ARX_160 = [

  {
    name: "ARX-160",
    category: "Medium",
    description: "A very fast rifle",
    reBuyPrice: 7000,
    sellPrice: 2100,
    contractPrice: 2500000,
    stats: {
      ammo: "30/300",
      ammoPrice: "$450 for 30",
      damage: "Head-9/Torso-8/Limbs-7",
      firerate: 1200,
      reload: 3,
      accuracy: "±1.10m @ 50m"
    },
    attachments: {
      Optics: [
        { name: "Holographic Sight", price: 12500 },
        { name: "Reflex Sight", price: 20000 }
      ],
      Muzzle: [
        { name: "Mono Suppressor", price: 32000 }
      ],
      Underbarrel: [
        { name: "Horizontal Foregrip", price: 5000 },
        { name: "Vertical Foregrip", price: 7500 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ]
    }
  },

];

/* --- js/data/weapons/Medium/benelli-m1014.js --- */
window.WEAPON_BENELLI_M1014 = [

  {
    name: "Benelli M1014",
    category: "Medium",
    description: "Too beginner friendly, too annoying",
    reBuyPrice: 1000,
    sellPrice: 300,
    contractPrice: 45000,
    stats: {
      ammo: "30/270",
      ammoPrice: "$120 for 6",
      damage: "Head-5/Torso-4/Limbs-3",
      pellets: 8,
      firerate: 230,
      reload: 0.8,
      accuracy: "±3.50m @ 25m"
    },
    attachments: {
      Optics: [
        { name: "Holographic Sight", price: 12500 },
        { name: "Reflex Sight", price: 20000 },
        { name: "ACOG", price: 250000 }
      ],
      Muzzle: [
        { name: "Mono Suppressor", price: 32000 }
      ],
      Underbarrel: [
        { name: "Horizontal Foregrip", price: 5000 },
        { name: "Vertical Foregrip", price: 7500 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ],
      Ammunition: [
        { name: "12 Gauge Slugs", price: 35000 }
      ]
    }
  },

];

/* --- js/data/weapons/Medium/kriss-vector.js --- */
window.WEAPON_KRISS_VECTOR = [

  {
    name: "Kriss Vector",
    category: "Medium",
    description: "Very fast firing SMG with good damage",
    reBuyPrice: 8000,
    sellPrice: 2400,
    contractPrice: 3600000,
    stats: {
      ammo: "30/330",
      ammoPrice: "$450 for 30",
      damage: "Head-8/Torso-6/Limbs-5",
      firerate: 1200,
      reload: 2,
      accuracy: "±1.30m @ 50m"
    },
    attachments: {
      Optics: [
        { name: "Holographic Sight", price: 12500 },
        { name: "Reflex Sight", price: 20000 },
        { name: "ACOG", price: 250000 }
      ],
      Muzzle: [
        { name: "Mono Suppressor", price: 32000 }
      ],
      Underbarrel: [
        { name: "Horizontal Foregrip", price: 5000 },
        { name: "Vertical Foregrip", price: 7500 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ]
    }
  },

];

/* --- js/data/weapons/Medium/model-870.js --- */
window.WEAPON_MODEL_870 = [

  {
    name: "Model 870",
    category: "Medium",
    description: "It is a shotgun, but a very bad and boring gun.",
    reBuyPrice: 500,
    sellPrice: 150,
    contractPrice: 5000,
    stats: {
      ammo: "4/80",
      ammoPrice: "$60 for 4",
      damage: "Head-7/Torso-6/Limbs-4",
      pellets: 7,
      firerate: 66,
      reload: 0.8,
      accuracy: "±3.50m @ 25m"
    },
    attachments: {
      Optics: [
        { name: "Holographic Sight", price: 12500 },
        { name: "Reflex Sight", price: 20000 },
        { name: "ACOG", price: 250000 }
      ],
      Muzzle: [
        { name: "Mono Suppressor", price: 32000 }
      ],
      Underbarrel: [
        { name: "Horizontal Foregrip", price: 5000 },
        { name: "Vertical Foregrip", price: 7500 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ],
      Ammunition: [
        { name: "Rubber Slugs", price: 25000 },
        { name: "12 Gauge Slugs", price: 35000 },
        { name: "Super Magnum", price: 750000 }
      ]
    }
  },

];

/* --- js/data/weapons/Medium/mp5k.js --- */
window.WEAPON_MP5K = [

  {
    name: "MP5K",
    category: "Medium",
    description: "A very fast SMG with good damage",
    obtaining: "Daily Rewards Day 4",
    reBuyPrice: 750,
    sellPrice: 200,
    contractPrice: "Un-Buyable",
    stats: {
      ammo: "30/240",
      ammoPrice: "$150 for 30",
      damage: "Head-7/Torso-6/Limbs-5",
      firerate: 967,
      reload: 2,
      accuracy: "±1.50m @ 50m"
    },
    attachments: {
      Optics: [
        { name: "Holographic Sight", price: 12500 },
        { name: "Reflex Sight", price: 20000 },
        { name: "ACOG", price: 250000 }
      ],
      Muzzle: [
        { name: "Mono Suppressor", price: 32000 }
      ],
      Underbarrel: [
        { name: "Horizontal Foregrip", price: 5000 },
        { name: "Vertical Foregrip", price: 7500 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ]
    }
  },

];

/* --- js/data/weapons/Medium/p90.js --- */
window.WEAPON_P90 = [

  {
    name: "P90",
    category: "Medium",
    description: "The P90 is a fan favorite SMG known for its iconic bullpup design and massive 50-round magazine, allowing for sustained fire and quick reloads.",
    obtaining: "Police Level 3",
    reBuyPrice: 5000,
    sellPrice: 1500,
    contractPrice: 250000,
    requirement: "Police LVL 20",
    stats: {
      ammo: "50/700",
      ammoPrice: "$500 for 50",
      damage: "Head-9/Torso-7/Limbs-7",
      firerate: 909,
      reload: 3.8,
      accuracy: "±0.70m @ 50m"
    },
    attachments: {
      Optics: [
        { name: "Holographic Sight", price: 12500 },
        { name: "Reflex Sight", price: 20000 },
        { name: "ACOG", price: 250000 }
      ],
      Muzzle: [
        { name: "Mono Suppressor", price: 32000 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ]
    }
  },

];

/* --- js/data/weapons/Medium/spas-12.js --- */
window.WEAPON_SPAS_12 = [

  {
    name: "SPAS-12",
    category: "Medium",
    description: "It is somehow more expensive than the Benelli and weaker than the Benelli.",
    reBuyPrice: 6000,
    sellPrice: 1800,
    contractPrice: 2000000,
    stats: {
      ammo: "6/90",
      ammoPrice: "$360 for 6",
      damage: "Head-7/Torso-5/Limbs-4",
      pellets: 8,
      firerate: 200,
      reload: 0.8,
      accuracy: "±3.50m @ 25m"
    },
    attachments: {
      Optics: [
        { name: "Holographic Sight", price: 12500 },
        { name: "Reflex Sight", price: 20000 },
        { name: "ACOG", price: 250000 }
      ],
      Muzzle: [
        { name: "Mono Suppressor", price: 32000 }
      ],
      Underbarrel: [
        { name: "Horizontal Foregrip", price: 5000 },
        { name: "Vertical Foregrip", price: 7500 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ],
      Ammunition: [
        { name: "Rubber Slugs", price: 25000 },
        { name: "12 Gauge Slugs", price: 35000 },
        { name: "Dragon's Breath", price: 2500000 }
      ]
    }
  },

];

/* --- js/data/weapons/Medium/ump-45.js --- */
window.WEAPON_UMP_45 = [

  {
    name: "UMP 45",
    category: "Medium",
    description: "A police SMG; it is okay, I guess.",
    reBuyPrice: 500,
    sellPrice: 150,
    contractPrice: 9000,
    stats: {
      ammo: "30/240",
      ammoPrice: "$300 for 30",
      damage: "Head-9/Torso-7/Limbs-6",
      firerate: 750,
      reload: 2,
      accuracy: "±1.70m @ 50m"
    },
    attachments: {
      Optics: [
        { name: "Holographic Sight", price: 12500 },
        { name: "Reflex Sight", price: 20000 },
        { name: "ACOG", price: 250000 }
      ],
      Muzzle: [
        { name: "Mono Suppressor", price: 32000 }
      ],
      Underbarrel: [
        { name: "Horizontal Foregrip", price: 5000 },
        { name: "Vertical Foregrip", price: 7500 }
      ],
      Tactical: [
        { name: "Flashlight", price: 5000 },
        { name: "Tactical Laser", price: 50000 }
      ]
    }
  },

];

/* --- js/data/youtubers/creator-1.js --- */
window.YOUTUBER_CREATOR_1 = {
  name: "Borgaboo",
  avatar: "https://yt3.googleusercontent.com/adKTSc9DL4b5Wv78tcpJ1L_4HqfX4T-tJ9qCQxYaOvtKXQPvctmKECx5j0l1dOtp4y9Jgdqndg=s160-c-k-c0x00ffffff-no-rj",
  channelUrl: "https://www.youtube.com/@Borgaboo"
};

/* --- js/data/youtubers/creator-2.js --- */
window.YOUTUBER_CREATOR_2 = {
  name: "CeeJay",
  avatar: "https://yt3.googleusercontent.com/h96rFd8Wmn8XvX1PkMMn9xHtEJbU5eZtxFC5Hj2V95BzFfc59Qpxf0RGOUMhyNbPyKIFIIxXC4U=s160-c-k-c0x00ffffff-no-rj",
  channelUrl: "https://www.youtube.com/@CeeJay_"
};

/* --- js/data/youtubers/creator-3.js --- */
window.YOUTUBER_CREATOR_3 = {
  name: "ZDMD",
  avatar: "https://yt3.googleusercontent.com/jHDVD4hC7ZVbXe-zxCJc8OD4-ixUaTfTnB4bEvd-P-xfAvowPRzKwDISfNX5EpoNy-Q15dc4zQ=s160-c-k-c0x00ffffff-no-rj",
  channelUrl: "https://www.youtube.com/@ZDMD"
};

/* --- js/data/youtubers/creator-4.js --- */
window.YOUTUBER_CREATOR_4 = {
  name: "Revndetta",
  avatar: "https://yt3.googleusercontent.com/td4Gr6LV7HcKbLGydnFCGhVe2xiiGbtU-r-QVDwfsxCA9D7Y_770B2EfNSGLAsWLcNdX_ADUxQ=s120-c-k-c0x00ffffff-no-rj",
  channelUrl: "https://www.youtube.com/@Revndetta"
};


/* Sentinel: data bundle fully loaded */
window.__WANTED_DATA_BUNDLED = true;

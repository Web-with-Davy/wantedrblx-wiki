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
  { name: "Void ATM", rarity: "LEGENDARY", rarityPercent: "0.0004%", price: 1000000 }
];

/* --- js/data/atms/vaults.js --- */
window.VAULTS_DATA = [
  { name: "Regular Vault", rarity: "COMMON", rarityPercent: "53.54%", priceMin: 7500, priceMax: 9000 },
  { name: "Silver Vault", rarity: "COMMON", rarityPercent: "26.34%", priceMin: 9500, priceMax: 11000 },
  { name: "Gold Vault", rarity: "UNCOMMON", rarityPercent: "16.96%", priceMin: 12500, priceMax: 20000 },
  { name: "Sapphire Vault", rarity: "EPIC", rarityPercent: "2.19%", priceMin: 30000, priceMax: 50000 },
  { name: "Ruby Vault", rarity: "MYTHIC", rarityPercent: "0.61%", priceMin: 60000, priceMax: 75000 },
  { name: "Emerald Vault", rarity: "LEGENDARY", rarityPercent: "0.28%", priceMin: 100000, priceMax: 150000 },
  { name: "Amethyst Vault", rarity: "LEGENDARY", rarityPercent: "0.09%", priceMin: 250000, priceMax: 275000 },
  { name: "Diamond Vault", rarity: "UNOBTAINABLE", rarityPercent: "Admin Abuse Only", priceMin: 300000, priceMax: 325000 }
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
        title: 'Which gun crates save the most cash',
        paragraphs: [
          'Some gun crates are only worth a quick stop early on, while others save far more than their listed weapon price. Based on the wiki records, the ARX-160 is listed at $2,500,000 and its crate sits behind the Bayview Laundromat next to Ofy\'s Value Pawn on a 2-hour cooldown. The AWM ($2,500,000) is on top of the construction crane near Oasis Bank on a 5-day cooldown, the M4A1 ($750,000) is in Harris Airport\'s baggage area on a 5-day cooldown, and the RPG-7 ($725,000) is inside Fort Emberreach\'s tower on a 5-day cooldown.',
          'By comparison, the Uzi ($6,500), UMP 45 ($9,000), and Model 870 ($5,000) crates are cheap enough to buy outright once you have finished a couple of missions. Use the gun crates page to check current cooldowns and exact spawn notes before making a trip.'
        ]
      },
      {
        title: 'Car upgrade prices depend on class',
        paragraphs: [
          'Upgrading a starter car and upgrading a Sport car are very different costs. For a Muscle car, the Race engine is listed at $80,000 (+3.9% top speed, +0.9% acceleration), Race transmission at $100,000 (+2.5% acceleration), and Heavy armor at $40,000. On a Sport car, the Race engine jumps to $400,000 (+10.6% top speed, +2.2% acceleration), Race transmission to $500,000 (+5.8% acceleration), and Heavy armor to $200,000.',
          'Check the upgrade price before buying parts for a mid-tier car—on some classes, saving for a faster stock vehicle makes more sense than maxing out an older one.'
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
  { name: "Doggy", contributions: "Warden Stats" }
];

/* --- js/data/contributors/managers.js --- */
window.CONTRIBUTORS_MANAGERS = [
  { name: "Davy", title: "Wiki Manager" }
];

/* --- js/data/contributors/staff.js --- */
window.CONTRIBUTORS_STAFF = [
  { name: "MeepMeep", title: "Wiki Staff" },
  { name: "Professor Proish", title: "Wiki Staff" },
  { name: "Hyper", title: "Wiki Staff" }
];

/* --- js/data/events/christmas-2025.js --- */
window.EVENT_CHRISTMAS_2025 = [
  {
    title: "Christmas 2025 (Past Event)",
    id: "christmas-2025",
    description: "The first annual Christmas event in Wanted! Santa crashed his sleigh and needed help recovering presents and ornaments scattered across the map.",
    date: "December 2025",
    dateColor: "#ffffffff",
    dateOutline: "#59ff00ff",
    features: ["New NPC: Santa (located in the Park)", "Limited Time Christmas Missions", "Event Items: Ornaments & Presents", "Exclusive Rewards: Cash, Christmas 2025 Plate, LED Reindeer, Snowflake Rims, Nutcracker Furniture"],
    image: "christmas-2025"
  }
];

/* --- js/data/events/easter-2026.js --- */
window.EVENT_EASTER_2026 = [
  {
    title: "Easter 2026 (Past Event)",
    id: "easter-2026",
    description: "The first annual Easter event in Wanted! The Easter Bunny has dropped eggs all across the map, and it's up to you to collect them!",
    date: "April 2026",
    dateColor: "#ffffffff",
    dateOutline: "#ff70faff",
    features: ["New NPC: Easter Bunny (located in the Park)", "Limited Time Easter Eggs", "Event Items: Eggs", "Exclusive Rewards: Cash, Easter 2026 Car Bunny Ears, Easter 2026 License Plate, 2026 Egg Hunt Trophy"],
    image: "easter-2026"
  }
];

/* --- js/data/events/halloween-2026.js --- */
window.EVENT_HALLOWEEN_2026 = [
  {
    title: "Halloween 2026 (Past Event)",
    id: "halloween-2026",
    description: "The first annual Halloween event in Wanted! Mutants have taken over the map and need to be defeated.",
    date: "October 2026",
    dateColor: "rgb(255, 255, 255)",
    dateOutline: "rgb(255, 183, 0)",
    features: ["New NPC: Boorgaboo (located at Bayview and Syndicate Base)", "Limited Time Halloween Missions", "Event Items: Mutant Parts, new vehicles and weapons", "Exclusive Rewards: Vehicles, Weapons, Halloween 2026 Plate, Halloween Furniture, Vehicle Decorations"],
    image: "halloween-2026"
  }
];

/* --- js/data/events/july-4th-2026.js --- */
window.EVENT_JULY_4TH_2026 = [
  {
    title: "4th of July 2026 (Past Event)",
    id: "july-4th-2026",
    description: "The first annual 4th of July event in Wanted!",
    date: "July 2026",
    dateColor: "#ffffffff",
    dateOutline: "#ff0000ff",
    features: ["Limited Time Firework Show at Boardwalk", "Event Items: Firework, Sparkler, USA Flag and New Limited Furniture", "Exclusive Rewards: 2026 Firework Wrap"],
    image: "july-4th-2026"
  }
];

/* --- js/data/gun-crates/ak-47-crate.js --- */
window.GUN_CRATE_AK_47 = [
  { name: "AK-47 Crate", id: "ak-47-crate", description: "One of the most common crates in the game. It gives you a free AK-47 with a Mono Suppressor and Horizontal Foregrip pre-attached.", gun: "AK-47", cooldown: "4 Days", location: "Syndicate Headquarters - Next to Erik's Armory" }
];

/* --- js/data/gun-crates/arx-160-crate.js --- */
window.GUN_CRATE_ARX_160 = [
  { name: "ARX-160 Crate", id: "arx-160-crate", gun: "ARX-160", cooldown: "2 Hours", location: "Bayview - Back of the Laundromat next to Ofy's Value Pawn" }
];

/* --- js/data/gun-crates/aug-a1-crate.js --- */
window.GUN_CRATE_AUG_A1 = [
  { name: "AUG A1 Crate", id: "aug-a1-crate", description: "One of the most common crates in the game. It is a crate that gives you a free AUG A1", gun: "AUG A1", cooldown: "3 Days", location: "Crystal Club & Resort - Balcony of the Crystal Club" }
];

/* --- js/data/gun-crates/awm-crate.js --- */
window.GUN_CRATE_AWM = [
  { name: "AWM Crate", id: "awm-crate", description: "It is a crate that gives you a free AWM, useful for missions that require a sniper rifle.", gun: "AWM", cooldown: "5 Days", location: "On top of the construction crane near the Oasis Bank" }
];

/* --- js/data/gun-crates/benelli-m1014-crate.js --- */
window.GUN_CRATE_BENELLI_M1014 = [
  { name: "Benelli M1014 Crate", id: "benelli-m1014-crate", description: "It is a crate that gives you a free Benelli M1014 with a Tactical Laser and Vertical Foregrip pre-attached", gun: "Benelli M1014", cooldown: "1 Day", location: "Inside the Lighthouse in Suncrest Hills" }
];

/* --- js/data/gun-crates/glock-18c-crate.js --- */
window.GUN_CRATE_GLOCK_18C = [
  { name: "Glock 18c Crate", id: "glock-18c-crate", description: "It is a crate that gives you a free Glock 18C with a Reflex Sight, Pistol Suppressor, and Pistol Stock pre-attached.", gun: "Glock 18c", cooldown: "2 Days", location: "Inside one of the warehouses in the Port" }
];

/* --- js/data/gun-crates/light-carbine-crate.js --- */
window.GUN_CRATE_LIGHT_CARBINE = [
  { name: "Light Carbine Crate", id: "light-carbine-crate", gun: "Light Carbine", cooldown: null, location: "Oasis City - Middle of the Oasis Bank laser obstacle course" }
];

/* --- js/data/gun-crates/m4a1-crate.js --- */
window.GUN_CRATE_M4A1 = [
  { name: "M4A1 Crate", id: "m4a1-crate", description: "It is a crate that gives you a free M4A1 with an ACOG Sight, Horizontal Foregrip, and Tactical Laser pre-attached.", showMoreButton: false, gun: "M4A1", cooldown: "5 Days", location: "Harris Airport's baggage area, next to where the planes dock" }
];

/* --- js/data/gun-crates/model-870-crate.js --- */
window.GUN_CRATE_MODEL_870 = [
  { name: "Model 870 Crate", id: "model-870-crate", gun: "Model 870", cooldown: null, location: "Bayview Sewers" }
];

/* --- js/data/gun-crates/rpg-7-crate.js --- */
window.GUN_CRATE_RPG_7 = [
  { name: "RPG-7 Crate", id: "rpg-7-crate", description: "It is a crate that gives you a free RPG-7", showMoreButton: false, gun: "RPG-7", cooldown: "5 Days", location: "Inside Fort Emberreach's tower" }
];

/* --- js/data/gun-crates/sawn-off-crate.js --- */
window.GUN_CRATE_SAWN_OFF = [
  { name: "Sawn-Off Crate", id: "sawn-off-crate", gun: "Sawn-Off", cooldown: null, location: "Bayview - Inside Ofy's Value Pawn" }
];

/* --- js/data/gun-crates/skorpion-crate.js --- */
window.GUN_CRATE_SKORPION = [
  { name: "Skorpion Crate", id: "skorpion-crate", gun: "Skorpion", cooldown: "1 Hour", location: "Bayview - Behind Ofy's Value Pawn, inside the middle storage room" }
];

/* --- js/data/gun-crates/ump-45-crate.js --- */
window.GUN_CRATE_UMP_45 = [
  { name: "UMP 45 Crate", id: "ump-45-crate", description: "It is a crate that gives you a free UMP 45 with a Holographic Sight and Tactical Laser pre-attached", gun: "UMP 45", cooldown: "1 Day", location: "Inside the Oasis City Police Station next to Justin's Armory" }
];

/* --- js/data/gun-crates/uzi-crate.js --- */
window.GUN_CRATE_UZI = [
  { name: "Uzi Crate", id: "uzi-crate", description: "It is a crate that gives you a free Uzi with an Uzi Stock pre-attached.", gun: "Uzi", cooldown: "1 Day", location: "Outside Fort Emberreach - Desert Area in an RV" }
];

/* --- js/data/items/dropables/mystery-gift.js --- */
window.ITEM_DROPABLES_MYSTERY_GIFT = [
  {
    name: "Mystery Gift",
    description: "A mysterious gift with very good content",
    location: "Daily login reward",
    possibleDrops: ["Golden Deagle", "Golden AK-47", "Barrett M82", "Golden Barrett M82", "50k Cash", "100k Cash", "1mil Cash", "GoldBook", "Pearl Necklace", "GPU", "Amethyst Ring", "Diamond Ring", "Rollie", "Sapphire", "Ruby", "Emerald", "Amethyst", "Diamond", "Airdrop Marker", "Airstrike Marker", "Money Printer"]
  }
];

/* --- js/data/items/dropables/printer.js --- */
window.ITEM_DROPABLES_PRINTER = [
  {
    name: "Money Printer",
    description: "The Money Printer produces a cash payout every 30 seconds. Each print amount and the number of prints before it breaks follow the listed odds, which determine its expected lifetime yield.",
    location: "Robux store, daily login reward, or the wheel at crystal club & resort",
    printerStats: { intervalSeconds: 30, cashOutcomes: [{ amount: 2000, chance: 41 }, { amount: 2250, chance: 28.7 }, { amount: 2500, chance: 12.3 }, { amount: 2750, chance: 6.2 }, { amount: 3000, chance: 4.1 }, { amount: 3500, chance: 2.5 }, { amount: 4000, chance: 1.6 }, { amount: 5000, chance: 0.8 }, { amount: 7500, chance: 0.4 }, { amount: 10000, chance: 0.2 }, { amount: 12500, chance: 0.1 }, { amount: 15000, chance: 0.04 }], printOutcomes: [{ count: 20, chance: 58 }, { count: 30, chance: 23.2 }, { count: 40, chance: 8.7 }, { count: 50, chance: 4.6 }, { count: 60, chance: 3.5 }, { count: 100, chance: 1.2 }, { count: 150, chance: 0.6 }, { count: 200, chance: 0.3 }] }
  }
];

/* --- js/data/items/tools/buzzsaw.js --- */
window.ITEM_TOOLS_BUZZSAW = [
  {
    name: "Buzzsaw",
    description: "Used to break the reinforced glass, decent melee weapon",
    location: "Ofy's Value Pawn",
    contractPrice: 2000,
    stats: { ammo: "1/8", ammoPrice: "$250 for 1", damage: "10 per 0.2s" }
  }
];

/* --- js/data/items/tools/skeleton-key.js --- */
window.ITEM_TOOLS_SKELETON_KEY = [
  {
    name: "Skeleton Key",
    description: "Used to open the door to fight the Crypt Keeper during the Halloween event.",
    possibleDrops: ["Special Mutants"]
  }
];

/* --- js/data/items/tools/speakers-amulet.js --- */
window.ITEM_TOOLS_SPEAKERS_AMULET = [
  { name: "Speakers Amulet", description: "Used to speak to ghosts during the Halloween event.", location: "Badlands Church" }
];

/* --- js/data/items/tools/vault-cracker.js --- */
window.ITEM_TOOLS_VAULT_CRACKER = [
  {
    name: "Vault Cracker",
    description: "Used to open the Jewelry Store vaults, very useful",
    location: "Oasis City Port",
    contractPrice: 5000,
    stats: { ammo: "1/2", ammoPrice: "$5000 for 1" }
  }
];

/* --- js/data/missions/bert/air-support.js --- */
window.MISSIONS_BERT_AIR_SUPPORT = [
  {
    title: "Air Support",
    missionType: "Bert",
    difficulty: "EASY",
    location: "Police Station – Talk to Bert",
    description: "There's a lot of reasons to have a bird in the air. From rapid response to search and rescue and everything in between, a helicopter just makes everything easier.",
    howToComplete: "Provide air support for 20 minutes in a helicopter",
    rewards: ["800 Police XP", "$30,000"],
    tipsAndInfo: [],
    id: "air-support",
    image: "air-support"
  }
];

/* --- js/data/missions/bert/all-points-bulletin.js --- */
window.MISSIONS_BERT_ALL_POINTS_BULLETIN = [
  {
    title: "All Points Bulletin - Part 1",
    missionType: "Bert",
    difficulty: "EASY",
    location: "Police Station – Talk to Bert",
    description: "These are the criminals on the Most Wanted list: they're the most dangerous of the bunch.\n\nIf you can manage to take them down, the reward is massive. Be careful though.",
    howToComplete: "Arrest 1 criminal with 5 stars and collect 10,000 of police bounty cash",
    rewards: ["900 Police XP", "$30,000"],
    tipsAndInfo: [],
    id: "all-points-bulletin",
    image: "all-points-bulletin"
  }
];

/* --- js/data/missions/bert/bang-and-clear.js --- */
window.MISSIONS_BERT_BANG_AND_CLEAR = [
  {
    title: "Bang & Clear - Part 1",
    missionType: "Bert",
    difficulty: "EASY",
    location: "Police Station – Talk to Bert",
    description: "Every raid is a risk: that's why we have to use every tool at our disposal. We use these non-lethal munitions to keep ourselves safe. Every once in a while a stun grenade ends up in a crib and people complain. That's life though. The baby probably had it coming to them.",
    howToComplete: "Arrest 5 criminals disoriented by flashbangs",
    rewards: ["600 Police XP", "$20,000"],
    tipsAndInfo: [],
    id: "bang-and-clear",
    image: "bang-and-clear"
  },
  {
    title: "Bang & Clear - Part 2",
    missionType: "Bert",
    difficulty: "EASY",
    location: "Police Station – Talk to Bert",
    description: "Every raid is a risk: that's why we have to use every tool at our disposal. We use these non-lethal munitions to keep ourselves safe. Every once in a while a stun grenade ends up in a crib and people complain. That's life though. The baby probably had it coming to them.",
    howToComplete: "Arrest 15 criminals disoriented by flashbangs",
    rewards: ["1,000 Police XP", "$60,000"],
    tipsAndInfo: [],
    id: "bang-and-clear-2",
    image: "bang-and-clear"
  }
];

/* --- js/data/missions/bert/bulletproof.js --- */
window.MISSIONS_BERT_BULLETPROOF = [
  {
    title: "Bulletproof",
    missionType: "Bert",
    difficulty: "EASY",
    location: "Police Station – Talk to Bert",
    description: "The real weight of your armor doesn't come from the gear and ceramic plates, it's about what it does to your mind. It's a constant, physical reminder that you might be killed today. It warps your reality - and, pretty soon, everyone looks like an enemy, like a target. And that's how you look like to everyone else.",
    howToComplete: "Block 1000 bullets using shield",
    rewards: ["400 Police XP", "$7,500"],
    tipsAndInfo: [],
    id: "bulletproof",
    image: "bulletproof"
  }
];

/* --- js/data/missions/bert/calling-all-units.js --- */
window.MISSIONS_BERT_CALLING_ALL_UNITS = [
  {
    title: "Calling All Units",
    missionType: "Bert",
    difficulty: "HARD",
    location: "Police Station – Talk to Bert",
    description: "We're seeing new reports of increased Syndicate activity. They're running together in bigger numbers now. You're going to need a big squad in order to deal with them safely.",
    howToComplete: "Make a police crew with 5 Roblox friends and arrest 20 syndicates",
    rewards: ["1,000 Police XP", "$50,000"],
    tipsAndInfo: [],
    id: "calling-all-units",
    image: "calling-all-units"
  }
];

/* --- js/data/missions/bert/community-outreach.js --- */
window.MISSIONS_BERT_COMMUNITY_OUTREACH = [
  {
    title: "Community Outreach",
    missionType: "Bert",
    difficulty: "EASY",
    location: "Police Station – Talk to Bert",
    description: "A big part of the job is putting on a friendly face for the community. Being there for your neighbors. Go out there, knock on some doors, and shake some hands. Get to know the people you're fighting for.",
    howToComplete: "Patrol Suncrest Hills and Oakwood Estate for 5 minutes",
    rewards: ["150 Police XP", "$3,000"],
    tipsAndInfo: [],
    id: "community-outreach",
    image: "community-outreach"
  }
];

/* --- js/data/missions/bert/con-air.js --- */
window.MISSIONS_BERT_CON_AIR = [
  {
    title: "Con Air",
    missionType: "Bert",
    difficulty: "HARD",
    location: "Police Station – Talk to Bert",
    description: "We need you down at the airport ASAP: there's been a hijacking. A crew snuck into the cargo plane as it was refueling and took the controls.\n\nMake your way on before takeoff and thwart the robbery before they get away with the plane and everything in it.",
    howToComplete: "Patrol Cargo Plane for 30 minutes, arrest 10 criminals at Cargo Plane and collect 30,000 of police bounty cash",
    rewards: ["1,100 Police XP", "$60,000"],
    tipsAndInfo: [],
    id: "con-air",
    image: "con-air"
  }
];

/* --- js/data/missions/bert/cop-killer.js --- */
window.MISSIONS_BERT_COP_KILLER = [
  {
    title: "Cop Killer",
    missionType: "Bert",
    difficulty: "EASY",
    location: "Police Station – Talk to Bert",
    description: "Cops aren't exactly popular. You never know who has it out for you. If you're not looking over your shoulder, one day someone will walk right up and shoot you in the back.",
    howToComplete: "Arrest 5 criminals for assaulting an officer",
    rewards: ["400 Police XP", "$7,500"],
    tipsAndInfo: [],
    id: "cop-killer",
    image: "cop-killer"
  }
];

/* --- js/data/missions/bert/counter-intel.js --- */
window.MISSIONS_BERT_COUNTER_INTEL = [
  {
    title: "Counter-Intel",
    missionType: "Bert",
    difficulty: "EASY",
    location: "Police Station – Talk to Bert",
    description: "Ofy is an agent of a much larger criminal organization known as the Syndicate. We need to learn more, so it is time for you to go undercover. Infiltrate the Syndicate hideout and make a copy of any useful information you find.",
    howToComplete: "Locate the Criminal Hideout at the Badlands and seize the Syndicate Intel.",
    rewards: ["150 Police XP", "$3,000"],
    tipsAndInfo: [],
    id: "counter-intel",
    image: "counter-intel"
  }
];

/* --- js/data/missions/bert/dirty-money.js --- */
window.MISSIONS_BERT_DIRTY_MONEY = [
  {
    title: "Dirty Money - Part 1",
    missionType: "Bert",
    difficulty: "EASY",
    location: "Police Station – Talk to Bert",
    description: "The intel you gathered suggests that Buck Moneymaker has ties to the Syndicate. He owns two banks: one downtown and one smaller bank in the Badlands. Raid them both.",
    howToComplete: "Raid both Downtown Bank and Badlands Bank for their files",
    rewards: ["500 Police XP", "$5,000"],
    tipsAndInfo: [],
    id: "dirty-money-1",
    image: "dirty-money-1"
  },
  {
    title: "Dirty Money - Part 2",
    missionType: "Bert",
    difficulty: "EASY",
    location: "Police Station – Talk to Bert",
    description: "A lot of money moves through this city - and not all of it is legitimate. Seize the inventory manifests for the Jewelry Store and the City Port. Let's see what they're hiding.",
    howToComplete: "Seize the inventory manifests for the Jewelry Store and the City Port",
    rewards: ["750 Police XP", "$10,500"],
    tipsAndInfo: [],
    id: "dirty-money-2",
    image: "dirty-money-2"
  },
  {
    title: "Dirty Money - Part 3",
    missionType: "Bert",
    difficulty: "EASY",
    location: "Police Station – Talk to Bert",
    description: "Buck is using the bank to launder his dirty money. Every so often he gets a big shipment of rare jewels and stores them in the main vault downtown. Raid the vault and bring back any evidence you find.",
    howToComplete: "Seize the inventory Sapphire Files and Ruby Files",
    rewards: ["1,500 Police XP", "$50,500"],
    tipsAndInfo: [],
    id: "dirty-money-3",
    image: "dirty-money-3"
  }
];

/* --- js/data/missions/bert/first-responder.js --- */
window.MISSIONS_BERT_FIRST_RESPONDER = [
  {
    title: "First Responder - Part 1",
    missionType: "Bert",
    difficulty: "EASY",
    location: "Police Station – Talk to Bert",
    description: "Sometimes you're gonna be first on the scene. You won't have time to wait - you'll just have to act. People will need you to step up. Their lives will be in your hands.",
    howToComplete: "Revive 3 people",
    rewards: ["150 Police XP", "$3,000"],
    tipsAndInfo: [],
    id: "first-responder",
    image: "first-responder"
  },
  {
    title: "First Responder - Part 2",
    missionType: "Bert",
    difficulty: "EASY",
    location: "Police Station – Talk to Bert",
    description: "Sometimes you're gonna be first on the scene. You won't have time to wait - you'll just have to act. People will need you to step up. Their lives will be in your hands.",
    howToComplete: "Revive 10 people",
    rewards: ["500 Police XP", "$5,000"],
    tipsAndInfo: [],
    id: "first-responder-2",
    image: "first-responder"
  },
  {
    title: "First Responder - Part 3",
    missionType: "Bert",
    difficulty: "EASY",
    location: "Police Station – Talk to Bert",
    description: "Sometimes you're gonna be first on the scene. You won't have time to wait - you'll just have to act. People will need you to step up. Their lives will be in your hands.",
    howToComplete: "Revive 15 people",
    rewards: ["800 Police XP", "$10,000"],
    tipsAndInfo: [],
    id: "first-responder-3",
    image: "first-responder"
  }
];

/* --- js/data/missions/bert/hot-pursuit.js --- */
window.MISSIONS_BERT_HOT_PURSUIT = [
  {
    title: "Hot Pursuit",
    missionType: "Bert",
    difficulty: "EASY",
    location: "Police Station – Talk to Bert",
    description: "If you want to be effective in a high speed chase, you're going to have to master the pit maneuver. Position yourself behind their vehicle and slam their rear: they'll go spinning.",
    howToComplete: "Perform 3 successful PIT maneuvers",
    rewards: ["150 Police XP", "$3,000"],
    tipsAndInfo: [],
    id: "hot-pursuit",
    image: "hot-pursuit"
  }
];

/* --- js/data/missions/bert/introduction.js --- */
window.MISSIONS_BERT_INTRODUCTION = [
  {
    title: "Introduction - Bert",
    missionType: "Bert",
    difficulty: "EASY",
    location: "Police Station – Talk to Bert",
    description: "Bert is the Captain of the Oasis City Police. Word is he's been looking for you specifically. Go meet him up at the Police Station and see what he wants. If it was that bad, you'd be in cuffs already.",
    howToComplete: "Go to the Police Station and talk to Bert",
    rewards: ["150 Police XP", "$10,000"],
    tipsAndInfo: [],
    id: "introduction-bert",
    image: "introduction-bert"
  }
];

/* --- js/data/missions/bert/loss-prevention.js --- */
window.MISSIONS_BERT_LOSS_PREVENTION = [
  {
    title: "Loss Prevention - Part 1",
    missionType: "Bert",
    difficulty: "EASY",
    location: "Police Station – Talk to Bert",
    description: "We got a tip that a crew is going to hit the Pear Store. Go stake it out and roll in when they least expect it.",
    howToComplete: "Arrest 5 criminals at Pear Store and confiscate 3 PearTech items",
    rewards: ["500 Police XP", "$5,000"],
    tipsAndInfo: [],
    id: "loss-prevention",
    image: "loss-prevention"
  },
  {
    title: "Loss Prevention - Part 2",
    missionType: "Bert",
    difficulty: "MEDIUM",
    location: "Police Station – Talk to Bert",
    description: "We got a tip that a crew is going to hit the Pear Store. Go stake it out and roll in when they least expect it.",
    howToComplete: "PAtrol Pear Store for 15 minutes and confiscate 10 Gold PearTech items",
    rewards: ["700 Police XP", "$10,000"],
    tipsAndInfo: [],
    id: "loss-prevention-2",
    image: "loss-prevention"
  }
];

/* --- js/data/missions/bert/night-shift.js --- */
window.MISSIONS_BERT_NIGHT_SHIFT = [
  {
    title: "Night Shift",
    missionType: "Bert",
    difficulty: "EASY",
    location: "Police Station – Talk to Bert",
    description: "Night-time is when all the real dangerous types come out. You're going to have to keep your wits about you. Go take a look around downtown at night and you'll see what I mean.",
    howToComplete: "Patrol Downtown at night for 30 minutes and arrest 10 Syndicates at night",
    rewards: ["900 Police XP", "$50,000"],
    tipsAndInfo: [],
    id: "night-shift",
    image: "night-shift"
  }
];

/* --- js/data/missions/bert/oasis-eight.js --- */
window.MISSIONS_BERT_OASIS_EIGHT = [
  {
    title: "Oasis Eight",
    missionType: "Bert",
    difficulty: "MEDIUM",
    location: "Police Station – Talk to Bert",
    description: "There's a robbery in progress at the jewelry store. Manager tells us they're after the store's most prized possession: a huge diamond. Get down there and stop them before it's too late.",
    howToComplete: "Patrol Jewelry Store for 60 minutes, dismantle 10 drills, and confiscate the Diamond.",
    rewards: ["1,400 Police XP", "$100,000"],
    tipsAndInfo: [],
    id: "oasis-eight",
    image: "oasis-eight"
  }
];

/* --- js/data/missions/bert/officer-down.js --- */
window.MISSIONS_BERT_OFFICER_DOWN = [
  {
    title: "Officer Down - Part 1",
    missionType: "Bert",
    difficulty: "MEDIUM",
    location: "Police Station – Talk to Bert",
    description: "Fight or flight. That's when your stomach overrides your brain - and forces you to act. No matter how bad it looks, no matter how afraid you get: never leave your brothers and sisters behind. That's our code.",
    howToComplete: "Revive 10 officers under fire",
    rewards: ["600 Police XP", "$15,000"],
    tipsAndInfo: [],
    id: "officer-down",
    image: "officer-down"
  }
];

/* --- js/data/missions/bert/on-patrol.js --- */
window.MISSIONS_BERT_ON_PATROL = [
  {
    title: "On Patrol - Part 1",
    missionType: "Bert",
    difficulty: "EASY",
    location: "Police Station – Talk to Bert",
    description: "You're only as effective as the man sitting next to you. Surround yourself with the best and you will become the best. Build a crew of people that have your back, soldiers you trust. Then you'll be invincible.",
    howToComplete: "Play with your crew for 20 minutes and patrol Jewelry Store for 10 minutes",
    rewards: ["600 Police XP", "$15,000"],
    tipsAndInfo: [],
    id: "on-patrol",
    image: "on-patrol"
  },
  {
    title: "On Patrol - Part 2",
    missionType: "Bert",
    difficulty: "EASY",
    location: "Police Station – Talk to Bert",
    description: "You're only as effective as the man sitting next to you. Surround yourself with the best and you will become the best. Build a crew of people that have your back, soldiers you trust. Then you'll be invincible.",
    howToComplete: "Play with your crew for 1 hour total, patrol Bank for 20 minutes total and arrest 3 criminals at Bank",
    rewards: ["900 Police XP", "$15,000"],
    tipsAndInfo: [],
    id: "on-patrol-2",
    image: "on-patrol"
  },
  {
    title: "On Patrol - Part 3",
    missionType: "Bert",
    difficulty: "EASY",
    location: "Police Station – Talk to Bert",
    description: "You're only as effective as the man sitting next to you. Surround yourself with the best and you will become the best. Build a crew of people that have your back, soldiers you trust. Then you'll be invincible.",
    howToComplete: "Play with your crew for 4 hour total, patrol Downtown for 30 minutes total and arrest 10 criminals at Downtown",
    rewards: ["1,100 Police XP", "$40,000"],
    tipsAndInfo: [],
    id: "on-patrol-3",
    image: "on-patrol"
  },
  {
    title: "On Patrol - Part 7",
    missionType: "Bert",
    difficulty: "HARD",
    location: "Police Station – Talk to Bert",
    description: "You're only as effective as the man sitting next to you. Surround yourself with the best and you will become the best. Build a crew of people that have your back, soldiers you trust. Then you'll be invincible.",
    howToComplete: "Play with your crew for 72 hours, dismantle 5 drills, and arrest 25 criminals at Jewelry Store.",
    rewards: ["3,600 Police XP", "$1,000,000"],
    tipsAndInfo: [],
    id: "on-patrol-7",
    image: "on-patrol"
  }
];

/* --- js/data/missions/bert/police-sharpshooter.js --- */
window.MISSIONS_BERT_POLICE_SHARPSHOOTER = [
  {
    title: "Police Sharpshooter - Part 1",
    missionType: "Bert",
    difficulty: "HARD",
    location: "Police Station – Talk to Bert",
    description: "It's time to prove your marksmanship. Take out targets from over 100m away using a high-powered rifle. You know what Whitman and Oswald had in common? They were both marine snipers, trained right here in the U.S. of A. With a little training, you'll be able to do the same thing.",
    howToComplete: "Take down 10 criminals from over 100m away",
    rewards: ["1,100 Police XP", "$60,000"],
    tipsAndInfo: [],
    id: "police-sharpshooter",
    image: "police-sharpshooter"
  }
];

/* --- js/data/missions/bert/public-relations.js --- */
window.MISSIONS_BERT_PUBLIC_RELATIONS = [
  {
    title: "Public Relations - Part 1",
    missionType: "Bert",
    difficulty: "EASY",
    location: "Police Station – Talk to Bert",
    description: "It's time to trade in that boring cruiser of yours for something more exciting. Our image, as a department, is important. What else are we going to do with all that tax money?",
    howToComplete: "Patrol for 30 minutes in a Contender",
    rewards: ["250 Police XP", "$5,000"],
    tipsAndInfo: [],
    id: "public-relations-1",
    image: "public-relations-1"
  },
  {
    title: "Public Relations - Part 2",
    missionType: "Bert",
    difficulty: "MEDIUM",
    location: "Police Station – Talk to Bert",
    description: "It's time to trade in that boring cruiser of yours for something more exciting. Our image, as a department, is important. What else are we going to do with all that tax money?",
    howToComplete: "Patrol for 30 minutes in a Vanguard",
    rewards: ["400 Police XP", "$7,500"],
    tipsAndInfo: [],
    id: "public-relations-2",
    image: "public-relations-2"
  },
  {
    title: "Public Relations - Part 3",
    missionType: "Bert",
    difficulty: "EASY",
    location: "Police Station – Talk to Bert",
    description: "It's time to trade in that boring cruiser of yours for something more exciting. Our image, as a department, is important. What else are we going to do with all that tax money?",
    howToComplete: "Patrol for 30 minutes in a Pulse 477",
    rewards: ["600 Police XP", "$15,000"],
    tipsAndInfo: [],
    id: "public-relations-3",
    image: "public-relations-3"
  },
  {
    title: "Public Relations - Part 4",
    missionType: "Bert",
    difficulty: "MEDIUM",
    location: "Police Station – Talk to Bert",
    description: "It's time to trade in that boring cruiser of yours for something more exciting. Our image, as a department, is important. What else are we going to do with all that tax money?",
    howToComplete: "Patrol for 30 minutes in a Zorvello",
    rewards: ["900 Police XP", "$30,000"],
    tipsAndInfo: [],
    id: "public-relations-4",
    image: "public-relations-4"
  }
];

/* --- js/data/missions/bert/rough-cargo.js --- */
window.MISSIONS_BERT_ROUGH_CARGO = [
  {
    title: "Rough Cargo",
    missionType: "Bert",
    difficulty: "EASY",
    location: "Police Station – Talk to Bert",
    description: "Word around town is the Syndicate is going after military airdrops. We can't let them get access to that kind of hardware. Go to the airport and seize the flight log so we can make it there first.",
    howToComplete: "Seize the fligh logs at the airport inside the tower and arrest 15 criminals near an airdrop",
    rewards: ["1700 Police XP", "$100,000"],
    tipsAndInfo: [],
    id: "rough-cargo",
    image: "rough-cargo"
  }
];

/* --- js/data/missions/bert/search-and-seizure.js --- */
window.MISSIONS_BERT_SEARCH_AND_SEIZURE = [
  {
    title: "Search & Seizure - Part 1",
    missionType: "Bert",
    difficulty: "EASY",
    location: "Police Station – Talk to Bert",
    description: "These scumbags are just running around with bags of stolen gear - as if we don't have eyes. Go out there and shake them down. If they ask you for a warrant, just give me a call.",
    howToComplete: "Confiscate $2,000 worth of stolen goods",
    rewards: ["800 Police XP", "$5,000"],
    tipsAndInfo: [],
    id: "search-and-seizure",
    image: "search-and-seizure"
  }
];

/* --- js/data/missions/bert/service-fee.js --- */
window.MISSIONS_BERT_SERVICE_FEE = [
  {
    title: "Service Fee",
    missionType: "Bert",
    difficulty: "EASY",
    location: "Police Station – Talk to Bert",
    description: "Gas station ATMs are a prime target for criminals. It's easy money - until you get caught. Patrol gas stations and look for any suspicious activity.",
    howToComplete: "Patrol Gas Stations for 5 minutes, arrest 1 criminal for ATM robbery.",
    rewards: ["150 Police XP", "$3,000"],
    tipsAndInfo: [],
    id: "service-fee",
    image: "service-fee"
  }
];

/* --- js/data/missions/bert/smash-and-grab.js --- */
window.MISSIONS_BERT_SMASH_AND_GRAB = [
  {
    title: "Smash & Grab - Part 1",
    missionType: "Bert",
    difficulty: "EASY",
    location: "Police Station – Talk to Bert",
    description: "Suit up: we received another call. Jewelry heist in progress. Armed suspects. Bring them back in cuffs, and don't forget the jewelry either.",
    howToComplete: "Patrol Jewelry Store for 20 minutes and confiscate 10 jewelry items",
    rewards: ["400 Police XP", "$5,000"],
    tipsAndInfo: [],
    id: "smash-and-grab",
    image: "smash-and-grab"
  }
];

/* --- js/data/missions/bert/stolen-goods.js --- */
window.MISSIONS_BERT_STOLEN_GOODS = [
  {
    title: "Stolen Goods",
    missionType: "Bert",
    difficulty: "EASY",
    location: "Police Station – Talk to Bert",
    description: "We received a tip about a shady pawn shop peddling stolen goods. I've had my eyes on this spineless crook for a while. Go down there and sweat him.",
    howToComplete: "Interrogate Ofy as Police and seize the stolen goods.",
    rewards: ["150 Police XP", "$3,000"],
    tipsAndInfo: [],
    id: "stolen-goods",
    image: "stolen-goods"
  }
];

/* --- js/data/missions/bert/tactical-unit.js --- */
window.MISSIONS_BERT_TACTICAL_UNIT = [
  {
    title: "Tactical Unit",
    missionType: "Bert",
    difficulty: "EASY",
    location: "Police Station – Talk to Bert",
    description: "It's time to familiarize yourself with special weapons and tactics, S.W.A.T.\n\nHostage rescue. High-risk warrants and standoffs. Counter-terrorism. These all require specialized tools, and a unique approach.",
    howToComplete: "Take down 10 criminals using P90",
    rewards: ["900 Police XP", "$50,000"],
    tipsAndInfo: [],
    id: "tactical-unit",
    image: "tactical-unit"
  }
];

/* --- js/data/missions/bert/the-italian-job.js --- */
window.MISSIONS_BERT_THE_ITALIAN_JOB = [
  {
    title: "The Italian Job",
    missionType: "Bert",
    difficulty: "MEDIUM",
    location: "Police Station – Talk to Bert",
    description: "We got a call of a heist happening downtown at the central bank. Gold is their target - don't let them get away.",
    howToComplete: "Patrol Bank for 30 minutes, arrest 10 criminals and confiscate 5 Gold bars",
    rewards: ["600 Police XP", "$20,000"],
    tipsAndInfo: [],
    id: "the-italian-job",
    image: "the-italian-job"
  }
];

/* --- js/data/missions/bert/when-pigs-fly.js --- */
window.MISSIONS_BERT_WHEN_PIGS_FLY = [
  {
    title: "When Pigs Fly",
    missionType: "Bert",
    difficulty: "MEDIUM",
    location: "Police Station – Talk to Bert",
    description: "Criminals freeze up when the spotlight is on them. They hear the loudspeaker and the dogs and they know their time is up. Where do you even go when we're bearing down on you from the sky like that?",
    howToComplete: "Purchase the Maverick and provide air support for 60 minutes.",
    rewards: ["1,400 Police XP", "$300,000"],
    tipsAndInfo: [],
    id: "when-pigs-fly",
    image: "when-pigs-fly"
  }
];

/* --- js/data/missions/christmas-2025/jingle-balls.js --- */
window.MISSIONS_CHRISTMAS_2025_JINGLE_BALLS = [
  {
    title: "Jingle Balls - Part 1",
    missionType: "Christmas 2025",
    difficulty: "CHRISTMAS",
    location: "Park – Talk to Santa",
    description: "Mrs. Claus doesn't think our tree is fancy enough... In the spirit of Christmas, can you find me some ornaments?",
    howToComplete: "Give Santa 5 Red Ornaments, 5 Green Ornaments, and 5 Blue Ornaments.",
    rewards: ["$40,000", "Christmas 2025 Plate"],
    tipsAndInfo: [],
    id: "jingle-balls",
    image: "jingle-balls"
  },
  {
    title: "Jingle Balls - Part 2",
    missionType: "Christmas 2025",
    difficulty: "CHRISTMAS",
    location: "Park – Talk to Santa",
    description: "Mrs. Claus doesn't think our tree is fancy enough... In the spirit of Christmas, can you find me some extra expensive ornaments?",
    howToComplete: "Give Santa 8 Gold Ornaments, 2 White Ornaments, and 1 Diamond.",
    rewards: ["$250,000", "Nutcracker Furniture"],
    tipsAndInfo: [],
    id: "jingle-balls-2",
    image: "jingle-balls"
  }
];

/* --- js/data/missions/christmas-2025/santas-helper.js --- */
window.MISSIONS_CHRISTMAS_2025_SANTAS_HELPER = [
  {
    title: "Santas Helper",
    missionType: "Christmas 2025",
    difficulty: "CHRISTMAS",
    location: "Park – Talk to Santa",
    description: "I was flying over the mountains into the city and a gust of wind knocked my sleigh and presents out of the sky! Please, help me find them! Christmas depends on it!",
    howToComplete: "Give Santa 1 Small Present, 1 Big Present, and 1 Huge Present.",
    rewards: ["$25,000"],
    tipsAndInfo: [],
    id: "santas-helper",
    image: "santas-helper"
  }
];

/* --- js/data/missions/christmas-2025/toy-drive.js --- */
window.MISSIONS_CHRISTMAS_2025_TOY_DRIVE = [
  {
    title: "Toy Drive- Part 1",
    missionType: "Christmas 2025",
    difficulty: "CHRISTMAS",
    location: "Park – Talk to Santa",
    description: "It turns out there were some priceless toys in this year's presents that I can't afford to lose. Bring them back to me and I'll make it worth your while!",
    howToComplete: "Give Santa 1 Nutcracker, 1 Candy Cane, and 1 Gold Phone.",
    rewards: ["$60,000", "LED Reindeer Furniture"],
    tipsAndInfo: [],
    id: "1-toy-drive",
    image: "1-toy-drive"
  },
  {
    title: "Toy Drive - Part 2",
    missionType: "Christmas 2025",
    difficulty: "CHRISTMAS",
    location: "Park – Talk to Santa",
    description: "Kids are getting more and more spoiled every year! These toys will be harder to find, but I'll put in a good word for you with the Easter Bunny if you succeed!",
    howToComplete: "Give Santa 1 GPU, 1 Gold Book, and 1 Snow Globe.",
    rewards: ["$100,000", "Snowflake Rims"],
    tipsAndInfo: [],
    id: "2-toy-drive",
    image: "2-toy-drive"
  }
];

/* --- js/data/missions/christmas-2026/deck-the-halls.js --- */
window.MISSIONS_CHRISTMAS_2026_DECK_THE_HALLS = [
  {
    title: "Deck The Halls",
    missionType: "Christmas 2026",
    difficulty: "CHRISTMAS",
    location: "Park – Talk to Santa",
    description: "Mrs. Claus and I need some things for our annual holiday party! Won't you please help us? We need to impress our new billionaire neighbors!",
    howToComplete: "Bring Santa 1 Wreath and 1 Fruit Cake and 1 Holiday Bell",
    rewards: ["7,500 Snowflakes"],
    tipsAndInfo: [],
    id: "deck-the-halls",
    image: "deck-the-halls"
  }
];

/* --- js/data/missions/christmas-2026/light-festival.js --- */
window.MISSIONS_CHRISTMAS_2026_LIGHT_FESTIVAL = [
  {
    title: "Light Festival",
    missionType: "Christmas 2026",
    difficulty: "CHRISTMAS",
    location: "Park – Talk to Santa",
    description: "We need some candles to make dinner fancy, could you keep an eye out for us? Maybe a nice candelabra? Something to really tie the room together!",
    howToComplete: "Sell 1 Menorah",
    rewards: ["750 Snowflakes"],
    tipsAndInfo: [],
    id: "light-festival",
    image: "light-festival"
  }
];

/* --- js/data/missions/christmas-2026/lost-elves.js --- */
window.MISSIONS_CHRISTMAS_2026_LOST_ELVES = [
  {
    title: "Lost Elves",
    missionType: "Christmas 2026",
    difficulty: "CHRISTMAS",
    location: "North Pole – Talk to Santa",
    description: "Ho ho ho, Santa's in a little bit of a pickle you see! I left the workshop unlocked last night, and all my elves escaped. If you can find them for me, I'll put you on the nice list!",
    howToComplete: "Find 16 lost elves",
    rewards: ["Christmas Bag", "1,500 Snowflakes"],
    tipsAndInfo: [],
    id: "lost-elves",
    image: "lost-elves"
  }
];

/* --- js/data/missions/christmas-2026/silent-night.js --- */
window.MISSIONS_CHRISTMAS_2026_SILENT_NIGHT = [
  {
    title: "Silent Night",
    missionType: "Christmas 2026",
    difficulty: "CHRISTMAS",
    location: "North Pole – Talk to Santa",
    description: "Ho ho ho, some dastardly criminals have been raiding us in the North Pole! I believe they're after my presents! If you could put a good scare into them, maybe they'll stay away until next year!",
    howToComplete: "Get 20 kills at night",
    rewards: ["10,000 Snowflakes"],
    tipsAndInfo: [],
    id: "silent-night",
    image: "silent-night"
  }
];

/* --- js/data/missions/christmas-2026/unwrapper.js --- */
window.MISSIONS_CHRISTMAS_2026_UNWRAPPER = [
  {
    title: "Unwrapper",
    missionType: "Christmas 2026",
    difficulty: "CHRISTMAS",
    location: "Park – Talk to Santa",
    description: "Santa doesn't wrap all these gifts just for no-one to open them! Go open 30 gifts!",
    howToComplete: "Open 30 Presents",
    rewards: ["1,500 Snowflakes"],
    tipsAndInfo: [],
    id: "unwrapper",
    image: "unwrapper"
  }
];

/* --- js/data/missions/dan/forbidden-meat.js --- */
window.MISSIONS_DAN_FORBIDDEN_MEAT = [
  {
    title: "Forbidden Meat",
    missionType: "Dan",
    difficulty: "MEDIUM",
    location: "Dans Diner – Talk to Dan",
    description: "Business has been rough lately: meat prices have skyrocketed. If you can help find an alternative supply, we'll be able to stay open. Find a good meat source, and use the grinder in the back room to see if it makes for good burger meat.",
    howToComplete: "Put a player inside the meat grinder to make them into burgers.",
    rewards: ["$20,000", "Meat Grinder Furniture"],
    tipsAndInfo: [],
    id: "forbidden-meat",
    image: "forbidden-meat"
  }
];

/* --- js/data/missions/easter/syndicegg.js --- */
window.MISSIONS_EASTER_SYNDICEGG = [
  {
    title: "Syndicegg",
    missionType: "Easter",
    difficulty: "EASTER",
    location: "Park – Talk to The Easter Bunny",
    description: "Word around town is you've been looking for eggs. I can hook you up, but you're going to need to do some stuff for me first.",
    howToComplete: "Sell $200,000 worth of loot to Sir B. Eliminate 1 Police with Golden Deagle, Rob 1 Gold Vault, Play with your crew for 24 hours.",
    rewards: [],
    tipsAndInfo: [],
    id: "syndicegg",
    image: "syndicegg"
  }
];

/* --- js/data/missions/easter/the-egg-hunt.js --- */
window.MISSIONS_EASTER_THE_EGG_HUNT = [
  {
    title: "The Egg Hunt - Part 1",
    missionType: "Easter",
    difficulty: "EASTER",
    location: "Park – Talk to The Easter Bunny",
    description: "i'm looking for my eggs, have you seen them??? i've been looking all over!! if you can find them, i have lots of cool rewards!!! :O",
    howToComplete: "Give the Easter Bunny 6 Eggs.",
    rewards: ["Easter Plate 2026", "$50,000"],
    tipsAndInfo: [],
    id: "the-egg-hunt",
    image: "the-egg-hunt"
  },
  {
    title: "The Egg Hunt - Part 2",
    missionType: "Easter",
    difficulty: "EASTER",
    location: "Park – Talk to The Easter Bunny",
    description: "i'm looking for my eggs, have you seen them??? i've been looking all over!! if you can find them, i have lots of cool rewards!!! :O",
    howToComplete: "Give the Easter Bunny 12 Eggs.",
    rewards: ["Easter Bag", "$125,000"],
    tipsAndInfo: [],
    id: "the-egg-hunt-2",
    image: "the-egg-hunt"
  },
  {
    title: "The Egg Hunt - Part 3",
    missionType: "Easter",
    difficulty: "EASTER",
    location: "Park – Talk to The Easter Bunny",
    description: "i'm looking for my eggs, have you seen them??? i've been looking all over!! if you can find them, i have lots of cool rewards!!! :O",
    howToComplete: "Give the Easter Bunny 18 Eggs.",
    rewards: ["Bunny Ears Car Mod", "2026 Egg Hunt Trophy Furniture", "$125,000"],
    tipsAndInfo: [],
    id: "the-egg-hunt-3",
    image: "the-egg-hunt"
  }
];

/* --- js/data/missions/erik/artisan.js --- */
window.MISSIONS_ERIK_ARTISAN = [
  {
    title: "Artisan - Part 1",
    missionType: "Erik",
    difficulty: "EASY",
    location: "Criminal Outpost – Talk to Erik",
    description: "I've been brainstorming some ideas for gun modifications, but I'm too busy to test them myself. I want you to follow these instructions exactly, test them out, and then get back to me: Mod UMP 45 with Holographic Sight and a Tactical Laser.",
    howToComplete: "Mod the UMP 45 with a Holographic Sight and a Tactical Laser.",
    rewards: ["$20,000"],
    tipsAndInfo: [],
    id: "artisan",
    image: "artisan"
  },
  {
    title: "Artisan - Part 2",
    missionType: "Erik",
    difficulty: "EASY",
    location: "Criminal Outpost – Talk to Erik",
    description: "Back for more? Let's get to it. Same as last time: set up the gun, test it out, and head back here. Mod the Model 870 with 12 Gauge Slugs and Vertical Foregrip.",
    howToComplete: "Mod the Model 870 with 12 Gauge Slugs and a Vertical Foregrip.",
    rewards: ["$25,000"],
    tipsAndInfo: [],
    id: "artisan-2",
    image: "artisan"
  },
  {
    title: "Artisan - Part 3",
    missionType: "Erik",
    difficulty: "EASY",
    location: "Criminal Outpost – Talk to Erik",
    description: "Let's get right into it. Set up the gun, test it out, and come back: Mod Uzi with Mono Suppressor and Uzi Stock.",
    howToComplete: "Mod the Uzi with a Mono Suppressor and an Uzi Stock.",
    rewards: ["$40,000"],
    tipsAndInfo: [],
    id: "artisan-3",
    image: "artisan"
  },
  {
    title: "Artisan - Part 4",
    missionType: "Erik",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Erik",
    description: "Let's get right into it. Set up the gun, test it out, and come back: Bring me a modded AK-47 with Mono Suppressor, Tactical Laser, and Horizontal Foregrip.",
    howToComplete: "Mod the AK-47 with a Mono Suppressor, a Tactical Laser, and a Horizontal Foregrip.",
    rewards: ["$60,000"],
    tipsAndInfo: [],
    id: "artisan-4",
    image: "artisan"
  },
  {
    title: "Artisan - Part 5",
    missionType: "Erik",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Erik",
    description: "Let's get right into it. Set up the gun, test it out, and come back: Bring me a modded Glock 18c with Pistol Suppressor, Reflex Sight and Glock Stock.",
    howToComplete: "Mod the Glock 18c with a Pistol Suppressor, a Reflex Sight, and a Glock Stock.",
    rewards: ["$75,000"],
    tipsAndInfo: [],
    id: "artisan-5",
    image: "artisan"
  },
  {
    title: "Artisan - Part 6",
    missionType: "Erik",
    difficulty: "HARD",
    location: "Criminal Outpost – Talk to Erik",
    description: "Let's get right into it. Set up the gun, test it out, and come back: Bring me a modded M4A1 with ACOG, Horizontal Foregrip, and Tactical Laser.",
    howToComplete: "Mod the M4A1 with an ACOG, a Horizontal Foregrip, and a Tactical Laser.",
    rewards: ["$85,000"],
    tipsAndInfo: [],
    id: "artisan-6",
    image: "artisan"
  },
  {
    title: "Artisan - Part 7",
    missionType: "Erik",
    difficulty: "HARD",
    location: "Criminal Outpost – Talk to Erik",
    description: "Let's get right into it. Set up the gun, test it out, and come back: Bring me a modded AWM with Reflex Sight, Mono Suppressor and Tactical Laser.",
    howToComplete: "Mod the AWM with a Reflex Sight, a Mono Suppressor, and a Tactical Laser.",
    rewards: ["$100,000"],
    tipsAndInfo: [],
    id: "artisan-7",
    image: "artisan"
  },
  {
    title: "Artisan - Part 8",
    missionType: "Erik",
    difficulty: "HARD",
    location: "Criminal Outpost – Talk to Erik",
    description: "Let's get right into it. Set up the gun, test it out, and come back: Bring me a modded M60 with Rifle Scope and M60 Bipod.",
    howToComplete: "Mod the M60 with a Rifle Scope and an M60 Bipod.",
    rewards: ["$200,000"],
    tipsAndInfo: [],
    id: "artisan-8",
    image: "artisan"
  }
];

/* --- js/data/missions/game/bank-heist.js --- */
window.MISSIONS_GAME_BANK_HEIST = [
  {
    title: "Bank Heist",
    missionType: "Game",
    difficulty: "EASY",
    location: "Tutorial",
    description: "We've been watching you. Don't know who we are? Good, let's keep it that way for now. If you want to be a real criminal, you're going to have to prove you're worthy by doing a big job. Hit the central bank downtown and that will get you our respect.",
    howToComplete: "Locate the Bank, use the elevator, rob the vault, and escape.",
    rewards: ["$5,000"],
    tipsAndInfo: [],
    id: "bank-heist",
    image: "bank-heist"
  }
];

/* --- js/data/missions/game/get-rolling.js --- */
window.MISSIONS_GAME_GET_ROLLING = [
  {
    title: "Get Rolling",
    missionType: "Game",
    difficulty: "EASY",
    location: "Tutorial",
    description: "Navigating the terrain of the Oasis is challenging, so let's get you a new set of wheels. Go to the Bayview Dealership and ask for Cody. He'll be expecting you.",
    howToComplete: "Locate the Dealership, talk to Cody, and purchase the Nomad for free.",
    rewards: ["$5,000"],
    tipsAndInfo: [],
    id: "get-rolling",
    image: "get-rolling"
  }
];

/* --- js/data/missions/military/globe-trotter.js --- */
window.MISSIONS_MILITARY_GLOBE_TROTTER = [
  {
    title: "Globe Trotter",
    missionType: "Military",
    difficulty: "MEDIUM",
    location: "Fort Emberreach – Talk to Chief",
    description: "That antique globe in the library – someone from high command has their eye on it. Doing them a favor could really get you going places. Go see if you can rip that thing off.",
    howToComplete: "Find the Old Globe and teleport with the Old Globe",
    rewards: ["1,200 Military XP", "$40,000"],
    tipsAndInfo: [],
    id: "globe-trotter",
    image: "globe-trotter"
  }
];

/* --- js/data/missions/military/introduction.js --- */
window.MISSIONS_MILITARY_INTRODUCTION = [
  {
    title: "Introduction - Chief",
    missionType: "Military",
    difficulty: "EASY",
    location: "Fort Emberreach – Talk to Chief",
    description: "Chief is the leader of the military cell at Fort Emberreach. Rumor has it he's the one who took over things there after the Vortex corporation abandoned the base. Go to Fort Emberreach and establish contact.",
    howToComplete: "Go to Fort Emberreach and talk to Chief",
    rewards: ["150 Military XP", "$10,000"],
    tipsAndInfo: [],
    id: "introduction-chief",
    image: "introduction-chief"
  }
];

/* --- js/data/missions/military/lab-raider.js --- */
window.MISSIONS_MILITARY_LAB_RAIDER = [
  {
    title: "Lab Raider",
    missionType: "Military",
    difficulty: "MEDIUM",
    location: "Fort Emberreach – Talk to Chief",
    description: "Deep in the lab, Vortex was doing some crazy experiments. I don't even understand what they were doing with some of this stuff. That's not for me to think about though. People will pay up for these as anomalies, so let's get crackin'!",
    howToComplete: "Find Suspicious Cake and Neutrino Cola and Void Rose",
    rewards: ["500 Military XP", "$8,000"],
    tipsAndInfo: [],
    id: "lab-raider",
    image: "lab-raider"
  }
];

/* --- js/data/missions/military/lab-smuggler.js --- */
window.MISSIONS_MILITARY_LAB_SMUGGLER = [
  {
    title: "Lab Smuggler - Part 1",
    missionType: "Military",
    difficulty: "EASY",
    location: "Fort Emberreach – Talk to Chief",
    description: "Get in there, grab anything that looks worthwhile, and get back out before the place seals shut. Bring it all to me and I'll get in touch with buyers. Let's make some money!",
    howToComplete: "Sell $30,000 worth of military loot to Chief",
    rewards: ["200 Military XP", "$10,000"],
    tipsAndInfo: [],
    id: "lab-smuggler",
    image: "lab-smuggler-1"
  },
  {
    title: "Lab Smuggler - Part 2",
    missionType: "Military",
    difficulty: "MEDIUM",
    location: "Fort Emberreach – Talk to Chief",
    description: "Get in there, grab anything that looks worthwhile, and get back out before the place seals shut. Bring it all to me and I'll get in touch with buyers. Let's make some money!",
    howToComplete: "Sell $100,000 worth of military loot to Chief",
    rewards: ["350 Military XP", "$20,000"],
    tipsAndInfo: [],
    id: "lab-smuggler-2",
    image: "lab-smuggler-2"
  }
];

/* --- js/data/missions/military/restore-power.js --- */
window.MISSIONS_MILITARY_RESTORE_POWER = [
  {
    title: "Restore Power - Part 1",
    missionType: "Military",
    difficulty: "MEDIUM",
    location: "Fort Emberreach – Talk to Chief",
    description: "We need you to spearhead our bunker assault – right now it's impossible for us to maneuver down there. Get in there, get the power on, and clear us a path.",
    howToComplete: "Locate Bunker 01 and restore floor power",
    rewards: ["250 Military XP", "$7,500"],
    tipsAndInfo: [],
    id: "restore-power",
    image: "restore-power"
  },
  {
    title: "Restore Power - Part 2",
    missionType: "Military",
    difficulty: "MEDIUM",
    location: "Fort Emberreach – Talk to Chief",
    description: "We need you to spearhead our bunker assault – right now it's impossible for us to maneuver down there. Get in there, get the power on, and clear us a path.",
    howToComplete: "To complete this objective, you must reach Floor 2 and power on all 6 electrical panels.",
    rewards: ["400 Military XP", "$12,000"],
    tipsAndInfo: [],
    id: "restore-power-2",
    image: "restore-power-2"
  }
];

/* --- js/data/missions/military/supply-hunt.js --- */
window.MISSIONS_MILITARY_SUPPLY_HUNT = [
  {
    title: "Supply Hunt",
    missionType: "Military",
    difficulty: "MEDIUM",
    location: "Fort Emberreach – Talk to Chief",
    description: "We're stretched thin down there: our supply chain isn't looking so hot. We're going to have to cannibalize the bunker for supplies. Break open those storage crates and let's see what we can find.",
    howToComplete: "Open 40 Green Military Cargo Crates and 5 Red Military Cargo Crates",
    rewards: ["300 Military XP", "$6,000"],
    tipsAndInfo: [],
    id: "supply-hunt",
    image: "supply-hunt"
  }
];

/* --- js/data/missions/military/tank-buster.js --- */
window.MISSIONS_MILITARY_TANK_BUSTER = [
  {
    title: "Tank Buster - Part 1",
    missionType: "Military",
    difficulty: "MEDIUM",
    location: "Fort Emberreach – Talk to Chief",
    description: "We've got a problem: a big one. After Vortex pulled out, they left their stupid automated defense tank behind. We can't make a move on the bunker until we take that thing out. Hit it hard: aim for the sides and back corners, it will do the trick.",
    howToComplete: "Kill the Fort Emberreach tank 1 time",
    rewards: ["200 Military XP", "$3,000"],
    tipsAndInfo: [],
    id: "tank-buster",
    image: "tank-buster"
  },
  {
    title: "Tank Buster - Part 2",
    missionType: "Military",
    difficulty: "MEDIUM",
    location: "Fort Emberreach – Talk to Chief",
    description: "We've got a problem: a big one. After Vortex pulled out, they left their stupid automated defense tank behind. We can't make a move on the bunker until we take that thing out. Hit it hard: aim for the sides and back of it with explosives. It'll do the trick.",
    howToComplete: "Kill the Fort Emberreach tank 5 times",
    rewards: ["500 Military XP", "$8,000"],
    tipsAndInfo: [],
    id: "tank-buster-2",
    image: "tank-buster"
  }
];

/* --- js/data/missions/military/void-hunter.js --- */
window.MISSIONS_MILITARY_VOID_HUNTER = [
  {
    title: "Void Hunter",
    missionType: "Military",
    difficulty: "MEDIUM",
    location: "Fort Emberreach – Talk to Chief",
    description: "Intel suggests that Vortex Corporation had some kind of top secret research program investigating the properties of a rare 'Void Gem'. We've searched the bunker all over and we couldn't find it: but it's in there somewhere. Pull it out for us.",
    howToComplete: "Find 1 Void Gem and bring Chief 1 Void Gem",
    rewards: ["2,000 Military XP", "$60,000"],
    tipsAndInfo: [],
    id: "void-hunter",
    image: "void-hunter"
  }
];

/* --- js/data/missions/sir-b/contraband.js --- */
window.MISSIONS_SIR_B_CONTRABAND = [
  {
    title: "Contraband - Part 1",
    missionType: "Sir. B",
    difficulty: "EASY",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "We have some clients looking to procure powerful firearms. Ghost guns only, no serial numbers, nothing store bought. When you find them, sell them to Rod at the port. He'll facilitate the transaction.",
    howToComplete: "Sell 1 found Uzi, 1 found UMP 45, and 1 found AK-47 to Rod at the port.",
    rewards: ["400 Syndicate XP", "$10,000"],
    tipsAndInfo: [],
    id: "contraband",
    image: "contraband"
  },
  {
    title: "Contraband - Part 2",
    missionType: "Sir. B",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "We have some clients looking to procure powerful firearms. Ghost guns only, no serial numbers, nothing store bought. When you find them, sell them to Rod at the port. He'll facilitate the transaction.",
    howToComplete: "Sell 1 found Glock 18c, 1 found Benelli M1014, and 1 found SPAS-12 to Rod at the port.",
    rewards: ["650 Syndicate XP", "$15,000"],
    tipsAndInfo: [],
    id: "contraband-2",
    image: "contraband"
  },
  {
    title: "Contraband - Part 3",
    missionType: "Sir. B",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "We have some clients looking to procure powerful firearms. Ghost guns only, no serial numbers, nothing store bought. When you find them, sell them to Rod at the port. He'll facilitate the transaction.",
    howToComplete: "Sell 1 found AWM, 1 found RPG-7, and 1 found ARX-160 to Rod at the port.",
    rewards: ["1,050 Syndicate XP", "$30,000"],
    tipsAndInfo: [],
    id: "contraband-3",
    image: "contraband"
  },
  {
    title: "Contraband - Part 4",
    missionType: "Sir. B",
    difficulty: "HARD",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "We have some clients looking to procure powerful firearms. Ghost guns only, no serial numbers, nothing store bought. When you find them, sell them to Rod at the port. He'll facilitate the transaction.",
    howToComplete: "Sell 1 found M60 and 1 found Kriss Vector to Rod at the port.",
    rewards: ["1,400 Syndicate XP", "$50,000"],
    tipsAndInfo: [],
    id: "contraband-4",
    image: "contraband"
  }
];

/* --- js/data/missions/sir-b/crime-squad.js --- */
window.MISSIONS_SIR_B_CRIME_SQUAD = [
  {
    title: "Crime Squad - Part 1",
    missionType: "Sir. B",
    difficulty: "EASY",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "The Syndicate is growing - it's time you become a squad leader. Recruit others to the cause. We're going to need all the help we can get.",
    howToComplete: "Make a crew with a friend and play with them, then return to Sir B.",
    rewards: ["350 Syndicate XP", "$15,000"],
    tipsAndInfo: [],
    id: "crime-squad",
    image: "crime-squad"
  },
  {
    title: "Crime Squad - Part 2",
    missionType: "Sir. B",
    difficulty: "EASY",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "You're part of a brotherhood now. From now on until the day you die, wherever you are, every member of the Syndicate is your brother. People die. The Syndicate lives forever.",
    howToComplete: "Play with your crew for 60 minutes, rob 2 Vaults, and crack 1 Jewelry Vault.",
    rewards: ["500 Syndicate XP", "$25,000"],
    tipsAndInfo: [],
    id: "crime-squad-2",
    image: "crime-squad"
  },
  {
    title: "Crime Squad - Part 3",
    missionType: "Sir. B",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Your squad has been selected for a special operation. Hit the big ones: the bank and the jewelry store.",
    howToComplete: "Play with your crew for 4 hours, Rob 6 Vaults, and Crack 3 Jewelry Vaults.",
    rewards: ["900 Syndicate XP", "$40,000"],
    tipsAndInfo: [],
    id: "crime-squad-3",
    image: "crime-squad"
  },
  {
    title: "Crime Squad - Part 4",
    missionType: "Sir. B",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Your squad is being deployed on a jewelry store operation. Crack the vault and kill any cops standing in your way.",
    howToComplete: "Play with your crew for 6 hours, Eliminate 10 police while wanted, and Crack 5 Jewelry Vaults.",
    rewards: ["1,400 Syndicate XP", "$60,000"],
    tipsAndInfo: [],
    id: "crime-squad-4",
    image: "crime-squad"
  },
  {
    title: "Crime Squad - Part 5",
    missionType: "Sir. B",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Today you're being sent directly into enemy territory. Deploy your squad to Fort Emberreach and hack the secure crates. Kill everyone you see.",
    howToComplete: "Play with your crew for 12 hours, Hack 3 Secure Crates",
    rewards: ["1,600 Syndicate XP", "$80,000"],
    tipsAndInfo: [],
    id: "crime-squad-5",
    image: "crime-squad"
  }
];

/* --- js/data/missions/sir-b/data-disk.js --- */
window.MISSIONS_SIR_B_DATA_DISK = [
  {
    title: "Data Disk",
    missionType: "Sir. B",
    difficulty: "EASY",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "One of my agents was en route with critical information when their plane suddenly crash-landed... no survivors. The plane went down somewhere around Frostspire Summit. Find out what happened and retrieve the data.",
    howToComplete: "Locate the Crash Site and find the Data Disk.",
    rewards: ["200 Syndicate XP", "$5,000"],
    tipsAndInfo: [],
    id: "data-disk",
    image: "data-disk"
  }
];

/* --- js/data/missions/sir-b/diamonds-and-pearls.js --- */
window.MISSIONS_SIR_B_DIAMONDS_AND_PEARLS = [
  {
    title: "Diamonds And Pearls",
    missionType: "Sir. B",
    difficulty: "HARD",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Another order for Ofy. Sell a bag to Ofy containing 6 Pearl Necklaces and 2 Diamonds - all at once.",
    howToComplete: "Sell Ofy a bag containing 6 Pearl Necklaces and 2 Diamonds, all at once.",
    rewards: ["2,200 Syndicate XP", "$50,000"],
    tipsAndInfo: [],
    id: "diamonds-and-pearls",
    image: "diamonds-and-pearls"
  }
];

/* --- js/data/missions/sir-b/fence.js --- */
window.MISSIONS_SIR_B_FENCE = [
  {
    title: "Fence - Part 1",
    missionType: "Sir. B",
    difficulty: "EASY",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "You're gonna need connections to survive and make a name for yourself as a criminal. Money talks. Work with my associate Ofy and sell $10,000 worth of stolen goods through the pawn shop.",
    howToComplete: "Sell $10,000 worth of stolen goods to Ofy at the pawn shop.",
    rewards: ["100 Syndicate XP", "$3,000"],
    tipsAndInfo: [],
    id: "fence",
    image: "fence"
  },
  {
    title: "Fence - Part 2",
    missionType: "Sir. B",
    difficulty: "EASY",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "That was a good start, but now let's up the ante. This time, sell $30,000 worth of stolen goods through the pawn shop. Pull off bigger jobs, get paid more. That's the name of the game.",
    howToComplete: "Sell $30,000 worth of stolen goods through the pawn shop.",
    rewards: ["150 Syndicate XP", "$7,500"],
    tipsAndInfo: [],
    id: "fence-2",
    image: "fence"
  }
];

/* --- js/data/missions/sir-b/front-toward-enemy.js --- */
window.MISSIONS_SIR_B_FRONT_TOWARD_ENEMY = [
  {
    title: "Front Toward Enemy",
    missionType: "Sir. B",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "We're going to need some more firepower. Establish a broker contract for the purchase of RPG-7 rocket launchers.",
    howToComplete: "Unlock the RPG-7 contract and turn in to Sir B.",
    rewards: ["600 Syndicate XP", "$20,000"],
    tipsAndInfo: [],
    id: "front-toward-enemy",
    image: "front-toward-enemy"
  }
];

/* --- js/data/missions/sir-b/fuel-depot.js --- */
window.MISSIONS_SIR_B_FUEL_DEPOT = [
  {
    title: "Fuel Depot",
    missionType: "Sir. B",
    difficulty: "EASY",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "We've been in the shadows for far too long. I think it's time we come out of hiding. I want to put a real scare into those cops, so let's make some fireworks. Fuel Tankers are the target. You'll need explosives to really make them go boom. Find 3 different tankers and light them up.",
    howToComplete: "Destroy 3 of the 5 tankers located at the Bank, Military, Airport, Gas Station (near Pawn Shop), and Crystal Resort.",
    rewards: ["$25,000"],
    tipsAndInfo: [],
    id: "fuel-depot",
    image: "fuel-depot"
  }
];

/* --- js/data/missions/sir-b/gem-collector.js --- */
window.MISSIONS_SIR_B_GEM_COLLECTOR = [
  {
    title: "Gem Collector - Part 1",
    missionType: "Sir. B",
    difficulty: "EASY",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "There's high demand for rare gems on the black market. If you can bring me some, I'll make it worth your while.",
    howToComplete: "Find 10 Sapphires and bring them to Sir B.",
    rewards: ["400 Syndicate XP", "$8,000"],
    tipsAndInfo: [],
    id: "gem-collector",
    image: "gem-collector"
  },
  {
    title: "Gem Collector - Part 2",
    missionType: "Sir. B",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "There's high demand for rare gems on the black market. If you can bring me some, I'll make it worth your while.",
    howToComplete: "Find 6 Rubies and bring them to Sir B.",
    rewards: ["700 Syndicate XP", "$16,000"],
    tipsAndInfo: [],
    id: "gem-collector-2",
    image: "gem-collector"
  },
  {
    title: "Gem Collector - Part 3",
    missionType: "Sir. B",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "There's high demand for rare gems on the black market. If you can bring me some, I'll make it worth your while.",
    howToComplete: "Find 6 Emeralds and bring them to Sir B.",
    rewards: ["900 Syndicate XP", "$50,000"],
    tipsAndInfo: [],
    id: "gem-collector-3",
    image: "gem-collector"
  },
  {
    title: "Gem Collector - Part 4",
    missionType: "Sir. B",
    difficulty: "HARD",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "There's high demand for rare gems on the black market. If you can bring me some, I'll make it worth your while.",
    howToComplete: "Find 6 Diamonds and bring them to Sir B.",
    rewards: ["1,300 Syndicate XP", "$100,000"],
    tipsAndInfo: [],
    id: "gem-collector-4",
    image: "gem-collector"
  },
  {
    title: "Gem Collector - Part 5",
    missionType: "Sir. B",
    difficulty: "HARD",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "There's high demand for rare gems on the black market. If you can bring me some, I'll make it worth your while.",
    howToComplete: "Find 6 Amethysts and bring them to Sir B.",
    rewards: ["1,600 Syndicate XP", "$100,000"],
    tipsAndInfo: [],
    id: "gem-collector-5",
    image: "gem-collector"
  }
];

/* --- js/data/missions/sir-b/going-loud.js --- */
window.MISSIONS_SIR_B_GOING_LOUD = [
  {
    title: "Going Loud",
    missionType: "Sir. B",
    difficulty: "EASY",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "The Syndicate is at war. We need to strike the police before they strike us. Take out 8 officers and don't get caught. Show them we're serious.",
    howToComplete: "Eliminate 8 police while wanted and escape 4 stars with $5,000 bounty.",
    rewards: ["600 Syndicate XP", "$7,000"],
    tipsAndInfo: [],
    id: "going-loud",
    image: "going-loud"
  }
];

/* --- js/data/missions/sir-b/hidden-cargo.js --- */
window.MISSIONS_SIR_B_HIDDEN_CARGO = [
  {
    title: "Hidden Cargo",
    missionType: "Sir. B",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "We received word that the government has a special order on the manifest at the cargo port sometime today. Go to the port and find what they're hiding.",
    howToComplete: "Collect 1 Secret Files from a cargo crate and turn in to Sir B.",
    rewards: ["1,000 Syndicate XP", "$50,000"],
    tipsAndInfo: [],
    id: "hidden-cargo",
    image: "hidden-cargo"
  }
];

/* --- js/data/missions/sir-b/incriminating-data.js --- */
window.MISSIONS_SIR_B_INCRIMINATING_DATA = [
  {
    title: "Incriminating Data",
    missionType: "Sir. B",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "From what I could decrypt on the disk, members of the city's government are implicated in some shady dealings - things they don't want to come to light. They'll do anything to keep the word from getting out, including going to war with The Syndicate. We need more evidence so we can stop them.",
    howToComplete: "Find 3 Flash Drives and bring them to Sir B.",
    rewards: ["300 Syndicate XP", "$6,000"],
    tipsAndInfo: [],
    id: "incriminating-data",
    image: "incriminating-data"
  }
];

/* --- js/data/missions/sir-b/lights-out.js --- */
window.MISSIONS_SIR_B_LIGHTS_OUT = [
  {
    title: "Lights Out",
    missionType: "Sir. B",
    difficulty: "EASY",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "We don't want the cops sniffing around our business, so let's hit them where it hurts. Disable three of their cruisers; that'll keep them from interfering with our operations. Don't get caught.",
    howToComplete: "Disable 3 police cars and escape 3 stars with $2,500 bounty.",
    rewards: ["300 Syndicate XP", "$5,000"],
    tipsAndInfo: [],
    id: "lights-out",
    image: "lights-out"
  }
];

/* --- js/data/missions/sir-b/lockpicker.js --- */
window.MISSIONS_SIR_B_LOCKPICKER = [
  {
    title: "Lockpicker - Part 1",
    missionType: "Sir. B",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "A real professional is one who can open a safe without destroying it. You did well with the last job, this time I want you to go after luxury homes. Rich people only. Search their houses, porches, garages and crack any safes you find.",
    howToComplete: "Rob 10 Personal Safes.",
    rewards: ["200 Syndicate XP", "$8,000"],
    tipsAndInfo: [],
    id: "lockpicker",
    image: "lockpicker"
  },
  {
    title: "Lockpicker - Part 2",
    missionType: "Sir. B",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Every safe can be cracked, it just depends how skilled you are. Those luxury homes were more lucrative than I'd realized. Rob 30 more house safes and see what you find.",
    howToComplete: "Rob 20 House Safes.",
    rewards: ["300 Syndicate XP", "$20,000"],
    tipsAndInfo: [],
    id: "lockpicker-2",
    image: "lockpicker"
  },
  {
    title: "Lockpicker - Part 3",
    missionType: "Sir. B",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "No lock is pick-proof, but high-security cylinders raise time, skill, and tool requirements significantly. Practice makes perfect - crack 50 house safes. Then you'll be a master locksmith.",
    howToComplete: "Rob 50 House Safes.",
    rewards: ["600 Syndicate XP", "$50,000"],
    tipsAndInfo: [],
    id: "lockpicker-3",
    image: "lockpicker"
  }
];

/* --- js/data/missions/sir-b/most-wanted.js --- */
window.MISSIONS_SIR_B_MOST_WANTED = [
  {
    title: "Most Wanted",
    missionType: "Sir. B",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Word of your exploits has gotten around - Captain Bert has put an APB out on you. Don't let them catch you. Escape and lay low for awhile.",
    howToComplete: "Escape 5 stars with $20,000 bounty.",
    rewards: ["600 Syndicate XP", "$9,000"],
    tipsAndInfo: [],
    id: "most-wanted",
    image: "most-wanted"
  }
];

/* --- js/data/missions/sir-b/nightstalker.js --- */
window.MISSIONS_SIR_B_NIGHTSTALKER = [
  {
    title: "Nightstalker",
    missionType: "Sir. B",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "It's time to clean house. Operating under the cover of darkness gives us the element of surprise. Kill anyone you deem dangerous to The Syndicate.",
    howToComplete: "Get 20 kills at night.",
    rewards: ["1,000 Syndicate XP", "$100,000"],
    tipsAndInfo: [],
    id: "nightstalker",
    image: "nightstalker"
  }
];

/* --- js/data/missions/sir-b/oasis-eleven.js --- */
window.MISSIONS_SIR_B_OASIS_ELEVEN = [
  {
    title: "Oasis Eleven - Part 1",
    missionType: "Sir. B",
    difficulty: "EASY",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Every so often, a huge shipment of valuables comes through the bank. We have intel that a shipment of gold is coming through soon. Break in, get the gold, and get out.",
    howToComplete: "Rob 3 Gold Vaults.",
    rewards: ["600 Syndicate XP", "$15,000"],
    tipsAndInfo: [],
    id: "oasis-eleven",
    image: "oasis-eleven"
  },
  {
    title: "Oasis Eleven - Part 2",
    missionType: "Sir. B",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Every so often, a huge shipment of valuables comes through the bank. This time, there's going to be a shipment of gems: sapphires. Steal as many as you can. ",
    howToComplete: "Rob 2 Sapphire Vaults.",
    rewards: ["1000 Syndicate XP", "$25,000"],
    tipsAndInfo: [],
    id: "oasis-eleven-2",
    image: "oasis-eleven"
  },
  {
    title: "Oasis Eleven - Part 3",
    missionType: "Sir. B",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Every so often, a huge shipment of valuables comes through the bank. Ruby Vaults are particularly valuable. Comes with a larger amount of cash too. ",
    howToComplete: "Rob 2 Ruby Vaults.",
    rewards: ["1500 Syndicate XP", "$50,000"],
    tipsAndInfo: [],
    id: "oasis-eleven-3",
    image: "oasis-eleven"
  },
  {
    title: "Oasis Eleven - Part 4",
    missionType: "Sir. B",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Every so often, a huge shipment of valuables comes through the bank. Emeralds are among the rarest and most expensive gems. Bring back as many as you can.",
    howToComplete: "Rob 1 Emerald Vault.",
    rewards: ["2,000 Syndicate XP", "$100,000"],
    tipsAndInfo: [],
    id: "oasis-eleven-4",
    image: "oasis-eleven"
  },
  {
    title: "Oasis Eleven - Part 5",
    missionType: "Sir. B",
    difficulty: "HARD",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Every so often, a huge shipment of valuables comes through the bank. Amethysts are as rare as it gets. Pulling off just one Amethyst heist will make you rich.",
    howToComplete: "Rob 1 Amethyst Vault.",
    rewards: ["3,000 Syndicate XP", "$150,000"],
    tipsAndInfo: [],
    id: "oasis-eleven-5",
    image: "oasis-eleven"
  }
];

/* --- js/data/missions/sir-b/one-mans-trash.js --- */
window.MISSIONS_SIR_B_ONE_MANS_TRASH = [
  {
    title: "One Man's Trash",
    missionType: "Sir. B",
    difficulty: "HARD",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Sometimes you find things where you least expect them...",
    howToComplete: "Collect 1 Diamond from a trash can.",
    rewards: ["2,200 Syndicate XP", "$100,000"],
    tipsAndInfo: [],
    id: "one-mans-trash",
    image: "one-mans-trash"
  }
];

/* --- js/data/missions/sir-b/payday.js --- */
window.MISSIONS_SIR_B_PAYDAY = [
  {
    title: "Payday",
    missionType: "Sir. B",
    difficulty: "EASY",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "You're becoming a real pro... Let's try a bigger heist. Steal $50,000 from the bank vault. Don't forget about the gold.",
    howToComplete: "Steal $50,000 from the bank vault and find 15 Gold Bars.",
    rewards: ["500 Syndicate XP", "$12,000"],
    tipsAndInfo: [],
    id: "payday",
    image: "payday"
  }
];

/* --- js/data/missions/sir-b/phantom.js --- */
window.MISSIONS_SIR_B_PHANTOM = [
  {
    title: "Phantom",
    missionType: "Sir. B",
    difficulty: "HARD",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "If you want to be a top criminal, you're going to need speed. The Spectre is best in class: engine, aerodynamics, the works.",
    howToComplete: "Unlock the Spectre car and turn in to Sir B.",
    rewards: ["1,600 Syndicate XP", "$500,000"],
    tipsAndInfo: [],
    id: "phantom",
    image: "phantom"
  }
];

/* --- js/data/missions/sir-b/ring-collector.js --- */
window.MISSIONS_SIR_B_RING_COLLECTOR = [
  {
    title: "Ring Collector - Part 1",
    missionType: "Sir. B",
    difficulty: "EASY",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Expensive rings fetch a high price on the black market. A client of mine wants some samples - could be a lucrative deal for both of us.",
    howToComplete: "Bring Sir B 2 Sapphire Rings, 2 Ruby Rings, and 2 Emerald Rings.",
    rewards: ["250 Syndicate XP", "$5,000"],
    tipsAndInfo: [],
    id: "ring-collector",
    image: "ring-collector"
  }
];

/* --- js/data/missions/sir-b/silk-road.js --- */
window.MISSIONS_SIR_B_SILK_ROAD = [
  {
    title: "Silk Road",
    missionType: "Sir. B",
    difficulty: "HARD",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Cash isn't always king.We might want to investigate alternate sources of moving money around, ones that won't alert the feds. I want to run a little experiment, bring me 4 bitcoins and 4 GPUs.",
    howToComplete: "Find and bring 4 bitcoins and 4 GPUs to Sir. B at the Syndicate Base.",
    rewards: ["3,000 Syndicate XP", "$100,000"],
    tipsAndInfo: [],
    id: "silk-road",
    image: "silk-road"
  }
];

/* --- js/data/missions/sir-b/smuggler.js --- */
window.MISSIONS_SIR_B_SMUGGLER = [
  {
    title: "Smuggler - Part 1",
    missionType: "Sir. B",
    difficulty: "EASY",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "You're trusted now. From now on, bring all stolen goods to me. I'll pay a hefty premium, double what Ofy was paying. For your trouble.",
    howToComplete: "Sell $30,000 worth of loot to Sir B.",
    rewards: ["200 Syndicate XP", "$5,000"],
    tipsAndInfo: [],
    id: "smuggler",
    image: "smuggler"
  },
  {
    title: "Smuggler - Part 2",
    missionType: "Sir. B",
    difficulty: "EASY",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "I have buyers waiting, so let's do some more business together. Up the volume to $100,000 this time. The more we flip, the more you're paid.",
    howToComplete: "Sell $100,000 worth of loot to Sir B.",
    rewards: ["300 Syndicate XP", "$7,500"],
    tipsAndInfo: [],
    id: "smuggler-2",
    image: "smuggler"
  },
  {
    title: "Smuggler - Part 3",
    missionType: "Sir. B",
    difficulty: "EASY",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "You've proven yourself capable, now let's really get serious. $300,000 of volume this time. My buyers are waiting - don't disappoint me.",
    howToComplete: "Sell $300,000 worth of loot to Sir B.",
    rewards: ["450 Syndicate XP", "$30,000"],
    tipsAndInfo: [],
    id: "smuggler-3",
    image: "smuggler"
  },
  {
    title: "Smuggler - Part 4",
    missionType: "Sir. B",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "You didn't seem to have any trouble with that, let's make it $500,000 this time. Remember, time is money. My money.",
    howToComplete: "Sell $500,000 worth of loot to Sir B.",
    rewards: ["600 Syndicate XP", "$50,000"],
    tipsAndInfo: [],
    id: "smuggler-4",
    image: "smuggler"
  },
  {
    title: "Smuggler - Part 5",
    missionType: "Sir. B",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "We're in the big leagues now: seven figures. One million. You know what they say: the first million is always the hardest.",
    howToComplete: "Sell $1,000,000 worth of loot to Sir B.",
    rewards: ["1,000 Syndicate XP", "$100,000"],
    tipsAndInfo: [],
    id: "smuggler-5",
    image: "smuggler"
  },
  {
    title: "Smuggler - Part 6",
    missionType: "Sir. B",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "You're probably wondering by now why I keep badgering you to make money. That's because the Syndicate is an expensive operation - it takes a lot of money to keep our little rebellion afloat. You're a key player now. Don't disappoint us.",
    howToComplete: "Sell $1,000,000 worth of loot to Sir B.",
    rewards: ["1,600 Syndicate XP", "$400,000"],
    tipsAndInfo: [],
    id: "smuggler-6",
    image: "smuggler"
  },
  {
    title: "Smuggler - Part 7",
    missionType: "Sir. B",
    difficulty: "HARD",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Financing an operation like this is no easy task. We need all the money we can get. This one is a hefty price tag, but you'll be paid handsomely if you succeed.",
    howToComplete: "Sell $4,000,000 worth of loot to Sir B.",
    rewards: ["3,200 Syndicate XP", "$1,000,000"],
    tipsAndInfo: [],
    id: "smuggler-7",
    image: "smuggler"
  }
];

/* --- js/data/missions/sir-b/stealth-pilot.js --- */
window.MISSIONS_SIR_B_STEALTH_PILOT = [
  {
    title: "Stealth Pilot",
    missionType: "Sir. B",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "The Syndicate needs a vehicle that can conduct airborne raids. Go speak to Davis, our contact at the heliport. He'll walk you through the licensing and red tape.",
    howToComplete: "Purchase the MD 500 helicopter.",
    rewards: ["1,400 Syndicate XP", "$300,000"],
    tipsAndInfo: [],
    id: "stealth-pilot",
    image: "stealth-pilot"
  }
];

/* --- js/data/missions/sir-b/submariner.js --- */
window.MISSIONS_SIR_B_SUBMARINER = [
  {
    title: "Submariner",
    missionType: "Sir. B",
    difficulty: "HARD",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "This time the bulk order is going to Ofy. Ofy has a client who is in need of some new fancy watches. Sell Ofy a bag containing 3 Rollies, all at once.",
    howToComplete: "Sell Ofy a bag containing 3 Rollies, all at once.",
    rewards: ["1,400 Syndicate XP", "$30,000"],
    tipsAndInfo: [],
    id: "submariner",
    image: "submariner"
  }
];

/* --- js/data/missions/sir-b/syndicate-dogs.js --- */
window.MISSIONS_SIR_B_SYNDICATE_DOGS = [
  {
    title: "Syndicate Dogs - Part 1",
    missionType: "Sir. B",
    difficulty: "EASY",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "It's time for you to learn how to pull a proper jewel heist. You're gonna need the proper tools first. Go purchase the Buzzsaw from Ofy's pawn shop. It's the only thing strong enough to get through the display cases.",
    howToComplete: "Purchase a Buzzsaw from Ofy's pawn shop, locate the Jewelry Store, and break 5 display cases.",
    rewards: ["200 Syndicate XP", "$5,000"],
    tipsAndInfo: [],
    id: "syndicate-dogs",
    image: "syndicate-dogs"
  },
  {
    title: "Syndicate Dogs - Part 2",
    missionType: "Sir. B",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "The jewelry vault is reinforced - high explosives won't cut it. You'll need a specialized drill. Go see Rod at the Port. He'll have what you need to break in.",
    howToComplete: "Find a Vault Cracker, break into the Jewelry Vault, and break 20 Jewelry Cases.",
    rewards: ["350 Syndicate XP", "$10,000"],
    tipsAndInfo: [],
    id: "syndicate-dogs-2",
    image: "syndicate-dogs"
  }
];

/* --- js/data/missions/sir-b/teller.js --- */
window.MISSIONS_SIR_B_TELLER = [
  {
    title: "Teller - Part 1",
    missionType: "Sir. B",
    difficulty: "EASY",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "I'll let you in on a little secret: the entire system is designed to keep you down and poor. Banks are charging you money to get your own money out of the machine. Whoever thought you'd pay cash to get cash? That's where we've gotten to. They own you.",
    howToComplete: "Rob 20 ATMs and 20 Cash Registers.",
    rewards: ["150 Syndicate XP", "$6,000"],
    tipsAndInfo: [],
    id: "teller",
    image: "teller"
  },
  {
    title: "Teller - Part 2",
    missionType: "Sir. B",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "If people actually had any understanding of our banking and monetary system, there would be a revolution by tomorrow morning. You work hard, and your money gets deposited into a bank. They're stealing from you, too.",
    howToComplete: "Rob 60 ATMs and 60 Cash Registers.",
    rewards: ["300 Syndicate XP", "$15,000"],
    tipsAndInfo: [],
    id: "teller-2",
    image: "teller"
  }
];

/* --- js/data/missions/sir-b/the-deposit.js --- */
window.MISSIONS_SIR_B_THE_DEPOSIT = [
  {
    title: "The Deposit",
    missionType: "Sir. B",
    difficulty: "EASY",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Petty theft isn't glamorous, but every master thief starts small. I'd rather be a thief than a slave with a white collar, wouldn't you? Hit 4 gas stations around Oasis. They keep their money in a safe in the back. Just dust for prints and crack the combo lock.",
    howToComplete: "Rob 4 Gas Station Safes.",
    rewards: ["150 Syndicate XP", "$5,000"],
    tipsAndInfo: [],
    id: "the-deposit",
    image: "the-deposit"
  }
];

/* --- js/data/missions/sir-b/the-estate.js --- */
window.MISSIONS_SIR_B_THE_ESTATE = [
  {
    title: "The Estate",
    missionType: "Sir. B",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "I need you to establish a new Syndicate safehouse. Somewhere nicer than this: somewhere low heat, where we can broker more deals.",
    howToComplete: "Purchase the Modern Brickstone house.",
    rewards: ["1,100 Syndicate XP", "$100,000"],
    tipsAndInfo: [],
    id: "the-estate",
    image: "the-estate"
  }
];

/* --- js/data/missions/sir-b/the-files.js --- */
window.MISSIONS_SIR_B_THE_FILES = [
  {
    title: "The Files",
    missionType: "Sir. B",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "The government, the military - they've all been paid off. There's a black corporation conducting dangerous experiments: apparently they're who is responsible for the mysterious Anomaly. Infiltrate the Military Base and recover any documents you find on this. We need to figure out what's going on.",
    howToComplete: "Find 3 Secret Files at the Military Base and bring them to Sir B.",
    rewards: ["450 Syndicate XP", "$7,500"],
    tipsAndInfo: [],
    id: "the-files",
    image: "the-files"
  }
];

/* --- js/data/missions/sir-b/the-heaviest-bag.js --- */
window.MISSIONS_SIR_B_THE_HEAVIEST_BAG = [
  {
    title: "The Heaviest Bag",
    missionType: "Sir. B",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Money doesn't buy happiness - it buys freedom. Fill your loot bag to the brim - $500,000 worth.",
    howToComplete: "Get a bag with a total value of $500,000.",
    rewards: ["2,200 Syndicate XP", "$100,000"],
    tipsAndInfo: [],
    id: "the-heaviest-bag",
    image: "the-heaviest-bag"
  }
];

/* --- js/data/missions/sir-b/timepiece.js --- */
window.MISSIONS_SIR_B_TIMEPIECE = [
  {
    title: "Timepiece",
    missionType: "Sir. B",
    difficulty: "EASY",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Ripping off rich people is the easiest way to make money in the crime game. There's this rich banking corporate type - Buck Moneymaker. He goes around flashing that watch of his, a priceless timepiece. I want you to steal it from him. Check his office in the bank and bring it to me.",
    howToComplete: "Locate Buck's Office in the bank, steal the Priceless Watch, and return it to Sir B.",
    rewards: ["100 Syndicate XP", "$3,000"],
    tipsAndInfo: [],
    id: "timepiece",
    image: "timepiece"
  }
];

/* --- js/data/missions/sir-b/upgrade.js --- */
window.MISSIONS_SIR_B_UPGRADE = [
  {
    title: "Upgrade - Part 1",
    missionType: "Sir. B",
    difficulty: "EASY",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "I have a client that wants to buy tech, but only in bulk. All or nothing. Sell me a bag containing 2 PearBooks, 2 PearPads, and 2 Flash Drives.",
    howToComplete: "Sell a bag containing 2 PearBooks, 2 PearPads, and 2 Flash Drives to Sir B.",
    rewards: ["400 Syndicate XP", "$6,000"],
    tipsAndInfo: [],
    id: "upgrade",
    image: "upgrade"
  },
  {
    title: "Upgrade - Part 2",
    missionType: "Sir. B",
    difficulty: "EASY",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "I have a client that wants to buy tech, but only in bulk. All or nothing. Sell me a bag containing 2 GoldPads, 1 HDD, 1 PSU, and 1 GPU.",
    howToComplete: "Sell a bag containing 2 GoldPads, 1 HDD, 1 PSU, and 1 GPU to Sir B.",
    rewards: ["700 Syndicate XP", "$10,000"],
    tipsAndInfo: [],
    id: "upgrade-2",
    image: "upgrade"
  },
  {
    title: "Upgrade - Part 3",
    missionType: "Sir. B",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "I have a client that wants to buy tech, but only in bulk. All or nothing. Sell me a bag containing 2 GoldBooks, 2 GoldPhones, 1 GoldPods, and 1 Bitcoin",
    howToComplete: "Sell a bag containing 2 GoldBooks, 2 GoldPhones, 1 GoldPods, and 1 Bitcoin to Sir B.",
    rewards: ["1,000 Syndicate XP", "$20,000"],
    tipsAndInfo: [],
    id: "upgrade-3",
    image: "upgrade"
  }
];

/* --- js/data/missions/sir-b/wargames.js --- */
window.MISSIONS_SIR_B_WARGAMES = [
  {
    title: "WarGames - Part 1",
    missionType: "Sir. B",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "The Syndicate is gearing up for a raid on Fort Emberreach. We're going to need everyone we can get for this operation. Break into the base, plunder their weapons, and kill everyone you see.",
    howToComplete: "Hack 1 Secure Crate, Open 10 Military Chests, and Get 10 kills at Military.",
    rewards: ["700 Syndicate XP", "$10,000"],
    tipsAndInfo: [],
    id: "wargames",
    image: "wargames"
  },
  {
    title: "WarGames - Part 2",
    missionType: "Sir. B",
    difficulty: "MEDIUM",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "Fort Emberreach is at the heart of the entire government operation. Raze the base. This raid will be a bullet straight through their hearts.",
    howToComplete: "Hack 5 Secure Crate, Open 15 Military Chests, and Get 20 kills at Military.",
    rewards: ["1,500 Syndicate XP", "$50,000"],
    tipsAndInfo: [],
    id: "wargames-2",
    image: "wargames"
  }
];

/* --- js/data/missions/sir-b/weapons-cache.js --- */
window.MISSIONS_SIR_B_WEAPONS_CACHE = [
  {
    title: "Weapons Cache - Part 1",
    missionType: "Sir. B",
    difficulty: "EASY",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "The Syndicate has hidden various weapons caches around the Oasis, but we've lost track of some of them. If you can locate them, I'll be in your debt.",
    howToComplete: "Locate the Glock 18c, AK 47, and Benelli M1014 hidden caches.",
    rewards: ["300 Syndicate XP", "$5,000"],
    tipsAndInfo: [],
    id: "weapons-cache",
    image: "weapons-cache"
  },
  {
    title: "Weapons Cache - Part 2",
    missionType: "Sir. B",
    difficulty: "EASY",
    location: "Criminal Outpost – Talk to Sir. B",
    description: "The Syndicate has hidden various weapons caches around the Oasis, but we've lost track of some of them. If you can locate them, I'll be in your debt.",
    howToComplete: "Locate the AUG A1, Locate the AWM, and Locate the RPG-7.",
    rewards: ["500 Syndicate XP", "$10,000"],
    tipsAndInfo: [],
    id: "weapons-cache-2",
    image: "weapons-cache"
  }
];

/* --- js/data/npcs/bert.js --- */
window.NPC_BERT = [
  { name: "Bert", team: "POLICE", location: "Oasis City Police Station", description: "Officer recruiting undercover agents from criminal ranks via the Loyalty Test mission." }
];

/* --- js/data/npcs/cody.js --- */
window.NPC_CODY = [
  { name: "Cody", team: "NEUTRAL", location: "Bayview Motors", description: "The owner of Bayview Motors, offering car sales and custom modifications." }
];

/* --- js/data/npcs/dan.js --- */
window.NPC_DAN = [
  { name: "Dan", team: "NEUTRAL", location: "Dans Diner", description: "Diner owner facing meat shortages. Seeks alternative supplies through the Forbidden Meat mission." }
];

/* --- js/data/npcs/davy.js --- */
window.NPC_DAVY = [
  { name: "Davy", team: "NEUTRAL", location: "Davis Heliport", description: "The owner of Davis Heliport, offering helicopters and other flying vehicles for sale." }
];

/* --- js/data/npcs/erik.js --- */
window.NPC_ERIK = [
  { name: "Erik", team: "CRIMINAL", location: "Syndicate Headquarters", description: "Arms dealer specializing in guns, ammo, and modifications. Offers Artisan missions for testing gun mods." }
];

/* --- js/data/npcs/justin.js --- */
window.NPC_JUSTIN = [
  { name: "Justin", team: "NEUTRAL", location: "Lock n' Load Armory", description: "Owner of Lock n’ Load Armory, specializing in the sale and modification of weapons." }
];

/* --- js/data/npcs/ofy.js --- */
window.NPC_OFY = [
  { name: "Ofy", team: "CRIMINAL", location: "Ofy's Value Pawn", description: "Ofy is the main person to sell your hard-earned (stolen) loot to. He gives you cash instantly, but at a lower price than Sir B." }
];

/* --- js/data/npcs/rod.js --- */
window.NPC_ROD = [
  {
    name: "Rod",
    team: "CRIMINAL",
    location: "Oasis City Port",
    description: "The current manager of Oasis City Port, specializing in overseas trading. You can sell guns to him for 35% of their rebuy price, get information about loot crates, and buy vault crackers from him.",
    dialogue: { "[Browser Shop]": [{ dialogue: "Buy Vault Cracker [$10,000]" }], "Any valuable crates today? [$200]": [{ dialogue: "There's a weird crate that hardly weighs anything [2 Bitcoin]" }, { dialogue: "There's a strange order on the manifest. It looks to be from the government [2 Secret Files and Flash Drive]" }, { dialogue: "There's a shipment of diamonds on the manifest today [2 Diamonds]" }, { dialogue: "Some illicit cargo came in today [1 Money Printer]" }, { dialogue: "Big shipment of gems just came in [4 Gems Total (Diamonds, Amethyst, Emeralds, Rubies, Sapphires)]" }, { dialogue: "An order from the bank came in - big cash shipment [+10K Cash]" }, { dialogue: "Saw an order from Oasis Jewelry [5 Jewelry Total (Rollie, Amethyst/Diamond/Emerald/Ruby/Sapphire Rings, Pearl Necklace, Gold Chain)]" }, { dialogue: "There's an order here for some expensive tech parts [PearPods, HDDs, PearWatches, PSU, GPU]" }, { dialogue: "There's some real heavy weapons [AWM, RPG, M60, M4A1]" }, { dialogue: "I saw a shipment of some military-grade weapons [AWM, ARX, SPAS, RPG, AK47]" }, { dialogue: "Looks like a shipment of gold pear tech [2 Goldbooks, 2 Goldphones, 2 Gold Pods, 2 Gold Watches]" }], "I want to sell a gun": [{ dialogue: "You need to equip a gun first" }, { dialogue: "I can get you $[Cash] for your [Gun Name]" }], "Who are you?": [{ dialogue: "I am the foreman here. This is my operation. Everything that comes in and out of this city comes through me first" }], Nevermind: [{ dialogue: "Back to work [Exit Dialogue]" }] }
  }
];

/* --- js/data/npcs/sir-b.js --- */
window.NPC_SIRB = [
  {
    name: "Sir.B",
    team: "CRIMINAL",
    location: "Syndicate Headquarters",
    description: "Syndicate leader directing operations against law enforcement and specializing in black market dealing.",
    dialogue: { "[Join/Leave The Syndicate]": [{ dialogue: "We've been expecting you Username [joining]" }, { dialogue: "So it shall be [leaving]" }], "[See Missions]": [{ dialogue: "See available missions" }], "I'd like to sell my loot": [{ dialogue: "You don't have anything to sell right now" }, { dialogue: "For everything, I can get you $[Cash]. It'll take me 4 hours to smuggle and resell things. After that, you'll get paid" }], Nevermind: [{ dialogue: "See you again [Exit Dialogue]" }] }
  }
];

/* --- js/data/npcs/softy.js --- */
window.NPC_SOFTY = [
  { name: "Softy", team: "NEUTRAL", location: "Crystal Club & Resort", description: "Crystal Club & Resort employee currently assigned to the Daily Wheel Spin, available after 15 minutes of playtime." }
];

/* --- js/data/promo-codes/active.js --- */
window.PROMO_CODES_ACTIVE = [
  { code: "MILITARY", reward: "x2 Basic Vehicle Crates", active: true, isNew: true },
  { code: "DEVV", reward: "$10,000 Cash", active: true },
  { code: "UZI", reward: "Uzi Weapon", active: true },
  { code: "WANTED", reward: "$10,000 Cash", active: true },
  { code: "BOOM", reward: "10 C4", active: true },
  { code: "FRAG", reward: "Frag Grenade", active: true }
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
  { code: "ZORVELLO", reward: "Zorvello Chair Furniture", active: false },
  { code: "EASTER", reward: "Egg Display Furniture", active: false },
  { code: "ADMINABUSE", reward: "Sir. B's Car Cowboy Hat", active: false },
  { code: "USA250", reward: "2026 Firework Wrap", active: false },
  { code: "FIREWORKS", reward: "10x Fireworks", active: false },
  { code: "PITY", reward: "x2 Basic Vehicle Crates", active: false },
  { code: "SAWNOFF", reward: "Sawn Off Shotgun and 2x Basic Vehicle Crates", active: false },
  { code: "POLICE", reward: "x2 Basic Vehicle Crates", active: false },
  { code: "EVIDENCE", reward: "x2 Basic Vehicle Crates", active: false }
];

/* --- js/data/store/bag-boosts.js --- */
window.STORE_BAG_BOOSTS = [
  { name: " +30 Bag Boost: 12 Hours", description: "Increases your bag capacity by 30 for 12 hours. [Time goes down even when not in-game]", robuxPrice: 1249 },
  { name: " +20 Bag Boost: 12 Hours", description: "Increases your bag capacity by 20 for 12 hours. [Time goes down even when not in-game]", robuxPrice: 875 },
  { name: "+15 Bag Boost: 12 Hours", description: "Increases your bag capacity by 15 for 12 hours. [Time goes down even when not in-game]", robuxPrice: 499 },
  { name: "+5 Bag Boost: 12 Hours", description: "Increases your bag capacity by 5 for 12 hours. [Time goes down even when not in-game]", robuxPrice: 125 },
  { name: "+10 Bag Boost: 12 Hours", description: "Increases your bag capacity by 10 for 12 hours. [Time goes down even when not in-game]", robuxPrice: 25 }
];

/* --- js/data/store/cash.js --- */
window.STORE_CASH = [
  { name: "Get 5,000,000 Cash", description: "Instantly adds 5,000,000 cash to your account.", robuxPrice: 4565 },
  { name: "Get 2,500,000 Cash", description: "Instantly adds 2,500,000 cash to your account.", robuxPrice: 2499 },
  { name: "Get 1,000,000 Cash", description: "Instantly adds 1,000,000 cash to your account.", robuxPrice: 1125 },
  { name: "Get 400,000 Cash", description: "Instantly adds 400,000 cash to your account.", robuxPrice: 475 },
  { name: "Get 100,000 Cash", description: "Instantly adds 200,000 cash to your account.", robuxPrice: 125 }
];

/* --- js/data/store/money-printers.js --- */
window.STORE_MONEY_PRINTERS = [
  { name: "Daily Printer", description: "Gives you one Money Printer at 50% of the price.", robuxPrice: 45 },
  { name: "x11 Money Printers", description: "Gives x11 Money Printers and an extra 2 for first purchase.", robuxPrice: 845 },
  { name: "Money Printer", description: "Gives x1 Money Printer.", robuxPrice: 95 }
];

/* --- js/data/store/other.js --- */
window.STORE_OTHER = [
  { name: "Restore Daily Login Streak", description: "Restores your daily login streak.", robuxPrice: 65 },
  { name: "Restore Lost Items", description: "Restores items lost after death.", robuxPrice: 25 },
  { name: "x10 Basic Vehicle Crate", description: "Gives 10 Tier 1 Vehicle Crates", robuxPrice: 250 },
  { name: "x50 Basic Vehicle Crate", description: "Gives 50 Tier 1 Vehicle Crates", robuxPrice: 1065 },
  { name: "x200 Basic Vehicle Crate", description: "Gives 200 Tier 1 Vehicle Crates", robuxPrice: 3939 },
  { name: "x10 Premium Vehicle Crate", description: "Gives 10 Tier 2 Vehicle Crates", robuxPrice: 1065 },
  { name: "x50 Premium Vehicle Crate", description: "Gives 50 Tier 2 Vehicle Crates", robuxPrice: 4375 },
  { name: "x200 Premium Vehicle Crate", description: "Gives 200 Tier 2 Vehicle Crates", robuxPrice: 13749 }
];

/* --- js/data/store/packs.js --- */
window.STORE_PACKS = [
  { name: "Starter Pack", description: "Starter bundle containing Model 870 Contract, C4 Contract, 100k Cash and the Beam Car", robuxPrice: 20 },
  { name: "Zoro + Zorvello", description: "Unlocks the Zoro & Zorvello car.", robuxPrice: 3125 },
  { name: "Weapon Pack", description: "A bundle of weapons containing the RPG, Benelli M1014, UMP 45 and Uzi.", robuxPrice: 115 },
  { name: "Mini-Vec Pack", description: "Includes the Mini Bird helicopter and Kriss Vector.", robuxPrice: 815 },
  { name: "Vanguard Pack", description: "Includes the Vanguard car, SPAS-12 and x3 Money Printers", robuxPrice: 1249 }
];

/* --- js/data/valuables/4th-of-july.js --- */
window.VALUABLES_4TH_OF_JULY = [
  { name: "USA Flag", rarity: "4TH_OF_JULY", price: 10000, priceNonContract: false, weight: 2, commonLocation: "4th of July Event", description: "" }
];

/* --- js/data/valuables/christmas.js --- */
window.VALUABLES_CHRISTMAS = [
  {
    name: "Green Ornament",
    rarity: "CHRISTMAS",
    price: 50,
    priceNonContract: false,
    weight: 1,
    commonLocation: "Small Presents",
    sellRewards: [{ currency: "Snowflakes", amount: 50 }],
    description: ""
  },
  {
    name: "Blue Ornament",
    rarity: "CHRISTMAS",
    price: 75,
    priceNonContract: false,
    weight: 1,
    commonLocation: "Small Presents",
    sellRewards: [{ currency: "Snowflakes", amount: 75 }],
    description: ""
  },
  {
    name: "Red Ornament",
    rarity: "CHRISTMAS",
    price: 100,
    priceNonContract: false,
    weight: 1,
    commonLocation: "Small Presents",
    sellRewards: [{ currency: "Snowflakes", amount: 100 }],
    description: ""
  },
  {
    name: "Striped Ornament",
    rarity: "CHRISTMAS",
    price: 200,
    priceNonContract: false,
    weight: 1,
    commonLocation: "Small Presents",
    sellRewards: [{ currency: "Snowflakes", amount: 200 }],
    description: ""
  },
  {
    name: "Candy Cane",
    rarity: "CHRISTMAS",
    price: 555,
    priceNonContract: false,
    weight: 2,
    commonLocation: "Huge Presents",
    sellRewards: [{ currency: "Snowflakes", amount: 666 }],
    description: ""
  },
  {
    name: "Blue Candy Cane",
    rarity: "CHRISTMAS",
    price: 777,
    priceNonContract: false,
    weight: 2,
    commonLocation: "Huge Presents",
    sellRewards: [{ currency: "Snowflakes", amount: 888 }],
    description: ""
  },
  {
    name: "Fruit Cake",
    rarity: "CHRISTMAS",
    price: 300,
    priceNonContract: false,
    weight: 4,
    commonLocation: "Small Presents",
    sellRewards: [{ currency: "Snowflakes", amount: 200 }],
    description: ""
  },
  {
    name: "Holiday Bell",
    rarity: "CHRISTMAS",
    price: 250,
    priceNonContract: false,
    weight: 4,
    commonLocation: "Small Presents",
    sellRewards: [{ currency: "Snowflakes", amount: 300 }],
    description: ""
  },
  {
    name: "Peppermint Bark",
    rarity: "CHRISTMAS",
    price: 50,
    priceNonContract: false,
    weight: 1,
    commonLocation: "Small Presents",
    sellRewards: [{ currency: "Snowflakes", amount: 75 }],
    description: ""
  },
  {
    name: "Wreath",
    rarity: "CHRISTMAS",
    price: 200,
    priceNonContract: false,
    weight: 3,
    commonLocation: "Small Presents",
    sellRewards: [{ currency: "Snowflakes", amount: 125 }],
    description: ""
  },
  {
    name: "Gold Ornament",
    rarity: "CHRISTMAS",
    price: 1000,
    priceNonContract: false,
    weight: 1,
    commonLocation: "Huge Presents",
    sellRewards: [{ currency: "Snowflakes", amount: 1995 }],
    description: ""
  },
  {
    name: "Nutcracker",
    rarity: "CHRISTMAS",
    price: 1892,
    priceNonContract: false,
    weight: 3,
    commonLocation: "Huge Presents",
    sellRewards: [{ currency: "Snowflakes", amount: 2440 }],
    description: ""
  },
  { name: "Snowglobe", rarity: "CHRISTMAS", price: 8888, priceNonContract: false, weight: 6, commonLocation: "Huge Presents", description: "" },
  {
    name: "White Ornament",
    rarity: "CHRISTMAS",
    price: 8000,
    priceNonContract: false,
    weight: 1,
    commonLocation: "Huge Presents",
    sellRewards: [{ currency: "Snowflakes", amount: 15625 }],
    description: ""
  },
  {
    name: "Menorah",
    rarity: "CHRISTMAS",
    price: 1358,
    priceNonContract: false,
    weight: 8,
    commonLocation: "Huge Presents",
    sellRewards: [{ currency: "Snowflakes", amount: 3547 }],
    description: ""
  },
  {
    name: "Mistletoe",
    rarity: "CHRISTMAS",
    price: 25252,
    priceNonContract: false,
    weight: 2,
    commonLocation: "Huge Presents",
    sellRewards: [{ currency: "Snowflakes", amount: 67757 }],
    description: ""
  },
  {
    name: "Tree Topper",
    rarity: "CHRISTMAS",
    price: 5417,
    priceNonContract: false,
    weight: 6,
    commonLocation: "Huge Presents",
    sellRewards: [{ currency: "Snowflakes", amount: 7315 }],
    description: ""
  }
];

/* --- js/data/valuables/easter.js --- */
window.VALUABLES_EASTER = [
  { name: "Planetary Egg", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "Hidden within the Orrery Observatory (requires 1 Diamond)", description: "" },
  { name: "Pear Egg", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "Found inside the Pear Store", description: "" },
  { name: "Soldier Egg", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "Tucked inside hackable crates at Fort Emberreach", description: "" },
  { name: "Waterfall Egg", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "Hidden behind the waterfall near Frostpire Mountain", description: "" },
  { name: "Secure Egg", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "A rare find discovered within safes", description: "" },
  { name: "Void Egg", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "Recovered from the Anomaly at Frostpire Mountain", description: "" },
  { name: "Cargo Egg", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "Stashed inside shipping boxes at the Docks", description: "" },
  { name: "Golden Egg", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "Locked within the Oasis Bank vault", description: "" },
  { name: "Crypto Egg", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "Earned by successfully selling a Bitcoin", description: "" },
  { name: "Amethyst Egg", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "Locked within the Oasis Bank vault", description: "" },
  { name: "Parachute Egg", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "Recovering from falling Airdrop crates", description: "" },
  { name: "Carnival Egg", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "At the top of the Ferris Wheel near the Jewelry Store", description: "" },
  { name: "Diamond Egg", rarity: "EASTER", category: "Easter", price: 8888, priceNonContract: false, weight: 1, commonLocation: "Secured within the Oasis City Jewelry Store", description: "" },
  { name: "Big Red Egg", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 20, commonLocation: "Resting atop the bridge near the Police Station", description: "" },
  { name: "Prisoner Egg", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "Locked inside a jail cell at the Police Station", description: "" },
  { name: "Construction Egg", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "Perched on the construction crane near Oasis Bank", description: "" },
  { name: "Glass Egg", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "Displayed inside Ofy's Value Pawn", description: "" },
  { name: "Syndicate Egg", rarity: "EASTER", category: "Easter", price: 0, priceNonContract: false, weight: 1, commonLocation: "Granted upon completing the Syndicegg Mission", description: "" }
];

/* --- js/data/valuables/electronics.js --- */
window.VALUABLES_ELECTRONICS = [
  { name: "PearWatch", rarity: "COMMON", category: "Electronics", price: 200, weight: 2, commonLocation: "Pear Store", description: "" },
  { name: "PearPods", rarity: "COMMON", category: "Electronics", price: 300, weight: 3, commonLocation: "Pear Store", description: "" },
  { name: "HDD", rarity: "COMMON", category: "Electronics", price: 400, weight: 2, commonLocation: "Computers", description: "" },
  { name: "PearPhone", rarity: "COMMON", category: "Electronics", price: 400, weight: 2, commonLocation: "Pear Store", description: "" },
  { name: "GoldWatch", rarity: "UNCOMMON", category: "Electronics", price: 400, weight: 2, commonLocation: "Pear Store", description: "" },
  { name: "PearPad", rarity: "COMMON", category: "Electronics", price: 500, weight: 3, commonLocation: "Pear Store", description: "" },
  { name: "GoldPods", rarity: "UNCOMMON", category: "Electronics", price: 600, weight: 3, commonLocation: "Pear Store", description: "" },
  { name: "GoldPhone", rarity: "COMMON", category: "Electronics", price: 700, weight: 2, commonLocation: "Pear Store", description: "" },
  { name: "PSU", rarity: "COMMON", category: "Electronics", price: 800, weight: 6, commonLocation: "Computers", description: "" },
  { name: "GoldPad", rarity: "EPIC", category: "Electronics", price: 900, weight: 3, commonLocation: "Pear Store", description: "" },
  { name: "PearBook", rarity: "UNCOMMON", category: "Electronics", price: 1000, weight: 6, commonLocation: "Pear Store", description: "" },
  { name: "Flash Drive", rarity: "RARE", category: "Electronics", price: 1200, weight: 7, commonLocation: "Computers", description: "" },
  { name: "GoldBook", rarity: "EPIC", category: "Electronics", price: 1500, weight: 6, commonLocation: "Pear Store", description: "" },
  { name: "GPU", rarity: "EPIC", category: "Electronics", price: 9001, weight: 6, commonLocation: "Computers", description: "" }
];

/* --- js/data/valuables/gems.js --- */
window.VALUABLES_GEMS = [
  { name: "Silver Bar", rarity: "COMMON", category: "Gems", price: 250, weight: 2, commonLocation: "Bank of Oasis", description: "" },
  { name: "Gold Bar", rarity: "UNCOMMON", category: "Gems", price: 400, weight: 2, commonLocation: "Bank of Oasis", description: "" },
  { name: "Sapphire", rarity: "EPIC", category: "Gems", price: 2500, weight: 4, commonLocation: "Bank of Oasis", description: "" },
  { name: "Ruby", rarity: "EPIC", category: "Gems", price: 10000, weight: 4, commonLocation: "Bank of Oasis", description: "" },
  { name: "Gold Brick", rarity: "EPIC", category: "Gems", price: 1400, weight: 3, commonLocation: null, description: "" },
  { name: "Gold Bricks", rarity: "LEGENDARY", category: "Gems", price: 2400, weight: 6, commonLocation: null, description: "" },
  { name: "Emerald", rarity: "MYTHIC", category: "Gems", price: 25000, weight: 4, commonLocation: "Bank of Oasis", description: "" },
  { name: "Amethyst", rarity: "MYTHIC", category: "Gems", price: 30000, weight: 4, commonLocation: "Bank of Oasis", description: "" },
  { name: "Diamond", rarity: "LEGENDARY", category: "Gems", price: 50000, weight: 4, commonLocation: "Oasis City Jewelry", description: "" }
];

/* --- js/data/valuables/halloween.js --- */
window.VALUABLES_HALLOWEEN = [
  {
    name: "Ritual Skull Halloween",
    rarity: "HALLOWEEN",
    category: "Halloween",
    price: 1666,
    priceNonContract: false,
    weight: 5,
    commonLocation: "Obtained after defeating the boss during the Halloween event",
    sellRewards: [{ currency: "Bones", amount: 6666 }],
    description: ""
  },
  {
    name: "Mutant Arm",
    rarity: "HALLOWEEN",
    category: "Halloween",
    price: 75,
    priceNonContract: false,
    weight: 4,
    commonLocation: "Kill normal mutants",
    sellRewards: [{ currency: "Bones", amount: 250 }],
    description: ""
  },
  {
    name: "Mutant Head",
    rarity: "HALLOWEEN",
    category: "Halloween",
    price: 100,
    priceNonContract: false,
    weight: 2,
    commonLocation: "Kill normal mutants",
    sellRewards: [{ currency: "Bones", amount: 350 }],
    description: ""
  },
  {
    name: "Soldier Arm",
    rarity: "HALLOWEEN",
    category: "Halloween",
    price: 150,
    priceNonContract: false,
    weight: 4,
    commonLocation: "Kill soldier mutants",
    sellRewards: [{ currency: "Bones", amount: 260 }],
    description: ""
  },
  {
    name: "Soldier Head",
    rarity: "HALLOWEEN",
    category: "Halloween",
    price: 350,
    priceNonContract: false,
    weight: 2,
    commonLocation: "Kill soldier mutants",
    sellRewards: [{ currency: "Bones", amount: 777 }],
    description: ""
  },
  {
    name: "Hunter Arm",
    rarity: "HALLOWEEN",
    category: "Halloween",
    price: 100,
    priceNonContract: false,
    weight: 4,
    commonLocation: "Kill hunter mutants",
    sellRewards: [{ currency: "Bones", amount: 312 }],
    description: ""
  },
  {
    name: "Hunter Head",
    rarity: "HALLOWEEN",
    category: "Halloween",
    price: 250,
    priceNonContract: false,
    weight: 2,
    commonLocation: "Kill hunter mutants",
    sellRewards: [{ currency: "Bones", amount: 666 }],
    description: ""
  },
  {
    name: "Blazing Arm",
    rarity: "HALLOWEEN",
    category: "Halloween",
    price: 350,
    priceNonContract: false,
    weight: 5,
    commonLocation: "Kill blazing mutants",
    sellRewards: [{ currency: "Bones", amount: 900 }],
    description: ""
  },
  {
    name: "Blazing Head",
    rarity: "HALLOWEEN",
    category: "Halloween",
    price: 900,
    priceNonContract: false,
    weight: 3,
    commonLocation: "Kill blazing mutants",
    sellRewards: [{ currency: "Bones", amount: 2500 }],
    description: ""
  },
  {
    name: "Radioactive Arm",
    rarity: "HALLOWEEN",
    category: "Halloween",
    price: 400,
    priceNonContract: false,
    weight: 5,
    commonLocation: "Kill radioactive mutants",
    sellRewards: [{ currency: "Bones", amount: 2400 }],
    description: ""
  },
  {
    name: "Radioactive Head",
    rarity: "HALLOWEEN",
    category: "Halloween",
    price: 750,
    priceNonContract: false,
    weight: 4,
    commonLocation: "Kill radioactive mutants",
    sellRewards: [{ currency: "Bones", amount: 3000 }],
    description: ""
  },
  {
    name: "Bloater Arm",
    rarity: "HALLOWEEN",
    category: "Halloween",
    price: 500,
    priceNonContract: false,
    weight: 6,
    commonLocation: "Kill bloater mutants",
    sellRewards: [{ currency: "Bones", amount: 800 }],
    description: ""
  },
  {
    name: "Bloater Head",
    rarity: "HALLOWEEN",
    category: "Halloween",
    price: 750,
    priceNonContract: false,
    weight: 5,
    commonLocation: "Kill bloater mutants",
    sellRewards: [{ currency: "Bones", amount: 2080 }],
    description: ""
  },
  {
    name: "Screamer Arm",
    rarity: "HALLOWEEN",
    category: "Halloween",
    price: 250,
    priceNonContract: false,
    weight: 5,
    commonLocation: "Kill screamer mutants",
    sellRewards: [{ currency: "Bones", amount: 666 }],
    description: ""
  },
  {
    name: "Screamer Head",
    rarity: "HALLOWEEN",
    category: "Halloween",
    price: 500,
    priceNonContract: false,
    weight: 3,
    commonLocation: "Kill screamer mutants",
    sellRewards: [{ currency: "Bones", amount: 1560 }],
    description: ""
  },
  {
    name: "Nuclear Arm",
    rarity: "HALLOWEEN",
    category: "Halloween",
    price: 1200,
    priceNonContract: false,
    weight: 6,
    commonLocation: "Kill nuclear mutants",
    sellRewards: [{ currency: "Bones", amount: 5000 }],
    description: ""
  },
  {
    name: "Nuclear Head",
    rarity: "HALLOWEEN",
    category: "Halloween",
    price: 2000,
    priceNonContract: false,
    weight: 4,
    commonLocation: "Kill normal mutants",
    sellRewards: [{ currency: "Bones", amount: 10320 }],
    description: ""
  },
  {
    name: "Plasma Arm",
    rarity: "HALLOWEEN",
    category: "Halloween",
    price: 1250,
    priceNonContract: false,
    weight: 5,
    commonLocation: "Kill plasma mutants",
    sellRewards: [{ currency: "Bones", amount: 3500 }],
    description: ""
  },
  {
    name: "Plasma Head",
    rarity: "HALLOWEEN",
    category: "Halloween",
    price: 2500,
    priceNonContract: false,
    weight: 3,
    commonLocation: "Kill plasma mutants",
    sellRewards: [{ currency: "Bones", amount: 10320 }],
    description: ""
  },
  {
    name: "Jack O Lantern",
    rarity: "HALLOWEEN",
    category: "Halloween",
    price: 6666,
    priceNonContract: false,
    weight: 6,
    commonLocation: "Kill jack o lantern mutants",
    sellRewards: [{ currency: "Bones", amount: 8332 }],
    description: ""
  },
  {
    name: "Crypt Keeper Arm",
    rarity: "HALLOWEEN",
    category: "Halloween",
    price: 3000,
    priceNonContract: false,
    weight: 15,
    commonLocation: "Kill the crypt keeper",
    sellRewards: [{ currency: "Bones", amount: 10800 }],
    description: ""
  },
  {
    name: "Crypt Keeper Head",
    rarity: "HALLOWEEN",
    category: "Halloween",
    price: 10000,
    priceNonContract: false,
    weight: 10,
    commonLocation: "Kill the crypt keeper",
    sellRewards: [{ currency: "Bones", amount: 31200 }],
    description: ""
  },
  {
    name: "Streamer Head",
    rarity: "HALLOWEEN",
    category: "Halloween",
    price: 13337,
    priceNonContract: false,
    weight: 4,
    commonLocation: "Kill streamer mutants",
    sellRewards: [{ currency: "Bones", amount: 13337 }],
    description: ""
  }
];

/* --- js/data/valuables/jewelry.js --- */
window.VALUABLES_JEWELRY = [
  { name: "Silver Ring", rarity: "COMMON", category: "Jewelry", price: 100, weight: 1, commonLocation: "Oasis City Jewelry", description: "" },
  { name: "Gold Ring", rarity: "UNCOMMON", category: "Jewelry", price: 200, weight: 1, commonLocation: "Oasis City Jewelry", description: "" },
  { name: "Sapphire Ring", rarity: "UNCOMMON", category: "Jewelry", price: 300, weight: 1, commonLocation: "Oasis City Jewelry", description: "" },
  { name: "Silver Chain", rarity: "UNCOMMON", category: "Jewelry", price: 350, weight: 2, commonLocation: "Oasis City Jewelry", description: "" },
  { name: "Ruby Ring", rarity: "EPIC", category: "Jewelry", price: 500, weight: 1, commonLocation: "Oasis City Jewelry", description: "" },
  { name: "Gold Chain", rarity: "EPIC", category: "Jewelry", price: 800, weight: 2, commonLocation: "Oasis City Jewelry", description: "" },
  { name: "Emerald Ring", rarity: "EPIC", category: "Jewelry", price: 1500, weight: 2, commonLocation: "Oasis City Jewelry", description: "" },
  { name: "Pearl Necklace", rarity: "LEGENDARY", category: "Jewelry", price: 6666, weight: 2, commonLocation: "Oasis City Jewelry", description: "" },
  { name: "Amethyst Ring", rarity: "MYTHIC", category: "Jewelry", price: 20000, weight: 1, commonLocation: "Oasis City Jewelry", description: "" },
  { name: "Diamond Ring", rarity: "LEGENDARY", category: "Jewelry", price: 8000, weight: 1, commonLocation: "Oasis City Jewelry", description: "" },
  { name: "Rollie", rarity: "LEGENDARY", category: "Jewelry", price: 50000, weight: 2, commonLocation: "Oasis City Jewelry", description: "" }
];

/* --- js/data/valuables/military.js --- */
window.VALUABLES_MILITARY = [
  {
    name: "Vortex Admin Laptop",
    rarity: "EPIC",
    category: "Military",
    price: 2200,
    weight: 6,
    commonLocation: "Fort Emberreach",
    sellRewards: [{ currency: "Military XP", amount: 300 }],
    description: ""
  },
  {
    name: "Anomaly Detector",
    rarity: "EPIC",
    category: "Military",
    price: 500,
    weight: 7,
    commonLocation: "Fort Emberreach",
    sellRewards: [{ currency: "Military XP", amount: 50 }],
    description: ""
  },
  {
    name: "Anomaly Hazard Detector",
    rarity: "EPIC",
    category: "Military",
    price: 700,
    weight: 7,
    commonLocation: "Fort Emberreach",
    sellRewards: [{ currency: "Military XP", amount: 75 }],
    description: ""
  },
  {
    name: "Altered Fruit",
    rarity: "RARE",
    category: "Military",
    price: 800,
    weight: 2,
    commonLocation: "Fort Emberreach",
    sellRewards: [{ currency: "Military XP", amount: 60 }],
    description: ""
  },
  {
    name: "Comms Device",
    rarity: "RARE",
    category: "Military",
    price: 600,
    weight: 5,
    commonLocation: "Fort Emberreach",
    sellRewards: [{ currency: "Military XP", amount: 60 }],
    description: ""
  },
  {
    name: "Anti-Matter Capsule",
    rarity: "MYTHIC",
    category: "Military",
    price: 5555,
    weight: 10,
    commonLocation: "Fort Emberreach",
    sellRewards: [{ currency: "Military XP", amount: 555 }],
    description: ""
  },
  {
    name: "Cryo Coolant",
    rarity: "EPIC",
    category: "Military",
    price: 500,
    weight: 4,
    commonLocation: "Fort Emberreach",
    sellRewards: [{ currency: "Military XP", amount: 100 }],
    description: ""
  },
  {
    name: "Ice Crystal",
    rarity: "EPIC",
    category: "Military",
    price: 2000,
    weight: 4,
    commonLocation: "Fort Emberreach",
    sellRewards: [{ currency: "Military XP", amount: 200 }],
    description: ""
  },
  {
    name: "Military Laptop",
    rarity: "EPIC",
    category: "Military",
    price: 1500,
    weight: 6,
    commonLocation: "Fort Emberreach",
    sellRewards: [{ currency: "Military XP", amount: 250 }],
    description: ""
  },
  {
    name: "Mutant DNA",
    rarity: "MYTHIC",
    category: "Military",
    price: 6666,
    weight: 2,
    commonLocation: "Fort Emberreach",
    sellRewards: [{ currency: "Military XP", amount: 300 }],
    description: ""
  },
  {
    name: "Nuclear Briefcase",
    rarity: "MYTHIC",
    category: "Military",
    price: 3000,
    weight: 8,
    commonLocation: "Fort Emberreach",
    sellRewards: [{ currency: "Military XP", amount: 500 }],
    description: ""
  },
  {
    name: "Potent Fruit",
    rarity: "EPIC",
    category: "Military",
    price: 4000,
    weight: 2,
    commonLocation: "Fort Emberreach",
    sellRewards: [{ currency: "Military XP", amount: 200 }],
    description: ""
  },
  {
    name: "Radioactive Fruit",
    rarity: "RARE",
    category: "Military",
    price: 100,
    weight: 4,
    commonLocation: "Fort Emberreach",
    sellRewards: [{ currency: "Military XP", amount: 250 }],
    description: ""
  },
  {
    name: "Secret Files",
    rarity: "MYTHIC",
    category: "Military",
    price: 3000,
    weight: 2,
    commonLocation: "Fort Emberreach",
    sellRewards: [{ currency: "Military XP", amount: 300 }],
    description: ""
  },
  {
    name: "Vortex Project Files",
    rarity: "EPIC",
    category: "Military",
    price: 600,
    weight: 2,
    commonLocation: "Fort Emberreach",
    sellRewards: [{ currency: "Military XP", amount: 125 }],
    description: ""
  },
  {
    name: "Lab Recorder",
    rarity: "UNCOMMON",
    category: "Military",
    price: 400,
    weight: 3,
    commonLocation: "Fort Emberreach",
    sellRewards: [{ currency: "Military XP", amount: 30 }],
    description: ""
  },
  {
    name: "Shortwave Radio",
    rarity: "UNCOMMON",
    category: "Military",
    price: 300,
    weight: 4,
    commonLocation: "Fort Emberreach",
    sellRewards: [{ currency: "Military XP", amount: 50 }],
    description: ""
  },
  {
    name: "Satcom Radio",
    rarity: "EPIC",
    category: "Military",
    price: 900,
    weight: 4,
    commonLocation: "Fort Emberreach",
    sellRewards: [{ currency: "Military XP", amount: 150 }],
    description: ""
  },
  {
    name: "Geiger Counter",
    rarity: "RARE",
    category: "Military",
    price: 150,
    weight: 1,
    commonLocation: "Fort Emberreach",
    sellRewards: [{ currency: "Military XP", amount: 25 }],
    description: ""
  },
  {
    name: "Lab Report",
    rarity: "UNCOMMON",
    category: "Military",
    price: 100,
    weight: 2,
    commonLocation: "Fort Emberreach",
    sellRewards: [{ currency: "Military XP", amount: 40 }],
    description: ""
  },
  {
    name: "Uranium Capsule",
    rarity: "EPIC",
    category: "Military",
    price: 2000,
    weight: 5,
    commonLocation: "Fort Emberreach",
    sellRewards: [{ currency: "Military XP", amount: 200 }],
    description: ""
  },
  {
    name: "Vortex Admin Tapes",
    rarity: "EPIC",
    category: "Military",
    price: 700,
    weight: 3,
    commonLocation: "Fort Emberreach",
    sellRewards: [{ currency: "Military XP", amount: 100 }],
    description: ""
  },
  {
    name: "Subject DNA",
    rarity: "EPIC",
    category: "Military",
    price: 1000,
    weight: 2,
    commonLocation: "Fort Emberreach",
    sellRewards: [{ currency: "Military XP", amount: 200 }],
    description: ""
  },
  {
    name: "Warp Drive",
    rarity: "EPIC",
    category: "Military",
    price: 1300,
    weight: 6,
    commonLocation: "Fort Emberreach",
    sellRewards: [{ currency: "Military XP", amount: 120 }],
    description: ""
  },
  {
    name: "Ritual Skull",
    rarity: "EXOTIC",
    category: "Military",
    price: 66666,
    weight: 5,
    commonLocation: "Fort Emberreach",
    sellRewards: [{ currency: "Military XP", amount: 2500 }],
    description: ""
  },
  {
    name: "Void Gem",
    rarity: "EXOTIC",
    category: "Military",
    price: 100000,
    weight: 15,
    commonLocation: "Fort Emberreach",
    sellRewards: [{ currency: "Military XP", amount: 4000 }],
    description: ""
  },
  {
    name: "Anti-Matter Gem",
    rarity: "EXOTIC",
    category: "Military",
    price: 12666,
    weight: 10,
    commonLocation: "Fort Emberreach",
    sellRewards: [{ currency: "Military XP", amount: 777 }],
    description: ""
  },
  {
    name: "Telecrystal",
    rarity: "MYTHIC",
    category: "Military",
    price: 6161,
    weight: 4,
    commonLocation: "Fort Emberreach",
    sellRewards: [{ currency: "Military XP", amount: 350 }],
    description: ""
  },
  {
    name: "Void Fruit",
    rarity: "EXOTIC",
    category: "Military",
    price: 15000,
    weight: 6,
    commonLocation: "Fort Emberreach",
    sellRewards: [{ currency: "Military XP", amount: 1000 }],
    description: ""
  }
];

/* --- js/data/valuables/miscellaneous.js --- */
window.VALUABLES_MISCELLANEOUS = [
  { name: "Bank Cash Pile", rarity: "COMMON", category: "Miscellaneous", price: 200, weight: 0, commonLocation: "Bank of Oasis", description: "" },
  { name: "Military Cash Pile", rarity: "EPIC", category: "Miscellaneous", price: 2500, weight: 0, commonLocation: "Fort Emberreach", description: "" },
  { name: "Secret Files", rarity: "MYTHIC", category: "Miscellaneous", price: 2500, weight: 2, commonLocation: "Fort Emberreach", description: "" },
  { name: "Secret Files 2", rarity: "MYTHIC", category: "Miscellaneous", price: 2500, weight: 2, commonLocation: "Fort Emberreach", description: "", id: "secret-files-2", image: "secret-files-2" }
];

/* --- js/data/valuables/mission-items.js --- */
window.VALUABLES_MISSION_ITEMS = [
  { name: "Priceless Watch", rarity: "MISSION", category: "Mission Items", price: 0, weight: 1, commonLocation: "Buck Moneymaker's Office at Bank of Oasis", description: "" },
  { name: "Data Disk", rarity: "MISSION", category: "Mission Items", price: 0, weight: 1, commonLocation: "Crash Site at Snowy Mountain", description: "" }
];

/* --- js/data/valuables/shoes.js --- */
window.VALUABLES_SHOES = [
  { name: "Solid Gold Slides ", rarity: "LEGENDARY", category: "Shoes", price: 14000, weight: 2, commonLocation: "Shoe Locker Store", description: "" },
  { name: "Luxury Slides ", rarity: "EPIC", category: "Shoes", price: 1400, weight: 2, commonLocation: "Shoe Locker Store", description: "" },
  { name: "Future Sneakers", rarity: "EPIC", category: "Shoes", price: 900, weight: 4, commonLocation: "Shoe Locker Store", description: "" },
  { name: "Sky James Golds", rarity: "UNCOMMON", category: "Shoes", price: 600, weight: 4, commonLocation: "Shoe Locker Store", description: "" },
  { name: "Sky James Reds", rarity: "UNCOMMON", category: "Shoes", price: 400, weight: 4, commonLocation: "Shoe Locker Store", description: "" },
  { name: "Black Boots", rarity: "UNCOMMON", category: "Shoes", price: 80, weight: 4, commonLocation: "Shoe Locker Store", description: "" },
  { name: "Brown Boots", rarity: "UNCOMMON", category: "Shoes", price: 80, weight: 4, commonLocation: "Shoe Locker Store", description: "" },
  { name: "Cheap White Sneakers", rarity: "COMMON", category: "Shoes", price: 40, weight: 2, commonLocation: "Shoe Locker Store", description: "" },
  { name: "Cheap Black Sneakers", rarity: "COMMON", category: "Shoes", price: 40, weight: 2, commonLocation: "Shoe Locker Store", description: "" },
  { name: "Cheap Brown Sneakers", rarity: "COMMON", category: "Shoes", price: 40, weight: 2, commonLocation: "Shoe Locker Store", description: "" }
];

/* --- js/data/valuables/tech.js --- */
window.VALUABLES_TECH = [
  { name: "Bitcoin", rarity: "LEGENDARY", category: "Tech", price: 59000, weight: 1, commonLocation: "Computers", description: "" },
  { name: "TPU", rarity: "LEGENDARY", category: "Tech", price: 15000, weight: 4, commonLocation: "Tech Shack Store", description: "" },
  { name: "Cheap Laptop", rarity: "UNCOMMON", category: "Tech", price: 200, weight: 2, commonLocation: "Tech Shack Store", description: "" },
  { name: "CPU Fan", rarity: "COMMON", category: "Tech", price: 40, weight: 2, commonLocation: "Tech Shack Store", description: "" },
  { name: "Batteries", rarity: "COMMON", category: "Tech", price: 20, weight: 1, commonLocation: "Tech Shack Store", description: "" },
  { name: "Capacitors", rarity: "COMMON", category: "Tech", price: 30, weight: 1, commonLocation: "Tech Shack Store", description: "" },
  { name: "Wires", rarity: "COMMON", category: "Tech", price: 40, weight: 2, commonLocation: "Tech Shack Store", description: "" },
  { name: "RAM", rarity: "COMMON", category: "Tech", price: 100, weight: 1, commonLocation: "Tech Shack Store", description: "" }
];

/* --- js/data/vehicles/flying/crates/panther.js --- */
window.VEHICLE_PANTHER = [
  {
    name: "Panther",
    category: "Air",
    obtaining: "Vehicle Crates",
    description: "The Panther is a flying vehicle that is obtained from Vehicle Crates. It is a fast and maneuverable vehicle that is perfect for transportation and combat",
    type: "flying",
    contractPrice: "Un-Buyable",
    repairPrice: 0,
    repairPriceGarage: 0,
    requirement: "Get from Premium Vehicle Crates",
    stats: { vehicleType: "Rotor", seats: 6, topSpeed: 100, handling: 100, spoolTime: 4, Health: "800", armor: 2 }
  }
];

/* --- js/data/vehicles/flying/davis/maverick.js --- */
window.VEHICLE_MAVERICK = [
  {
    name: "Maverick",
    category: "Air",
    obtaining: "Davis' Heliport",
    description: "The Maverick is a fast and agile helicopter that is perfect for transportation and combat. It is a fan favorite among players for its speed and maneuverability",
    type: "flying",
    contractPrice: 8000000,
    repairPrice: 0,
    repairPriceGarage: 0,
    stats: { vehicleType: "Rotor", seats: 4, topSpeed: 76, handling: 62, spoolTime: 3.5, Health: "1000", armor: 2 }
  }
];

/* --- js/data/vehicles/flying/davis/mini-bird.js --- */
window.VEHICLE_MINI_BIRD = [
  {
    name: "Mini Bird",
    category: "Air",
    obtaining: "Davis' Heliport",
    description: "The Mini Bird is a fast and agile helicopter that is perfect for transportation and combat. It is mostly bought because it is the cheapest flying vehicle.",
    type: "flying",
    contractPrice: 1400000,
    repairPrice: 0,
    repairPriceGarage: 0,
    stats: { vehicleType: "Rotor", seats: 2, topSpeed: 37, handling: 23, spoolTime: 3, Health: "250", armor: 0 }
  }
];

/* --- js/data/vehicles/flying/davis/scout.js --- */
window.VEHICLE_SCOUT = [
  {
    name: "Scout",
    category: "Air",
    obtaining: "Davis' Heliport",
    description: "It is a fast and agile helicopter that is perfect for transportation and combat",
    type: "flying",
    contractPrice: 3200000,
    repairPrice: 0,
    repairPriceGarage: 0,
    stats: { vehicleType: "Rotor", seats: 4, topSpeed: 64, handling: 47, spoolTime: 5, Health: "400", armor: 1 }
  }
];

/* --- js/data/vehicles/flying/military/nighthawk.js --- */
window.VEHICLE_NIGHTHAWK = [
  {
    name: "Nighthawk",
    category: "Military",
    obtaining: "Davis' Heliport",
    description: "Very good for teams with its turret system",
    type: "flying",
    contractPrice: 10000000,
    repairPrice: 0,
    repairPriceGarage: 0,
    requirement: "Military LVL 40",
    stats: { vehicleType: "Rotor", seats: 4, topSpeed: 82, handling: 96, spoolTime: 4.5, Health: "1000", armor: 3 }
  }
];

/* --- js/data/vehicles/ground/badlands/rift.js --- */
window.VEHICLE_RIFT = [
  {
    name: "Rift",
    category: "Motorcycle",
    obtaining: "Randy's Motorshop",
    description: "The best and rarest motorcycle",
    type: "ground",
    contractPrice: "Un-Buyable",
    repairPrice: 7500,
    repairPriceGarage: 2250,
    requirement: "Get from Premium Vehicle Crates",
    stats: { vehicleType: "Super", seats: 2, topSpeed: 79, acceleration: 68, braking: 77, Health: "Body-250/Wheels-100", armor: 0 }
  }
];

/* --- js/data/vehicles/ground/badlands/road-hog.js --- */
window.VEHICLE_ROAD_HOG = [
  {
    name: "Road Hog",
    category: "Motorcycle",
    obtaining: "Randy's Motorshop",
    description: "A beginner-friendly motorcycle.",
    type: "ground",
    contractPrice: 30000,
    repairPrice: 600,
    repairPriceGarage: 180,
    stats: { vehicleType: "Cruiser", seats: 2, topSpeed: 36, acceleration: 31, braking: 51, Health: "Body-200/Wheels-100", armor: 0 }
  }
];

/* --- js/data/vehicles/ground/badlands/rooster.js --- */
window.VEHICLE_ROOSTER = [
  {
    name: "Rooster",
    category: "Motorcycle",
    obtaining: "Randy's Motorshop",
    description: "Cheapest of the motorcycles, gets the job done",
    type: "ground",
    contractPrice: 1000,
    repairPrice: 600,
    repairPriceGarage: 180,
    stats: { vehicleType: "Off-Road", seats: 2, topSpeed: 26, acceleration: 31, braking: 46, Health: "Body-200/Wheels-100", armor: 0 }
  }
];

/* --- js/data/vehicles/ground/badlands/shinobi.js --- */
window.VEHICLE_SHINOBI = [
  {
    name: "Shinobi",
    category: "Motorcycle",
    obtaining: "Randy's Motorshop",
    description: "Most expensive motorcycle, not the rarest",
    type: "ground",
    contractPrice: 700000,
    repairPrice: 3000,
    repairPriceGarage: 900,
    stats: { vehicleType: "Sport", seats: 2, topSpeed: 61, acceleration: 44, braking: 59, Health: "Body-200/Wheels-100/Windows-100", armor: 0 }
  }
];

/* --- js/data/vehicles/ground/bayview/aegis.js --- */
window.VEHICLE_AEGIS = [
  {
    name: "Aegis",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "A very sturdy and expensive vehicle.",
    type: "ground",
    contractPrice: 2500000,
    repairPrice: 3000,
    repairPriceGarage: 900,
    stats: { vehicleType: "L-SUT", seats: 8, topSpeed: 44, acceleration: 31, braking: 51, Health: "Body-750/Wheels-100/Windows-100", armor: 3 }
  }
];

/* --- js/data/vehicles/ground/bayview/beam.js --- */
window.VEHICLE_BEAM = [
  {
    name: "Beam",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "It is a very cool car, but not many players have bought it because there are better options at a similar price.",
    type: "ground",
    contractPrice: 85000,
    repairPrice: 600,
    repairPriceGarage: 180,
    stats: { vehicleType: "Sedan", seats: 4, topSpeed: 42, acceleration: 33, braking: 55, Health: "Body-200/Wheels-100/Windows-100", armor: 0 }
  }
];

/* --- js/data/vehicles/ground/bayview/contender.js --- */
window.VEHICLE_CONTENDER = [
  {
    name: "Contender",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "The Contender is one of the most basic vehicles in the game. It is a sports car that many players use for its looks.",
    type: "ground",
    contractPrice: 65000,
    repairPrice: 600,
    repairPriceGarage: 180,
    stats: { vehicleType: "Muscle", seats: 2, topSpeed: 40, acceleration: 31, braking: 53, Health: "Body-200/Wheels-100/Windows-100", armor: 0 }
  }
];

/* --- js/data/vehicles/ground/bayview/crowline.js --- */
window.VEHICLE_CROWLINE = [
  {
    name: "Crowline",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "Not many players buy this one, but it looks very nice and old style",
    type: "ground",
    contractPrice: 120000,
    repairPrice: 600,
    repairPriceGarage: 180,
    stats: { vehicleType: "Sedan", seats: 4, topSpeed: 34, acceleration: 30, braking: 51, Health: "Body-200/Wheels-100/Windows-100", armor: 1 }
  }
];

/* --- js/data/vehicles/ground/bayview/falcon-gt.js --- */
window.VEHICLE_FALCON_GT = [
  {
    name: "Falcon GT",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "The Falcon GT is a fast and agile sports car that is perfect for transportation and combat",
    type: "ground",
    contractPrice: 6200000,
    repairPrice: 7500,
    repairPriceGarage: 2250,
    stats: { vehicleType: "Super", seats: 2, topSpeed: 70, acceleration: 62, braking: 74, Health: "Body-250/Wheels-100/Windows-100", armor: 0 }
  }
];

/* --- js/data/vehicles/ground/bayview/g-cruiser.js --- */
window.VEHICLE_G_CRUISER = [
  {
    name: "G-Cruiser",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "The G-Cruiser is a heavily armored SUV, used by teams",
    type: "ground",
    contractPrice: 280000,
    repairPrice: 1500,
    repairPriceGarage: 450,
    stats: { vehicleType: "L-SUV", seats: 4, topSpeed: 41, acceleration: 28, braking: 46, Health: "Body-500/Wheels-100/Windows-100", armor: 3 }
  }
];

/* --- js/data/vehicles/ground/bayview/gemstone.js --- */
window.VEHICLE_GEMSTONE = [
  {
    name: "Gemstone",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "Bought mainly for its cool design; it is not especially good at anything, and there are better options at a similar price.",
    type: "ground",
    contractPrice: 400000,
    repairPrice: 1500,
    repairPriceGarage: 450,
    stats: { vehicleType: "L-Sedan", seats: 4, topSpeed: 46, acceleration: 35, braking: 56, Health: "Body-200/Wheels-100/Windows-100", armor: 0 }
  }
];

/* --- js/data/vehicles/ground/bayview/helix.js --- */
window.VEHICLE_HELIX = [
  {
    name: "Helix",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "A high-performance sports coupe built for speed, control, and sharp handling.",
    type: "ground",
    contractPrice: 15000000,
    repairPrice: 2250,
    repairPriceGarage: 7500,
    stats: { vehicleType: "Hyper", seats: 2, topSpeed: 76, acceleration: 66, braking: 79, Health: "Body-250/Wheels-100/Windows-100", armor: 0 }
  }
];

/* --- js/data/vehicles/ground/bayview/mochi.js --- */
window.VEHICLE_MOCHI = [
  {
    name: "Mochi",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "Flippy floppy lights, but not bad for a beginner car",
    type: "ground",
    contractPrice: 6000,
    repairPrice: 600,
    repairPriceGarage: 180,
    stats: { vehicleType: "Roadster", seats: 2, topSpeed: 39, acceleration: 30, braking: 52, Health: "Body-200/Wheels-100/Windows-100", armor: 0 }
  }
];

/* --- js/data/vehicles/ground/bayview/nomad.js --- */
window.VEHICLE_NOMAD = [
  {
    name: "Nomad",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "The Nomad is mostly bought by teams that do not have enough money for anything better.",
    type: "ground",
    contractPrice: 24000,
    repairPrice: 600,
    repairPriceGarage: 180,
    stats: { vehicleType: "SUV", seats: 4, topSpeed: 33, acceleration: 31, braking: 46, Health: "Body-400/Wheels-100/Windows-100", armor: 2 }
  }
];

/* --- js/data/vehicles/ground/bayview/pulse-477.js --- */
window.VEHICLE_PULSE_477 = [
  {
    name: "Pulse 477",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "The Pulse 477 is a fast and agile sports car that is perfect for transportation and combat",
    type: "ground",
    contractPrice: 2400000,
    repairPrice: 3000,
    repairPriceGarage: 900,
    stats: { vehicleType: "Sport", seats: 2, topSpeed: 60, acceleration: 45, braking: 63, Health: "Body-200/Wheels-100/Windows-100", armor: 0 }
  }
];

/* --- js/data/vehicles/ground/bayview/ranger.js --- */
window.VEHICLE_RANGER = [
  {
    name: "Ranger",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "One of the cheapest cars in the game; it mostly looks good to new players, though.",
    type: "ground",
    contractPrice: 3000,
    repairPrice: 600,
    repairPriceGarage: 180,
    stats: { vehicleType: "Truck", seats: 4, topSpeed: 30, acceleration: 29, braking: 44, Health: "Body-300/Wheels-100/Windows-100", armor: 0 }
  }
];

/* --- js/data/vehicles/ground/bayview/razor.js --- */
window.VEHICLE_RAZOR = [
  {
    name: "Razor",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "The Razor is a fast and agile sports car that is perfect for transportation and combat",
    type: "ground",
    contractPrice: 3500000,
    repairPrice: 7500,
    repairPriceGarage: 2250,
    stats: { vehicleType: "Super", seats: 2, topSpeed: 63, acceleration: 55, braking: 67, Health: "Body-200/Wheels-100/Windows-100", armor: 0 }
  }
];

/* --- js/data/vehicles/ground/bayview/spectre.js --- */
window.VEHICLE_SPECTRE = [
  {
    name: "Spectre",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "High-end Super car sold at Bayview Motors with 74 top speed and 67 acceleration.",
    type: "ground",
    contractPrice: 8000000,
    repairPrice: 7500,
    repairPriceGarage: 2250,
    stats: { vehicleType: "Super", seats: 2, topSpeed: 74, acceleration: 67, braking: 76, Health: "Body-250/Wheels-100/Windows-100", armor: 0 }
  }
];

/* --- js/data/vehicles/ground/bayview/stallion-450.js --- */
window.VEHICLE_STALLION_450 = [
  {
    name: "Stallion 450",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "It is a very cool-looking car and one of the most beginner-friendly and affordable cars in the game.",
    type: "ground",
    contractPrice: 185000,
    repairPrice: 600,
    repairPriceGarage: 180,
    stats: { vehicleType: "Muscle", seats: 2, topSpeed: 45, acceleration: 34, braking: 54, Health: "Body-200/Wheels-100/Windows-100", armor: 0 }
  }
];

/* --- js/data/vehicles/ground/bayview/stinger.js --- */
window.VEHICLE_STINGER = [
  {
    name: "Stinger",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "A sleek sport coupe tuned for quick cornering and confident highway pulls.",
    type: "ground",
    contractPrice: 1400000,
    repairPrice: 3000,
    repairPriceGarage: 900,
    stats: { vehicleType: "Sport", seats: 2, topSpeed: 56, acceleration: 49, braking: 64, Health: "Body-200/Wheels-100/Windows-100", armor: 0 }
  }
];

/* --- js/data/vehicles/ground/bayview/trackstar.js --- */
window.VEHICLE_TRACKSTAR = [
  {
    name: "Trackstar",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "A very sturdy vehicle.",
    type: "ground",
    contractPrice: 220000,
    repairPrice: 1500,
    repairPriceGarage: 450,
    stats: { vehicleType: "L-SUV", seats: 4, topSpeed: 47, acceleration: 36, braking: 50, Health: "Body-300/Wheels-100/Windows-100", armor: 2 }
  }
];

/* --- js/data/vehicles/ground/bayview/vanguard.js --- */
window.VEHICLE_VANGUARD = [
  {
    name: "Vanguard",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "Let's be honest: you bought it for the mission or got it from the Robux pack.",
    type: "ground",
    contractPrice: 750000,
    repairPrice: 3000,
    repairPriceGarage: 900,
    stats: { vehicleType: "Sport", seats: 2, topSpeed: 53, acceleration: 36, braking: 57, Health: "Body-200/Wheels-100/Windows-100", armor: 0 }
  }
];

/* --- js/data/vehicles/ground/bayview/zoro.js --- */
window.VEHICLE_ZORO = [
  {
    name: "Zoro",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "The Zoro is a very strong car but it lacks speed",
    type: "ground",
    contractPrice: 900000,
    repairPrice: 3000,
    repairPriceGarage: 900,
    stats: { vehicleType: "Sport", seats: 4, topSpeed: 48, acceleration: 38, braking: 51, Health: "Body-400/Wheels-100/Windows-100", armor: 2 }
  }
];

/* --- js/data/vehicles/ground/bayview/zorvello.js --- */
window.VEHICLE_ZORVELLO = [
  {
    name: "Zorvello",
    category: "Car",
    obtaining: "Bayview Motors",
    description: "The Zorvello is a very fast and agile sports car that is perfect for transportation and combat",
    type: "ground",
    contractPrice: 5000000,
    repairPrice: 7500,
    repairPriceGarage: 2250,
    stats: { vehicleType: "Super", seats: 2, topSpeed: 67, acceleration: 62, braking: 71, Health: "Body-250/Wheels-100/Windows-100", armor: 0 }
  }
];

/* --- js/data/vehicles/ground/crates/empyrean.js --- */
window.VEHICLE_EMPYREAN = [
  {
    name: "Empyrean",
    category: "Car",
    obtaining: "Vehicle Crates",
    description: "Fastest ground vehicle in the game, obtained from Premium Vehicle Crates.",
    type: "ground",
    contractPrice: "Un-Buyable",
    repairPrice: 7500,
    repairPriceGarage: 2250,
    requirement: "Get from Premium Vehicle Crates",
    stats: { vehicleType: "Super", seats: 2, topSpeed: 77, acceleration: 67, braking: 80, Health: "Body-250/Wheels-100/Windows-100", armor: 0 }
  }
];

/* --- js/data/vehicles/ground/crates/horizon.js --- */
window.VEHICLE_HORIZON = [
  {
    name: "Horizon",
    category: "Car",
    obtaining: "Vehicle Crates",
    description: "Sport car from Basic or Premium Vehicle Crates with 46 top speed and 36 acceleration.",
    type: "ground",
    contractPrice: "Un-Buyable",
    repairPrice: 3000,
    repairPriceGarage: 900,
    requirement: "Get from Premium or Basic Vehicle Crates",
    stats: { vehicleType: "Sport", seats: 2, topSpeed: 46, acceleration: 36, braking: 55, Health: "Body-200/Wheels-100/Windows-100", armor: 0 }
  }
];

/* --- js/data/vehicles/ground/crates/pulse-477-rs.js --- */
window.VEHICLE_PULSE_477_RS = [
  {
    name: "Pulse 477 RS",
    category: "Car",
    obtaining: "Vehicle Crates",
    description: "Sport car from Premium Vehicle Crates with 66 top speed and 60 acceleration.",
    type: "ground",
    contractPrice: "Un-Buyable",
    repairPrice: 3000,
    repairPriceGarage: 900,
    requirement: "Get from Premium Vehicle Crates",
    stats: { vehicleType: "Sport", seats: 2, topSpeed: 66, acceleration: 60, braking: 67, Health: "Body-250/Wheels-100/Windows-100", armor: 0 }
  }
];

/* --- js/data/vehicles/ground/crates/roku.js --- */
window.VEHICLE_ROKU = [
  {
    name: "Roku",
    category: "Car",
    obtaining: "Vehicle Crates",
    description: "Sport car from Basic or Premium Vehicle Crates with 36 top speed and 33 acceleration.",
    type: "ground",
    contractPrice: "Un-Buyable",
    repairPrice: 3000,
    repairPriceGarage: 900,
    requirement: "Get from Premium or Basic Vehicle Crates",
    stats: { vehicleType: "Sport", seats: 2, topSpeed: 36, acceleration: 33, braking: 51, Health: "Body-200/Wheels-100/Windows-100", armor: 0 }
  }
];

/* --- js/data/vehicles/ground/crates/temporo.js --- */
window.VEHICLE_TEMPORO = [
  {
    name: "Temporo",
    category: "Car",
    obtaining: "Vehicle Crates",
    description: "Super car from Premium Vehicle Crates with 71 top speed and 62 acceleration.",
    type: "ground",
    contractPrice: "Un-Buyable",
    repairPrice: 7500,
    repairPriceGarage: 2250,
    requirement: "Get from Premium Vehicle Crates",
    stats: { vehicleType: "Super", seats: 2, topSpeed: 71, acceleration: 62, braking: 72, Health: "Body-250/Wheels-100/Windows-100", armor: 0 }
  }
];

/* --- js/data/vehicles/ground/daily/rival.js --- */
window.VEHICLE_RIVAL = [
  {
    name: "Rival",
    category: "Car",
    obtaining: "Daily Rewards Day 3",
    description: "Decent acceleration and speed, pretty decent for beginners",
    type: "ground",
    contractPrice: "Un-Buyable",
    repairPrice: 600,
    repairPriceGarage: 180,
    requirement: "Daily Rewards",
    stats: { vehicleType: "Muscle", seats: 2, topSpeed: 39, acceleration: 31, braking: 53, Health: "Body-200/Wheels-100/Windows-100", armor: 0 }
  }
];

/* --- js/data/vehicles/ground/halloween/rattler.js --- */
window.VEHICLE_RATTLER = [
  {
    name: "Rattler",
    category: "Car",
    obtaining: "Halloween Event",
    description: "It is an average car.",
    type: "ground",
    contractPrice: "Un-Buyable",
    repairPrice: 7500,
    repairPriceGarage: 2250,
    requirement: "Halloween Event Shop",
    stats: { vehicleType: "Sport", seats: 2, topSpeed: 46, acceleration: 47, braking: 57, Health: "Body-400/Wheels-100/Windows-100", armor: 2 }
  }
];

/* --- js/data/vehicles/ground/halloween/reaper.js --- */
window.VEHICLE_REAPER = [
  {
    name: "Reaper",
    category: "Motorcycle",
    obtaining: "Halloween Event",
    description: "It is a very good bike.",
    type: "ground",
    contractPrice: "Un-Buyable",
    repairPrice: 7500,
    repairPriceGarage: 2250,
    requirement: "Halloween Event Shop",
    stats: { vehicleType: "Super", seats: 2, topSpeed: 70, acceleration: 65, braking: 77, Health: "Body-200/Wheels-100", armor: 0 }
  }
];

/* --- js/data/vehicles/ground/military/beartooth.js --- */
window.VEHICLE_BEARTOOTH = [
  {
    name: "Beartooth",
    category: "Military",
    obtaining: "Bayview Motors",
    description: "A four-seat L-SUV.",
    type: "ground",
    contractPrice: 2000000,
    repairPrice: 600,
    repairPriceGarage: 180,
    requirement: "Military LVL 30",
    stats: { vehicleType: "L-SUV", seats: 4, topSpeed: 42, acceleration: 34, braking: 55, Health: "Body-800/Wheels-300/Windows-400", armor: 4 }
  }
];

/* --- js/data/vehicles/ground/military/mule.js --- */
window.VEHICLE_MULE = [
  {
    name: "Mule",
    category: "Military",
    obtaining: "Randy's Motorshop",
    description: "A three-seat cruiser motorcycle.",
    type: "ground",
    contractPrice: 25000,
    repairPrice: 600,
    repairPriceGarage: 180,
    requirement: "Military LVL 20",
    stats: { vehicleType: "Cruiser", seats: 3, topSpeed: 46, acceleration: 40, braking: 57, Health: "Body-200/Wheels-100", armor: 0 }
  }
];

/* --- js/data/vehicles/ground/police/interceptor.js --- */
window.VEHICLE_INTERCEPTOR = [
  {
    name: "Interceptor",
    category: "Car",
    obtaining: "Police Level 1",
    description: "Pretty fast car for a police vehicle",
    type: "ground",
    contractPrice: 40000,
    repairPrice: 900,
    repairPriceGarage: 200,
    requirement: "Police LVL 10",
    seats: 4,
    stats: { vehicleType: "Sedan", topSpeed: 40, acceleration: 31, braking: 52, Health: "Body-400/Wheels-100/Windows-100", armor: 2 }
  }
];

/* --- js/data/vehicles/ground/police/warden.js --- */
window.VEHICLE_WARDEN = [
  {
    name: "Warden",
    category: "Car",
    obtaining: "Police Level 5",
    description: "The Warden is a heavily armored police car that is used by the police to patrol the city",
    type: "ground",
    contractPrice: 5000000,
    repairPrice: 3000,
    repairPriceGarage: 900,
    requirement: "Police LVL 40",
    stats: { vehicleType: "Tactical", seats: 8, topSpeed: 47, acceleration: 31, braking: 53, Health: "Body-1,500/Wheels-500/Windows-700", armor: 6 }
  }
];

/* --- js/data/vehicles/ground/starter/cruiser.js --- */
window.VEHICLE_CRUISER = [
  {
    name: "Cruiser",
    category: "Car",
    obtaining: "Starter",
    description: "Your first car, brings back memories",
    type: "ground",
    contractPrice: 250,
    repairPrice: 0,
    repairPriceGarage: 0,
    stats: { vehicleType: "Sedan", seats: 4, topSpeed: 37, acceleration: 30, braking: 51, Health: "Body-200/Wheels-100/Windows-100", armor: 0 }
  }
];

/* --- js/data/vehicles/ground/syndicate/blade.js --- */
window.VEHICLE_BLADE = [
  {
    name: "Blade",
    category: "Car",
    obtaining: "Syndicate Level 5",
    description: "Blade is a fast and very armored car, which makes it good at both escaping and chasing",
    type: "ground",
    contractPrice: 5000000,
    repairPrice: 3000,
    repairPriceGarage: 900,
    requirement: "Syndicate LVL 40",
    stats: { vehicleType: "Sport", seats: 2, topSpeed: 55, acceleration: 44, braking: 61, Health: "Body-1,000/Wheels-300/Windows-400", armor: 5 }
  }
];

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

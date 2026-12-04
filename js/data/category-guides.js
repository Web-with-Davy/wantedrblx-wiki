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
          'The index groups light and medium weapons, heavy weapons, explosives, equipment, and airdrop entries using the wiki category data. Airdrop availability and purchase availability are different: check the obtaining and price fields instead of assuming every listed weapon can be bought.'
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
        title: 'Checking and redeeming codes',
        paragraphs: [
          'The active list reflects the codes currently marked active in the wiki data. Copy a code exactly, enter it in the game’s redemption control, and check the in-game response; the game controls whether a code is accepted on your account.',
          'Codes can expire, be account-limited, or already have been redeemed. The wiki records the listed reward and status but cannot guarantee a code will still work when you try it.'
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
        ${section.paragraphs.map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join('')}
      </section>`).join('')}
    </div>`;
  }

  root.WANTED_CATEGORY_GUIDES = guides;
  root.renderCategoryGuide = renderCategoryGuide;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = guides;
  }
})(typeof window === 'object' ? window : globalThis);

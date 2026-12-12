const RARITIES = {
  MISSION: { name: "Mission", class: "rarity-mission", color: "#99f" },
  COMMON: { name: "Common", class: "rarity-common", color: "#999" },
  UNCOMMON: { name: "Uncommon", class: "rarity-uncommon", color: "#0f0" },
  RARE: { name: "Rare", class: "rarity-rare", color: "#168bff" },
  EPIC: { name: "Epic", class: "rarity-epic", color: "#c0f" },
  MYTHIC: { name: "Mythic", class: "rarity-mythic", color: "#f00" },
  LEGENDARY: { name: "Legendary", class: "rarity-legendary", color: "#ff0" },
  EXOTIC: { name: "Exotic", class: "rarity-exotic", color: "#ff00ff" },
  UNOBTAINABLE: { name: "Unobtainable", class: "rarity-unobtainable", color: "#000000ff" },
  CHRISTMAS: { name: "Christmas-Limited", class: "rarity-christmas-limited", color: "#0f0" },
  EASTER: { name: "Easter-Limited", class: "rarity-easter", color: "#ff50c2" },
  "4TH_OF_JULY": { name: "4th of July Limited", class: "rarity-4th-of-july", color: "#b22234" },
  HALLOWEEN: { name: "Halloween", class: "rarity-halloween", color: "#ff7518" }
};

window.ADSENSE_CONFIG = {
  publisherId: 'ca-pub-5574601525092016',
  slotId: '6084822267'
};

const DIFFICULTIES = {
  EASY: { name: "Easy", class: "rarity-easy", order: 1 },
  MEDIUM: { name: "Medium", class: "rarity-medium", order: 2 },
  HARD: { name: "Hard", class: "rarity-hard", order: 3 },
  CHRISTMAS: { name: "Christmas-Limited", class: "rarity-christmas-limited", order: 0 },
  EASTER: { name: "Easter-Limited", class: "rarity-easter", order: 0 },
  HALLOWEEN: { name: "Halloween", class: "rarity-halloween", order: 0 }
};

const TEAMS = {
  NEUTRAL: { name: "Neutral", class: "rarity-neutral", color: "#0f0" },
  POLICE: { name: "Police", class: "rarity-police", color: "#00f" },
  CRIMINAL: { name: "Criminal", class: "rarity-criminal", color: "#f00" }
};

const generateSlug = (name) => {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
};

const assetUrl = (path) => {
  const assetPath = String(path).replace(/^\/+/, '');
  if (typeof window !== 'undefined' && window.location.protocol === 'file:') {
    return new URL(assetPath, document.baseURI).href;
  }
  return `/${assetPath}`;
};

const formatPrice = (price) => {
  if (price === undefined || price === null) return undefined;
  if (price === 0) return 'Free';
  const num = typeof price === 'number' ? price : Number(price);
  if (!isNaN(num) && num !== 0) {
    return `<img src="${assetUrl('images/cash.webp')}" alt="Cash" style="height: 16px; width: auto; vertical-align: middle; margin-right: 2px;"><span class="val-stat-highlight">${num.toLocaleString()}</span>`;
  }
  return String(price);
};

const formatReward = (reward) => {
  if (typeof reward !== 'string') return reward;
  return reward.replace(/\$([\d,.]+)/g, `<img src="${assetUrl('images/cash.webp')}" alt="$" style="height: 16px; width: auto; vertical-align: middle; margin-right: 2px;"><span class="val-stat-highlight">$1</span>`);
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { RARITIES, DIFFICULTIES, TEAMS, generateSlug, assetUrl, formatPrice, formatReward };
}
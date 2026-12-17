const __MANIFEST_weapons = [
  "js/data/weapons/equipment/ballistic-shield.js",
  "js/data/weapons/explosives/c4.js",
  "js/data/weapons/explosives/flashbang.js",
  "js/data/weapons/explosives/grenade-launcher.js",
  "js/data/weapons/explosives/m67.js",
  "js/data/weapons/explosives/rpg-7.js",
  "js/data/weapons/golden/golden-ak-47.js",
  "js/data/weapons/golden/golden-barrett-m82.js",
  "js/data/weapons/golden/golden-deagle.js",
  "js/data/weapons/golden/golden-m60.js",
  "js/data/weapons/golden/golden-p90.js",
  "js/data/weapons/golden/golden-svd.js",
  "js/data/weapons/heavy/ak-47.js",
  "js/data/weapons/heavy/aug-a1.js",
  "js/data/weapons/heavy/awm.js",
  "js/data/weapons/heavy/barrett-m82.js",
  "js/data/weapons/heavy/flamethrower.js",
  "js/data/weapons/heavy/fn-fal.js",
  "js/data/weapons/heavy/kar98k.js",
  "js/data/weapons/heavy/m249-saw.js",
  "js/data/weapons/heavy/m4a1.js",
  "js/data/weapons/heavy/m60.js",
  "js/data/weapons/heavy/svd.js",
  "js/data/weapons/light/deagle.js",
  "js/data/weapons/light/glock-18c.js",
  "js/data/weapons/light/light-carbine.js",
  "js/data/weapons/light/m9.js",
  "js/data/weapons/light/raging-bull.js",
  "js/data/weapons/light/raygun.js",
  "js/data/weapons/light/sawn-off.js",
  "js/data/weapons/light/skorpion.js",
  "js/data/weapons/light/uzi.js",
  "js/data/weapons/medium/aks-74u.js",
  "js/data/weapons/medium/arx-160.js",
  "js/data/weapons/medium/benelli-m1014.js",
  "js/data/weapons/medium/kriss-vector.js",
  "js/data/weapons/medium/model-870.js",
  "js/data/weapons/medium/mp5k.js",
  "js/data/weapons/medium/p90.js",
  "js/data/weapons/medium/spas-12.js",
  "js/data/weapons/medium/ump-45.js"
];

window.__WANTED_LOADERS = window.__WANTED_LOADERS || [];
window.__WANTED_LOADERS.push(loadScripts(__MANIFEST_weapons).then(() => {
  try {
    const GUN_CATEGORIES = new Set(['Light', 'Medium', 'Heavy', 'Golden']);

    const byCategory = {};
    __MANIFEST_weapons.forEach(path => {
      const parts = path.split('/');
      const category = parts[parts.length - 2];
      const displayCategory = {
        equipment: 'Equipment', explosives: 'Explosives', golden: 'Golden',
        heavy: 'Heavy', light: 'Light', medium: 'Medium'
      }[category] || category;
      const filename = parts[parts.length - 1].replace('.js', '');
      const varName = 'WEAPON_' + filename.toUpperCase().replace(/-/g, '_');
      const data = window[varName];
      if (!data) {
        console.warn(`weapons.js: expected "${varName}" from "${path}" but it was not found.`);
        return;
      }
      data.forEach(item => {
        if (!item.category) item.category = displayCategory;
      });
      if (!byCategory[displayCategory]) byCategory[displayCategory] = [];
      byCategory[displayCategory].push(...data);
    });

    window.WEAPONS_BY_CATEGORY = byCategory;
    window.GUNS_DATA = Object.entries(byCategory)
      .filter(([cat]) => GUN_CATEGORIES.has(cat))
      .flatMap(([, items]) => items);

    window.EQUIPMENT_DATA = byCategory['Equipment'] || [];
    window.EXPLOSIVES_DATA = byCategory['Explosives'] || [];
    window.WEAPONS_DATA = Object.values(byCategory).flat();
  } catch (err) {
    console.error("Failed building data for js/registry/weapons.js:", err);
  }
}));

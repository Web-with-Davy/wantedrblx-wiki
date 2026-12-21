const __MANIFEST_missions = [
  "js/data/missions/bert/air-support.js",
  "js/data/missions/bert/all-points-bulletin.js",
  "js/data/missions/bert/bang-and-clear.js",
  "js/data/missions/bert/bulletproof.js",
  "js/data/missions/bert/calling-all-units.js",
  "js/data/missions/bert/community-outreach.js",
  "js/data/missions/bert/con-air.js",
  "js/data/missions/bert/cop-killer.js",
  "js/data/missions/bert/counter-intel.js",
  "js/data/missions/bert/dirty-money.js",
  "js/data/missions/bert/first-responder.js",
  "js/data/missions/bert/hot-pursuit.js",
  "js/data/missions/bert/introduction.js",
  "js/data/missions/bert/loss-prevention.js",
  "js/data/missions/bert/night-shift.js",
  "js/data/missions/bert/oasis-eight.js",
  "js/data/missions/bert/officer-down.js",
  "js/data/missions/bert/on-patrol.js",
  "js/data/missions/bert/police-sharpshooter.js",
  "js/data/missions/bert/public-relations.js",
  "js/data/missions/bert/rough-cargo.js",
  "js/data/missions/bert/search-and-seizure.js",
  "js/data/missions/bert/service-fee.js",
  "js/data/missions/bert/smash-and-grab.js",
  "js/data/missions/bert/stolen-goods.js",
  "js/data/missions/bert/tactical-unit.js",
  "js/data/missions/bert/the-italian-job.js",
  "js/data/missions/bert/when-pigs-fly.js",
  "js/data/missions/christmas-2025/jingle-balls.js",
  "js/data/missions/christmas-2025/santas-helper.js",
  "js/data/missions/christmas-2025/toy-drive.js",
  "js/data/missions/christmas-2026/deck-the-halls.js",
  "js/data/missions/christmas-2026/light-festival.js",
  "js/data/missions/christmas-2026/lost-elves.js",
  "js/data/missions/christmas-2026/silent-night.js",
  "js/data/missions/christmas-2026/unwrapper.js",
  "js/data/missions/dan/forbidden-meat.js",
  "js/data/missions/easter/syndicegg.js",
  "js/data/missions/easter/the-egg-hunt.js",
  "js/data/missions/erik/artisan.js",
  "js/data/missions/game/bank-heist.js",
  "js/data/missions/game/get-rolling.js",
  "js/data/missions/military/globe-trotter.js",
  "js/data/missions/military/introduction.js",
  "js/data/missions/military/lab-raider.js",
  "js/data/missions/military/lab-smuggler.js",
  "js/data/missions/military/restore-power.js",
  "js/data/missions/military/supply-hunt.js",
  "js/data/missions/military/tank-buster.js",
  "js/data/missions/military/void-hunter.js",
  "js/data/missions/sir-b/contraband.js",
  "js/data/missions/sir-b/crime-squad.js",
  "js/data/missions/sir-b/data-disk.js",
  "js/data/missions/sir-b/diamonds-and-pearls.js",
  "js/data/missions/sir-b/fence.js",
  "js/data/missions/sir-b/front-toward-enemy.js",
  "js/data/missions/sir-b/fuel-depot.js",
  "js/data/missions/sir-b/gem-collector.js",
  "js/data/missions/sir-b/going-loud.js",
  "js/data/missions/sir-b/hidden-cargo.js",
  "js/data/missions/sir-b/incriminating-data.js",
  "js/data/missions/sir-b/lights-out.js",
  "js/data/missions/sir-b/lockpicker.js",
  "js/data/missions/sir-b/most-wanted.js",
  "js/data/missions/sir-b/nightstalker.js",
  "js/data/missions/sir-b/oasis-eleven.js",
  "js/data/missions/sir-b/one-mans-trash.js",
  "js/data/missions/sir-b/payday.js",
  "js/data/missions/sir-b/phantom.js",
  "js/data/missions/sir-b/ring-collector.js",
  "js/data/missions/sir-b/silk-road.js",
  "js/data/missions/sir-b/smuggler.js",
  "js/data/missions/sir-b/stealth-pilot.js",
  "js/data/missions/sir-b/submariner.js",
  "js/data/missions/sir-b/syndicate-dogs.js",
  "js/data/missions/sir-b/teller.js",
  "js/data/missions/sir-b/the-deposit.js",
  "js/data/missions/sir-b/the-estate.js",
  "js/data/missions/sir-b/the-files.js",
  "js/data/missions/sir-b/the-heaviest-bag.js",
  "js/data/missions/sir-b/timepiece.js",
  "js/data/missions/sir-b/upgrade.js",
  "js/data/missions/sir-b/wargames.js",
  "js/data/missions/sir-b/weapons-cache.js"
];

window.__WANTED_LOADERS = window.__WANTED_LOADERS || [];
window.__WANTED_LOADERS.push(loadScripts(__MANIFEST_missions).then(() => {
  try {
    window.MISSIONS_DATA = __MANIFEST_missions.flatMap(path => {
      const parts = path.split('/');
      const folder = parts[parts.length - 2].toUpperCase().replace(/[\s-]/g, '_');
      const filename = parts[parts.length - 1].replace('.js', '').toUpperCase().replace(/-/g, '_');
      const varName = 'MISSIONS_' + folder + '_' + filename;
      const data = window[varName];
      if (!data) {
        console.warn(`missions.js: expected "${varName}" from "${path}" but it was not found.`);
        return [];
      }
      return data;
    });
  } catch (err) {
    console.error("Failed building data for js/registry/missions.js:", err);
  }
}));


const __MANIFEST_vehicles = [
  "js/data/vehicles/flying/crates/panther.js",
  "js/data/vehicles/flying/davis/maverick.js",
  "js/data/vehicles/flying/davis/mini-bird.js",
  "js/data/vehicles/flying/davis/scout.js",
  "js/data/vehicles/flying/military/nighthawk.js",
  "js/data/vehicles/ground/badlands/rift.js",
  "js/data/vehicles/ground/badlands/road-hog.js",
  "js/data/vehicles/ground/badlands/rooster.js",
  "js/data/vehicles/ground/badlands/shinobi.js",
  "js/data/vehicles/ground/bayview/aegis.js",
  "js/data/vehicles/ground/bayview/beam.js",
  "js/data/vehicles/ground/bayview/contender.js",
  "js/data/vehicles/ground/bayview/crowline.js",
  "js/data/vehicles/ground/bayview/falcon-gt.js",
  "js/data/vehicles/ground/bayview/g-cruiser.js",
  "js/data/vehicles/ground/bayview/gemstone.js",
  "js/data/vehicles/ground/bayview/helix.js",
  "js/data/vehicles/ground/bayview/mochi.js",
  "js/data/vehicles/ground/bayview/nomad.js",
  "js/data/vehicles/ground/bayview/pulse-477.js",
  "js/data/vehicles/ground/bayview/ranger.js",
  "js/data/vehicles/ground/bayview/razor.js",
  "js/data/vehicles/ground/bayview/spectre.js",
  "js/data/vehicles/ground/bayview/stallion-450.js",
  "js/data/vehicles/ground/bayview/stinger.js",
  "js/data/vehicles/ground/bayview/trackstar.js",
  "js/data/vehicles/ground/bayview/vanguard.js",
  "js/data/vehicles/ground/bayview/zoro.js",
  "js/data/vehicles/ground/bayview/zorvello.js",
  "js/data/vehicles/ground/crates/empyrean.js",
  "js/data/vehicles/ground/crates/horizon.js",
  "js/data/vehicles/ground/crates/pulse-477-rs.js",
  "js/data/vehicles/ground/crates/roku.js",
  "js/data/vehicles/ground/crates/temporo.js",
  "js/data/vehicles/ground/daily/rival.js",
  "js/data/vehicles/ground/halloween/rattler.js",
  "js/data/vehicles/ground/halloween/reaper.js",
  "js/data/vehicles/ground/military/beartooth.js",
  "js/data/vehicles/ground/military/mule.js",
  "js/data/vehicles/ground/police/interceptor.js",
  "js/data/vehicles/ground/police/warden.js",
  "js/data/vehicles/ground/starter/cruiser.js",
  "js/data/vehicles/ground/syndicate/blade.js"
];

window.__WANTED_LOADERS = window.__WANTED_LOADERS || [];
window.__WANTED_LOADERS.push(loadScripts(__MANIFEST_vehicles).then(() => {
  try {
    window.VEHICLES_DATA = __MANIFEST_vehicles.flatMap(path => {
      const filename = path.split('/').pop().replace('.js', '');
      const varName = 'VEHICLE_' + filename.toUpperCase().replace(/-/g, '_');
      let data = window[varName];
      if (!data) {
        console.warn(`vehicles.js: expected "${varName}" from "${path}" but it was not found.`);
        return [];
      }
      return data;
    });
  } catch (err) {
    console.error("Failed building data for js/registry/vehicles.js:", err);
  }
}));

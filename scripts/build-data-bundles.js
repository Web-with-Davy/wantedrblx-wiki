#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const dataDir = path.join(root, 'js', 'data');
const outputDir = path.join(root, 'js', 'data-bundles');

const groups = {
  weapons: 'weapons', vehicles: 'vehicles', valuables: 'valuables', missions: 'missions',
  npcs: 'npcs', store: 'store', atms: 'atms', events: 'events', items: 'items',
  'gun-crates': 'gun-crates', 'promo-codes': 'promo-codes', contributors: 'contributors',
  locations: 'locations', youtubers: 'youtubers'
};

fs.mkdirSync(outputDir, { recursive: true });

function getFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? getFiles(full) : entry.name.endsWith('.js') ? [full] : [];
  }).sort();
}

for (const [name, directory] of Object.entries(groups)) {
  const files = getFiles(path.join(dataDir, directory));
  if (!files.length) continue;
  const sections = files.map(file => {
    const rel = path.relative(root, file).replace(/\\/g, '/');
    return `/* --- ${rel} --- */\n${fs.readFileSync(file, 'utf8')}`;
  });
  if (name === 'home') {
    const guides = path.join(dataDir, 'category-guides.js');
    if (fs.existsSync(guides)) sections.push(fs.readFileSync(guides, 'utf8'));
  }
  const bundledCategories = name === 'shared' ? [] : [name];
  const output = `/* AUTO-GENERATED data bundle: ${name} */\n${sections.join('\n\n')}\nwindow.__WANTED_DATA_BUNDLE_CATEGORIES = ${JSON.stringify(bundledCategories)};\n`;
  fs.writeFileSync(path.join(outputDir, `${name}.js`), output, 'utf8');
}

const guides = path.join(dataDir, 'category-guides.js');
if (fs.existsSync(guides)) {
  fs.writeFileSync(path.join(outputDir, 'shared.js'), `/* AUTO-GENERATED shared wiki data */\n${fs.readFileSync(guides, 'utf8')}\nwindow.__WANTED_DATA_BUNDLE_CATEGORIES = [];\n`, 'utf8');
}

console.log(`Built ${fs.readdirSync(outputDir).filter(file => file.endsWith('.js')).length} route data bundles.`);

#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const weaponDir = path.join(root, 'js', 'data', 'weapons');
const errors = [];

function getFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const fullPath = path.join(dir, entry.name);
    return entry.isDirectory() ? getFiles(fullPath) : entry.name.endsWith('.js') ? [fullPath] : [];
  }).sort();
}

function isBefore(keys, before, after) {
  const a = keys.indexOf(before);
  const b = keys.indexOf(after);
  return a < 0 || b < 0 || a < b;
}

for (const file of getFiles(weaponDir)) {
  const rel = path.relative(root, file).replace(/\\/g, '/');
  const source = fs.readFileSync(file, 'utf8');
  const match = source.match(/window\.([A-Z0-9_]+)\s*=\s*\[/);
  if (!match) {
    errors.push(`${rel}: expected a window.<WEAPON_NAME> array declaration`);
    continue;
  }

  const sandbox = { window: {} };
  vm.createContext(sandbox);
  try { vm.runInContext(source, sandbox, { filename: file }); }
  catch (error) { errors.push(`${rel}: ${error.message}`); continue; }

  const records = sandbox.window[match[1]];
  if (!Array.isArray(records)) {
    errors.push(`${rel}: data variable is not an array`);
    continue;
  }

  records.forEach((item, index) => {
    const label = `${rel} record ${index + 1}${item.name ? ` (${item.name})` : ''}`;
    for (const key of ['name', 'category', 'description']) {
      if (item[key] === undefined) errors.push(`${label}: missing required field "${key}"`);
    }

    for (const oldKey of ['contractPrice', 'reBuyPrice', 'sellPrice']) {
      if (item[oldKey] !== undefined) errors.push(`${label}: "${oldKey}" must be nested under "price"`);
    }

    const topKeys = Object.keys(item);
    const topOrder = ['name', 'category', 'description', 'obtaining', 'requirement', 'price', 'stats', 'attachments'];
    for (let i = 1; i < topOrder.length; i++) {
      const previous = topOrder[i - 1];
      const current = topOrder[i];
      if (!isBefore(topKeys, previous, current)) errors.push(`${label}: field "${current}" must not appear before "${previous}"`);
    }

    if (item.price) {
      const priceKeys = Object.keys(item.price);
      if (!isBefore(priceKeys, 'buy', 'reBuy') || !isBefore(priceKeys, 'reBuy', 'sell')) {
        errors.push(`${label}: price hierarchy must use buy, reBuy, sell in that order`);
      }
      for (const key of priceKeys) if (!['buy', 'reBuy', 'sell'].includes(key)) {
        errors.push(`${label}: unknown price field "${key}"`);
      }
    }

    if (item.stats) {
      const statsKeys = Object.keys(item.stats);
      const statsOrder = ['ammo', 'ammoPrice', 'pellets', 'damage', 'firerate', 'reload', 'accuracy', 'location'];
      for (let i = 1; i < statsKeys.length; i++) {
        const key = statsKeys[i];
        const previous = statsKeys[i - 1];
        if (statsOrder.includes(previous) && statsOrder.includes(key) && statsOrder.indexOf(previous) > statsOrder.indexOf(key)) {
          errors.push(`${label}: stats field "${key}" is out of hierarchy order`);
        }
      }
    }
  });
}

if (errors.length) {
  console.error(`Data hierarchy validation failed (${errors.length} issue${errors.length === 1 ? '' : 's'}):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Data hierarchy validation passed for ${getFiles(weaponDir).length} weapon files.`);

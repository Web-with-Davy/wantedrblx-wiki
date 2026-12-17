#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const weaponDir = path.join(root, 'js', 'data', 'weapons');

function getFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const fullPath = path.join(dir, entry.name);
    return entry.isDirectory() ? getFiles(fullPath) : entry.name.endsWith('.js') ? [fullPath] : [];
  }).sort();
}

function serialize(value, indent = 0) {
  const pad = '  '.repeat(indent);
  const next = '  '.repeat(indent + 1);
  if (Array.isArray(value)) {
    if (!value.length) return '[]';
    return `[
${value.map(entry => `${next}${serialize(entry, indent + 1).replace(/^/gm, '')}`).join(',\n')}\n${pad}]`;
  }
  if (value && typeof value === 'object') {
    const entries = Object.entries(value).filter(([, entry]) => entry !== undefined);
    if (!entries.length) return '{}';
    return `{
${entries.map(([key, entry]) => `${next}${JSON.stringify(key).startsWith('"') ? key : JSON.stringify(key)}: ${serialize(entry, indent + 1)}`).join(',\n')}\n${pad}}`;
  }
  return typeof value === 'string' ? JSON.stringify(value) : String(value);
}

function canonicalItem(item) {
  const price = {};
  if (item.price?.buy !== undefined) price.buy = item.price.buy;
  else if (item.contractPrice !== undefined) price.buy = item.contractPrice;
  if (item.price?.reBuy !== undefined) price.reBuy = item.price.reBuy;
  else if (item.reBuyPrice !== undefined) price.reBuy = item.reBuyPrice;
  if (item.price?.sell !== undefined) price.sell = item.price.sell;
  else if (item.sellPrice !== undefined) price.sell = item.sellPrice;

  const stats = {};
  const statsOrder = ['ammo', 'ammoPrice', 'pellets', 'damage', 'firerate', 'reload', 'accuracy', 'location'];
  if (item.stats && typeof item.stats === 'object') {
    for (const key of statsOrder) if (item.stats[key] !== undefined) stats[key] = item.stats[key];
    for (const [key, value] of Object.entries(item.stats)) if (!statsOrder.includes(key)) stats[key] = value;
  }

  const result = {
    name: item.name,
    category: item.category,
    description: item.description
  };
  if (item.obtaining !== undefined) result.obtaining = item.obtaining;
  if (item.requirement !== undefined) result.requirement = item.requirement;
  if (Object.keys(price).length) result.price = price;
  if (Object.keys(stats).length) result.stats = stats;
  if (item.attachments !== undefined) result.attachments = item.attachments;

  for (const [key, value] of Object.entries(item)) {
    if (!['name', 'category', 'description', 'obtaining', 'requirement', 'contractPrice', 'reBuyPrice', 'sellPrice', 'price', 'stats', 'attachments'].includes(key)) {
      result[key] = value;
    }
  }
  return result;
}

let changed = 0;
for (const file of getFiles(weaponDir)) {
  const source = fs.readFileSync(file, 'utf8');
  const match = source.match(/window\.([A-Z0-9_]+)\s*=\s*\[/);
  if (!match) continue;

  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(source, sandbox, { filename: file });
  const records = sandbox.window[match[1]];
  if (!Array.isArray(records)) continue;

  const normalized = records.map(canonicalItem);
  const varName = match[1];
  const output = `window.${varName} = ${serialize(normalized, 0)};\n`;
  if (output !== source) {
    fs.writeFileSync(file, output, 'utf8');
    changed++;
  }
}

console.log(`Normalized ${changed} weapon data files.`);

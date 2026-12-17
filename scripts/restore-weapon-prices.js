#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const weaponDir = path.join(root, 'js', 'data', 'weapons');

function getFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? getFiles(full) : entry.name.endsWith('.js') ? [full] : [];
  }).sort();
}

function inline(value) {
  if (value === null) return 'null';
  if (Array.isArray(value)) return `[${value.map(inline).join(', ')}]`;
  if (typeof value === 'object') return `{ ${Object.entries(value).map(([key, entry]) => `${key}: ${inline(entry)}`).join(', ')} }`;
  return typeof value === 'string' ? JSON.stringify(value) : String(value);
}

function formatRecord(item, indent) {
  const pad = '  '.repeat(indent);
  const child = '  '.repeat(indent + 1);
  const entries = Object.entries(item);
  const nested = entries.filter(([, value]) => value && typeof value === 'object');
  if (!nested.length) return `{ ${entries.map(([key, value]) => `${key}: ${inline(value)}`).join(', ')} }`;
  const lines = entries.map(([key, value]) => {
    if (key === 'attachments' && value && typeof value === 'object') {
      const groups = Object.entries(value).map(([category, items]) =>
        `${'  '.repeat(indent + 2)}${category}: [${items.map(inline).join(', ')}]`
      );
      return `${child}${key}: {\n${groups.join(',\n')}\n${'  '.repeat(indent + 1)}}`;
    }
    if (value && typeof value === 'object') {
      const compact = inline(value);
      if (compact.length <= 220) return `${child}${key}: ${compact}`;
    }
    return `${child}${key}: ${inline(value)}`;
  });
  return `{
${lines.join(',\n')}
${pad}}`;
}

let restored = 0;
for (const file of getFiles(weaponDir)) {
  const rel = path.relative(root, file).replace(/\\/g, '/');
  let source;
  try { source = execFileSync('git', ['show', `HEAD:${rel}`], { cwd: root, encoding: 'utf8' }); }
  catch { continue; }

  const match = source.match(/window\.([A-Z0-9_]+)\s*=\s*(\[[\s\S]*?\])\s*;?/);
  if (!match) continue;

  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(source, sandbox, { filename: file });
  const original = sandbox.window[match[1]];
  if (!Array.isArray(original)) continue;

  const records = original.map(item => {
    const price = {};
    if (item.contractPrice !== undefined) price.buy = item.contractPrice;
    if (item.reBuyPrice !== undefined) price.reBuy = item.reBuyPrice;
    if (item.sellPrice !== undefined) price.sell = item.sellPrice;
    const result = {
      name: item.name,
      category: item.category,
      description: item.description
    };
    if (item.obtaining !== undefined) result.obtaining = item.obtaining;
    if (item.requirement !== undefined) result.requirement = item.requirement;
    if (Object.keys(price).length) result.price = price;
    if (item.stats && Object.keys(item.stats).length) {
      const statsOrder = ['ammo', 'ammoPrice', 'pellets', 'damage', 'firerate', 'reload', 'accuracy', 'location'];
      result.stats = {};
      for (const key of statsOrder) if (item.stats[key] !== undefined) result.stats[key] = item.stats[key];
      for (const [key, value] of Object.entries(item.stats)) if (result.stats[key] === undefined) result.stats[key] = value;
    }
    if (item.attachments !== undefined) result.attachments = item.attachments;
    for (const [key, value] of Object.entries(item)) {
      if (!['name','category','description','obtaining','requirement','contractPrice','reBuyPrice','sellPrice','stats','attachments'].includes(key)) result[key] = value;
    }
    return result;
  });

  const output = `window.${match[1]} = [
${records.map(item => `  ${formatRecord(item, 1)}`).join(',\n')}\n];\n`;
  fs.writeFileSync(file, output, 'utf8');
  restored++;
}

console.log(`Restored and normalized ${restored} weapon data files.`);

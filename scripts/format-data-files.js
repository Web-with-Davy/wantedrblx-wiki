#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const dataDir = path.join(root, 'js', 'data');
let changedFiles = 0;
let formattedRecords = 0;

function getFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? getFiles(full) : entry.name.endsWith('.js') ? [full] : [];
  }).sort();
}

function jsString(value) {
  return JSON.stringify(String(value));
}

function jsKey(value) {
  return /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(String(value)) ? String(value) : JSON.stringify(String(value));
}

function inline(value) {
  if (value === null) return 'null';
  if (Array.isArray(value)) {
    return `[${value.map(inline).join(', ')}]`;
  }
  if (typeof value === 'object') {
    return `{ ${Object.entries(value).filter(([, entry]) => entry !== undefined).map(([key, entry]) => `${jsKey(key)}: ${inline(entry)}`).join(', ')} }`;
  }
  if (typeof value === 'string') return jsString(value);
  return String(value);
}

function orderedObject(value, order) {
  const result = {};
  for (const key of order) if (value[key] !== undefined) result[key] = value[key];
  for (const [key, entry] of Object.entries(value)) if (result[key] === undefined && entry !== undefined) result[key] = entry;
  return result;
}

function weaponRecord(item) {
  const price = {};
  if (item.price?.buy !== undefined) price.buy = item.price.buy;
  else if (item.contractPrice !== undefined) price.buy = item.contractPrice;
  if (item.price?.reBuy !== undefined) price.reBuy = item.price.reBuy;
  else if (item.reBuyPrice !== undefined) price.reBuy = item.reBuyPrice;
  if (item.price?.sell !== undefined) price.sell = item.price.sell;
  else if (item.sellPrice !== undefined) price.sell = item.sellPrice;

  const result = orderedObject(item, [
    'name', 'category', 'description', 'obtaining', 'requirement', 'price', 'stats', 'attachments'
  ]);
  if (Object.keys(price).length) result.price = orderedObject(price, ['buy', 'reBuy', 'sell']);
  if (result.stats && typeof result.stats === 'object') {
    result.stats = orderedObject(result.stats, ['ammo', 'ammoPrice', 'pellets', 'damage', 'firerate', 'reload', 'accuracy', 'location']);
  }
  delete result.contractPrice;
  delete result.reBuyPrice;
  delete result.sellPrice;
  return orderedObject(result, ['name', 'category', 'description', 'obtaining', 'requirement', 'price', 'stats', 'attachments']);
}

function categoryRecord(relPath, item) {
  if (relPath.includes('/weapons/')) return weaponRecord(item);
  if (relPath.includes('/valuables/')) {
    return orderedObject(item, ['name', 'rarity', 'category', 'price', 'priceNonContract', 'weight', 'commonLocation', 'sellRewards', 'description']);
  }
  if (relPath.includes('/vehicles/')) {
    return orderedObject(item, ['name', 'category', 'obtaining', 'description', 'type', 'contractPrice', 'repairPrice', 'repairPriceGarage', 'requirement', 'seats', 'stats']);
  }
  if (relPath.includes('/missions/')) {
    return orderedObject(item, ['title', 'missionType', 'difficulty', 'location', 'description', 'howToComplete', 'rewards', 'tipsAndInfo', 'id', 'image']);
  }
  if (relPath.includes('/npcs/')) {
    return orderedObject(item, ['name', 'team', 'location', 'description', 'dialogue', 'id', 'image']);
  }
  if (relPath.includes('/store/')) {
    return orderedObject(item, ['name', 'description', 'price', 'robuxPrice', 'category', 'id', 'image']);
  }
  return orderedObject(item, ['name', 'title', 'id', 'category', 'rarity', 'description']);
}

function formatAttachments(value, indent) {
  const pad = '  '.repeat(indent);
  const child = '  '.repeat(indent + 1);
  const groups = Object.entries(value);
  if (!groups.length) return '{}';
  return `{
${groups.map(([category, items]) => {
    const list = Array.isArray(items)
      ? items.map(item => inline(item)).join(', ') || ''
      : inline(items);
    return `${child}${jsKey(category)}: [${list}]`;
  }).join(',\n')}\n${pad}}`;
}

function formatRecord(value, indent, relPath) {
  const record = categoryRecord(relPath, value);
  const entries = Object.entries(record).filter(([, entry]) => entry !== undefined);
  const hasNested = entries.some(([, entry]) =>
    (entry && typeof entry === 'object') || (Array.isArray(entry) && entry.length)
  );

  if (!hasNested) return `{ ${entries.map(([key, entry]) => `${key}: ${inline(entry)}`).join(', ')} }`;

  const pad = '  '.repeat(indent);
  const child = '  '.repeat(indent + 1);
  const lines = entries.map(([key, entry]) => {
    if (key === 'attachments' && entry && typeof entry === 'object') {
      return `${child}${key}: ${formatAttachments(entry, indent + 1)}`;
    }
    if (entry && typeof entry === 'object') {
      const rendered = inline(entry);
      if (rendered.length <= 220) return `${child}${key}: ${rendered}`;
    }
    return `${child}${key}: ${inline(entry)}`;
  });
  return `{
${lines.join(',\n')}
${pad}}`;
}

for (const file of getFiles(dataDir)) {
  const source = fs.readFileSync(file, 'utf8');
  const match = source.match(/window\.([A-Z0-9_]+)\s*=\s*(\[[\s\S]*?\])\s*;?/);
  if (!match) continue;

  const sandbox = { window: {} };
  vm.createContext(sandbox);
  try { vm.runInContext(source, sandbox, { filename: file }); }
  catch { continue; }

  const records = sandbox.window[match[1]];
  if (!Array.isArray(records)) continue;

  const relPath = path.relative(root, file).replace(/\\/g, '/');
  const formatted = records.map(record => {
    if (!record || typeof record !== 'object') return inline(record);
    return formatRecord(record, 1, relPath);
  });
  const output = `window.${match[1]} = [
${formatted.map(record => `  ${record}`).join(',\n')}\n];\n`;

  if (output !== source) {
    fs.writeFileSync(file, output, 'utf8');
    changedFiles++;
    formattedRecords += records.length;
  }
}

console.log(`Formatted ${formattedRecords} records across ${changedFiles} data files.`);

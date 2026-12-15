#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const indexPath = path.join(root, 'index.html');
const bundlePath = path.join(root, 'js', 'data-bundle.js');
const locationsPath = path.join(root, 'js', 'tabs', 'locations.js');
const startMarker = '<!-- GENERATED_HOME_DATA_INDEX_START -->';
const endMarker = '<!-- GENERATED_HOME_DATA_INDEX_END -->';

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

function formatLabel(value) {
  return String(value)
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, character => character.toUpperCase());
}

function formatValue(value, depth = 0) {
  if (Array.isArray(value)) return value.map(entry => formatValue(entry, depth + 1)).filter(Boolean).join(', ');
  if (value && typeof value === 'object') {
    if (depth >= 3) return JSON.stringify(value);
    return Object.entries(value)
      .filter(([, entry]) => entry !== null && entry !== undefined && entry !== '')
      .map(([key, entry]) => `${formatLabel(key)}: ${formatValue(entry, depth + 1)}`)
      .join('; ');
  }
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  return String(value ?? '').trim();
}

function collectArrays(data, pattern) {
  return Object.entries(data)
    .filter(([key, value]) => pattern.test(key) && Array.isArray(value))
    .flatMap(([, value]) => value);
}

function makeRecordLine(record, index) {
  const name = record.name || record.title || record.code || record.label || record.id || `Record ${index + 1}`;
  const excluded = new Set(['id', 'image', 'imageurl', 'imagepath', 'thumbnail', 'icon']);
  const facts = Object.entries(record)
    .filter(([key, value]) => !excluded.has(key.toLowerCase()) && value !== null && value !== undefined && value !== '')
    .filter(([key]) => !['name', 'title', 'code', 'label'].includes(key.toLowerCase()))
    .map(([key, value]) => `${formatLabel(key)}: ${formatValue(value)}`)
    .filter(Boolean);
  return `<li><strong>${escapeHtml(name)}</strong>${facts.length ? ` — ${escapeHtml(facts.join(' · '))}` : ''}</li>`;
}

function makeCategory(category) {
  const records = category.records.filter(record => record && typeof record === 'object');
  if (!records.length) return '';
  const list = records.map(makeRecordLine).join('');
  return `<details><summary>${escapeHtml(category.label)} (${records.length})</summary><ul>${list}</ul></details>`;
}

function buildIndex() {
  const bundleWindow = {};
  const bundle = fs.readFileSync(bundlePath, 'utf8');
  new Function('window', bundle)(bundleWindow);

  const mapContext = {
    window: {},
    document: { getElementById: () => null, body: {} },
    MutationObserver: class { observe() {} disconnect() {} },
    requestAnimationFrame: () => {},
    setTimeout: () => {},
    console
  };
  const mapPins = vm.runInNewContext(`${fs.readFileSync(locationsPath, 'utf8')}\nMAP_PINS`, mapContext);
  const categories = [
    { label: 'Weapons', records: collectArrays(bundleWindow, /^WEAPON_/) },
    { label: 'Vehicles', records: collectArrays(bundleWindow, /^VEHICLE_/) },
    { label: 'Gun crates', records: collectArrays(bundleWindow, /^GUN_CRATE_/) },
    { label: 'Missions', records: collectArrays(bundleWindow, /^MISSIONS_/) },
    { label: 'Locations', records: mapPins },
    { label: 'NPCs', records: collectArrays(bundleWindow, /^NPC_/) },
    { label: 'Events', records: collectArrays(bundleWindow, /^EVENT_/) },
    { label: 'ATMs and vaults', records: [...(bundleWindow.ATMS_DATA || []), ...(bundleWindow.VAULTS_DATA || [])] },
    { label: 'Store', records: collectArrays(bundleWindow, /^STORE_/) },
    { label: 'Items', records: collectArrays(bundleWindow, /^ITEMS?_/) },
    { label: 'Valuables', records: collectArrays(bundleWindow, /^VALUABLES_/) },
    { label: 'Promo codes', records: [...(bundleWindow.PROMO_CODES_ACTIVE || []), ...(bundleWindow.PROMO_CODES_EXPIRED || [])] }
  ];

  const categoryHtml = categories.map(makeCategory).join('');
  return `<section class="home-data-index" aria-labelledby="home-data-index-title"><h2 id="home-data-index-title">Game Data Index</h2><p>Community-maintained records. Details may change with game updates.</p>${categoryHtml}</section>`;
}

function run() {
  let html = fs.readFileSync(indexPath, 'utf8');
  let start = html.indexOf(startMarker);
  let end = html.indexOf(endMarker, start + startMarker.length);

  if (start < 0 || end < 0) {
    const sectionStart = html.indexOf('<section class="home-data-index"');
    const closeStart = html.indexOf('</section>', sectionStart);
    if (sectionStart < 0 || closeStart < 0) throw new Error('Homepage data-index region not found.');
    const sectionEnd = closeStart + '</section>'.length;
    html = `${html.slice(0, sectionStart)}${startMarker}\n${html.slice(sectionStart, sectionEnd)}\n${endMarker}${html.slice(sectionEnd)}`;
    start = html.indexOf(startMarker);
    end = html.indexOf(endMarker, start + startMarker.length);
  }

  if (end < 0) throw new Error('Homepage data-index end marker not found.');
  html = `${html.slice(0, start + startMarker.length)}\n${buildIndex()}\n${html.slice(end)}`;
  fs.writeFileSync(indexPath, html, 'utf8');
  console.log('Generated static homepage data index.');
}

if (require.main === module) run();

module.exports = { buildIndex };
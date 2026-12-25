#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const templatePath = path.join(root, 'index.html');
const itemDataPath = path.join(root, 'items-data.json');
const categoryGuides = require('../js/data/category-guides.js');
const { parseUpgradeSubcategories } = require('./build-guides.js');
const { isIndexableItemContent } = require('./item-indexability.js');
const site = 'https://wantedrblx.com';

const routes = [
  {
    path: 'weapons', title: 'Weapons - Wanted Wiki',
    description: 'Compare Roblox Wanted weapons by damage, ammunition, fire rate, price, attachments and other recorded stats.',
    intro: 'A reference for comparing weapons before spending cash. Check damage by body region, ammunition, reload time, attachments and listed prices; values reflect the latest data maintained by the wiki community.',
    dataKey: 'weapons', guideKey: 'weapons', related: ['vehicles', 'gun-crates', 'missions']
  },
  {
    path: 'vehicles', title: 'Vehicles - Wanted Wiki',
    description: 'Compare Roblox Wanted vehicles using their listed prices, performance data, locations and other recorded details.',
    intro: 'Use the vehicle catalog to compare contract prices and recorded performance before choosing what to unlock. Vehicle availability and stats can change with game updates, so the wiki tracks the values currently documented by contributors.',
    dataKey: 'vehicles', guideKey: 'vehicles', related: ['weapons', 'locations', 'missions']
  },
  {
    path: 'missions', title: 'Missions - Wanted Wiki',
    description: 'Browse Roblox Wanted missions, difficulty, objectives, teams and rewards in one reference.',
    intro: 'Mission records bring together the objective, difficulty, team requirements and rewards where those details are known. Compare missions before starting, and use the listed difficulty as a guide rather than a guarantee of how a run will feel.',
    dataKey: 'missions', guideKey: 'missions', related: ['weapons', 'vehicles', 'promo-codes']
  },
  {
    path: 'locations', title: 'Locations - Wanted Wiki',
    description: 'Explore the Roblox Wanted map and find documented locations, landmarks and activity points.',
    intro: 'The location guide helps players orient themselves around the Wanted map and find documented landmarks and activity points. Open the interactive map for spatial browsing, and use the location records to identify what each point is used for.',
    guideKey: 'locations', related: ['atms', 'npcs', 'gun-crates']
  },
  {
    path: 'npcs', title: 'NPCs - Wanted Wiki',
    description: 'Find Roblox Wanted NPC roles, dialogue, services and documented locations.',
    intro: 'NPC entries explain who a character is, what service or interaction they provide, and where the wiki has documented finding them. This is useful when planning a sale, purchase or mission without searching the whole map.',
    dataKey: 'npcs', guideKey: 'npcs', related: ['locations', 'items', 'missions']
  },
  {
    path: 'atms', title: 'ATMs & Vaults - Wanted Wiki',
    description: 'Reference Roblox Wanted ATM and vault locations, types, cash limits and recorded details.',
    intro: 'This guide brings ATM and vault records together, including documented locations, types and cash limits. Use it to plan a route and distinguish ordinary cash points from vault activities; reported details are maintained as the game changes.',
    dataKey: 'atms', guideKey: 'atms', related: ['locations', 'valuables', 'missions']
  },
  {
    path: 'valuables', title: 'Valuables - Wanted Wiki',
    description: 'Compare Roblox Wanted valuables by rarity, weight, sell price and documented source.',
    intro: 'Valuables are easier to compare when their weight and sell price are considered together. Browse the recorded rarity, value and source details to decide what is worth carrying and where it can be sold.',
    dataKey: 'valuables', guideKey: 'valuables', related: ['npcs', 'locations', 'missions']
  },
  {
    path: 'gun-crates', title: 'Gun Crates - Wanted Wiki',
    description: 'Browse Roblox Wanted gun crates, contents, cooldowns, prices and known spawn locations.',
    intro: 'Gun crate records show which weapon is associated with each crate and include its known price, cooldown and location when those details have been verified. Compare the crate reward with direct weapon prices before making a detour.',
    dataKey: 'gun-crates', guideKey: 'gun-crates', related: ['weapons', 'locations', 'vehicles']
  },
  {
    path: 'store', title: 'Store - Wanted Wiki',
    description: 'Review Roblox Wanted store items, bundle contents and listed prices before purchasing.',
    intro: 'The store reference documents listed bundles and their contents so players can compare what an offer includes before purchasing. Prices and availability are controlled by the game and may change; verify the current offer in-game.',
    guideKey: 'store', related: ['items', 'vehicles', 'weapons']
  },
  {
    path: 'items', title: 'Items - Wanted Wiki',
    description: 'Browse Roblox Wanted items with recorded uses, descriptions, prices and related game data.',
    intro: 'Use the item catalog to look up tools and equipment by their documented purpose, price and related stats. Item details are collected from the game and updated by wiki contributors as new information is verified.',
    dataKey: 'items', guideKey: 'items', related: ['store', 'npcs', 'missions']
  },
  {
    path: 'promo-codes', title: 'Promo Codes - Wanted Wiki',
    description: 'Check Roblox Wanted promo code status, recorded rewards and update notes.',
    intro: 'Promo codes can expire or change without notice. The code list records the latest status checked by the wiki; a code marked active may still be subject to in-game limits, and expired codes are kept separate from currently usable rewards.',
    guideKey: 'promo-codes', related: ['events', 'tips-and-tricks', 'missions']
  },
  {
    path: 'tips-and-tricks', title: 'Tips and Tricks - Wanted Wiki',
    description: 'Practical Roblox Wanted guides for earning cash, choosing starter vehicles, missions and loot.',
    intro: 'These guides turn the wiki data into practical decisions: how to compare starter vehicles, plan mission progression, judge crate detours and think about loot weight versus selling value. Game strategies can change, so check the linked item and mission records alongside each tip.',
    guideKey: 'tips-and-tricks', related: ['missions', 'vehicles', 'valuables']
  },
  {
    path: 'creator-program', title: 'Become a Wiki Content Creator - Wanted Wiki',
    description: 'Learn the verified Wanted creator eligibility and how to apply to join the Wanted Wiki content creator team.',
    intro: 'Share your Wanted videos, streams, and original game content with the wiki community.',
    sections: [
      {
        title: 'Who can apply?',
        className: 'creator-program-eligibility',
        paragraphs: ['Applicants must already have the verified Wanted creator role in the official Wanted game community. The Wiki creator group is separate, and every application is reviewed by the Wanted Wiki team.']
      },
      {
        title: 'How to join',
        className: 'creator-program-steps',
        steps: [
          'Confirm that the official Wanted creator role is visible on your account in the game community.',
          'Join the Wanted Wiki Discord and contact a Wiki staff member about joining the creator team.',
          'Share your creator profile, examples of your Wanted content, and enough information for staff to confirm your official creator role.'
        ],
        paragraphs: ['The Wiki team reviews applications individually. If accepted, staff will explain how to join the Wiki\'s creator group. Applying does not guarantee acceptance.']
      }
    ],
    related: ['']
  },
  {
    path: 'events', title: 'Events - Wanted Wiki',
    description: 'Review Roblox Wanted event history, dates, rewards and participation details.',
    intro: 'Event records collect the dates, rewards and participation details that have been documented for Wanted. Past events can explain limited items and returning activities; current availability should always be confirmed in-game.',
    dataKey: 'events', guideKey: 'events', related: ['items', 'promo-codes', 'missions']
  },
  {
    path: 'about', title: 'About - Wanted Wiki',
    description: 'Who maintains Wanted Wiki and how game data is collected and updated.',
    intro: 'Wanted Wiki is an independent, fan-run reference site for the Roblox game Wanted.',
    policyRenderer: 'renderAbout',
    related: ['contact', 'disclaimer', 'privacy']
  },
  {
    path: 'contact', title: 'Contact - Wanted Wiki',
    description: 'How to contact the Wanted Wiki team or report outdated game stats.',
    intro: 'How to reach the Wanted Wiki team, report outdated stats, or ask about site policies.',
    policyRenderer: 'renderContact',
    related: ['about', 'disclaimer', 'privacy']
  },
  {
    path: 'disclaimer', title: 'Disclaimer - Wanted Wiki',
    description: 'Unofficial fan wiki disclaimer for Wanted Wiki.',
    intro: 'Wanted Wiki is an unofficial fan reference site not affiliated with Roblox or DevvGames.',
    policyRenderer: 'renderDisclaimer',
    related: ['about', 'contact', 'privacy']
  },
  {
    path: 'privacy', title: 'Privacy Policy - Wanted Wiki',
    description: 'Read the Wanted Wiki privacy policy covering advertising, cookies, local storage and third-party services.',
    intro: 'Read how Wanted Wiki handles advertising, cookies, browser storage and third-party services.',
    policyRenderer: 'renderPrivacy',
    related: ['about', 'contact', 'disclaimer']
  }
];

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function replaceMeta(html, selector, value) {
  const escaped = escapeHtml(value);
  return html.replace(selector, (_match, prefix, suffix) => `${prefix}${escaped}${suffix}`);
}

function makeCatalogDirectory(route, itemData, bundleData) {
  let entries = Object.entries(itemData[route.dataKey] || {})
    .map(([id, item]) => ({ id, ...item }));

  if (route.path === 'store') {
    entries = Object.entries(bundleData)
      .filter(([name, value]) => name.startsWith('STORE_') && Array.isArray(value))
      .flatMap(([, value]) => value)
      .map(item => ({
        n: item.name,
        d: item.description,
        s: { 'Robux price': item.robuxPrice }
      }));
  } else if (route.path === 'promo-codes') {
    entries = [...(bundleData.PROMO_CODES_ACTIVE || []), ...(bundleData.PROMO_CODES_EXPIRED || [])]
      .map(item => ({
        n: item.code,
        d: item.reward,
        s: { Status: item.active ? 'Active' : 'Inactive' }
      }));
  }

  entries = entries
    .sort((left, right) => left.n.localeCompare(right.n));
  if (!entries.length) return '';

  const rows = entries.map(item => {
    const description = String(item.d || '').trim();
    const stats = Object.entries(item.s || {})
      .filter(([, value]) => ['string', 'number'].includes(typeof value) && String(value).trim())
      .filter(([, value]) => !['?', '? - ?', 'Unknown', 'Nowhere'].includes(String(value).trim()))
      .map(([label, value]) => `${label}: ${value}`)
      .join(' · ');
    const detail = [description, stats].filter(Boolean).join(' ');
    const itemName = route.dataKey && item.id
      ? `<a href="/item/${encodeURIComponent(route.dataKey)}/${encodeURIComponent(item.id)}/">${escapeHtml(item.n)}</a>`
      : `<strong>${escapeHtml(item.n)}</strong>`;
    return `      <li>${itemName}${detail ? `: ${escapeHtml(detail)}` : ''}</li>`;
  }).join('\n');

  return `\n        <section aria-labelledby="route-catalog-title">\n          <h2 id="route-catalog-title">Documented catalog (${entries.length} entries)</h2>\n          <ul>\n${rows}\n          </ul>\n        </section>`;
}

function makeCategoryGuides(route) {
  const sections = categoryGuides[route.guideKey] || [];
  if (!sections.length) return '';
  const renderedSections = sections.map((section, index) => {
    const sectionId = `route-guide-${route.path}-${index}`;
    const steps = section.steps?.length ? `<ol>${section.steps.map(step => `<li>${escapeHtml(step)}</li>`).join('')}</ol>` : '';
    const paragraphs = section.paragraphs.map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join('');
    const links = section.links?.length ? `<p class="wiki-guide-sources"><strong>${escapeHtml(section.linkLabel || 'Related reference:')}</strong> ${section.links.map(link => `<a href="${escapeHtml(link.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)}</a>`).join(' · ')}</p>` : '';
    return `<section class="tips-guide-section" aria-labelledby="${sectionId}"><h2 id="${sectionId}">${escapeHtml(section.title)}</h2>${steps}${paragraphs}${links}</section>`;
  }).join('');
  return `<div class="wiki-reference-guides">${renderedSections}</div>`;
}

function makeRouteSections(route) {
  return (route.sections || []).map(section => {
    const steps = section.steps?.length
      ? `<ol>${section.steps.map(step => `<li>${escapeHtml(step)}</li>`).join('')}</ol>`
      : '';
    const paragraphs = (section.paragraphs || []).map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join('');
    return `<section${section.className ? ` class="${escapeHtml(section.className)}"` : ''} aria-labelledby="${escapeHtml(route.path)}-${escapeHtml(section.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}"><h2 id="${escapeHtml(route.path)}-${escapeHtml(section.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}">${escapeHtml(section.title)}</h2>${steps}${paragraphs}</section>`;
  }).join('');
}

function replaceStaticHero(html, content) {
  const marker = '<div id="static-hero-shell"';
  const start = html.indexOf(marker);
  if (start < 0) return html;

  const openingEnd = html.indexOf('>', start);
  if (openingEnd < 0) return html;

  const tags = /<\/?div\b[^>]*>/gi;
  tags.lastIndex = start;
  let depth = 0;
  let match;
  while ((match = tags.exec(html))) {
    if (match.index < start) continue;
    depth += match[0].startsWith('</') ? -1 : 1;
    if (depth === 0) {
      return `${html.slice(0, start)}${content}${html.slice(tags.lastIndex)}`;
    }
  }
  return html;
}

function hasIndexableItemContent(item) {
  return isIndexableItemContent(item);
}

function stripAdContainers(html) {
  return html.replace(/\s*<div class="wiki-ad\b[\s\S]*?<\/div>/gi, '');
}

function formatCash(num) {
  return typeof num === 'number' && Number.isFinite(num)
    ? `$${num.toLocaleString('en-US')}`
    : null;
}

function makeItemContextSection(category, id, item, itemData = {}, upgradesByType = new Map()) {
  const blocks = [];

  if (category === 'gun-crates') {
    const weaponName = String(item.s?.Contents || '').trim();
    const weaponEntry = Object.entries(itemData.weapons || {})
      .find(([, w]) => String(w.n || '').toLowerCase() === weaponName.toLowerCase());
    if (weaponEntry) {
      const [wId, w] = weaponEntry;
      const price = formatCash(w.s?.Price);
      const cooldown = item.s?.Cooldown ? ` on a ${item.s.Cooldown} cooldown` : '';
      blocks.push(`<p>This crate drops the <a href="/item/weapons/${encodeURIComponent(wId)}/">${escapeHtml(w.n)}</a>${price ? `, which has a listed shop price of ${escapeHtml(price)}` : ''}${escapeHtml(cooldown)}. Compare all crates in the <a href="/guides/gun-crates-vs-buying/">Gun Crates vs Buying</a> guide.</p>`);
    }
  } else if (category === 'weapons') {
    const crateEntry = Object.entries(itemData['gun-crates'] || {})
      .find(([, c]) => String(c.s?.Contents || '').toLowerCase() === String(item.n || '').toLowerCase());
    if (crateEntry) {
      const [cId, c] = crateEntry;
      const loc = c.s?.Location ? ` at ${c.s.Location}` : '';
      const cd = c.s?.Cooldown ? ` (${c.s.Cooldown} cooldown)` : '';
      blocks.push(`<p>Also available from the <a href="/item/gun-crates/${encodeURIComponent(cId)}/">${escapeHtml(c.n)}</a>${escapeHtml(loc)}${escapeHtml(cd)}.</p>`);
    }
    const cat = item.s?.Category;
    const peers = Object.entries(itemData.weapons || {})
      .filter(([peerId, peer]) => peerId !== id && cat && peer.s?.Category === cat)
      .sort((a, b) => (typeof a[1].s?.Price === 'number' ? a[1].s.Price : 1e12) - (typeof b[1].s?.Price === 'number' ? b[1].s.Price : 1e12))
      .slice(0, 4);
    if (peers.length) {
      blocks.push(`<h3>More ${escapeHtml(cat)} weapons</h3><ul>${peers.map(([peerId, peer]) => {
        const p = formatCash(peer.s?.Price);
        return `<li><a href="/item/weapons/${encodeURIComponent(peerId)}/">${escapeHtml(peer.n)}</a>${p ? ` — ${escapeHtml(p)}` : ''}</li>`;
      }).join('')}</ul><p><a href="/guides/weapons-by-price/">Compare all weapons by price</a></p>`);
    }
  } else if (category === 'vehicles') {
    const vType = item.s?.vehicleType;
    const upgrade = vType ? upgradesByType.get(vType) : null;
    if (upgrade) {
      const parts = [
        upgrade.engineRace ? `Race Engine: ${upgrade.engineRace.bonus} (${upgrade.engineRace.price})` : null,
        upgrade.transRace ? `Race Transmission: ${upgrade.transRace.bonus} (${upgrade.transRace.price})` : null,
        upgrade.brakesRace ? `Race Brakes: ${upgrade.brakesRace.bonus} (${upgrade.brakesRace.price})` : null,
        upgrade.armorHeavy ? `Heavy Armor: ${upgrade.armorHeavy.bonus} (${upgrade.armorHeavy.price})` : null
      ].filter(Boolean);
      if (parts.length) {
        blocks.push(`<h3>${escapeHtml(vType)} class top-tier upgrades</h3><ul>${parts.map(line => `<li>${escapeHtml(line)}</li>`).join('')}</ul><p><a href="/guides/car-upgrade-costs/">View full upgrade cost table</a></p>`);
      }
    }
    const cat = item.s?.Category;
    const peers = Object.entries(itemData.vehicles || {})
      .filter(([peerId, peer]) => peerId !== id && cat && peer.s?.Category === cat)
      .slice(0, 4);
    if (peers.length) {
      blocks.push(`<h3>Other ${escapeHtml(cat)} vehicles</h3><ul>${peers.map(([peerId, peer]) => {
        const p = formatCash(peer.s?.Price);
        return `<li><a href="/item/vehicles/${encodeURIComponent(peerId)}/">${escapeHtml(peer.n)}</a>${p ? ` — ${escapeHtml(p)}` : ''}</li>`;
      }).join('')}</ul><p><a href="/guides/starter-vehicles/">Compare buyable vehicles by budget</a></p>`);
    }
  } else if (category === 'missions') {
    const issuer = item.s?.['Mission Type'];
    const peers = Object.entries(itemData.missions || {})
      .filter(([peerId, peer]) => peerId !== id && issuer && peer.s?.['Mission Type'] === issuer)
      .slice(0, 4);
    if (peers.length) {
      blocks.push(`<h3>More ${escapeHtml(issuer)} missions</h3><ul>${peers.map(([peerId, peer]) => {
        const diff = peer.s?.Difficulty ? ` (${peer.s.Difficulty})` : '';
        return `<li><a href="/item/missions/${encodeURIComponent(peerId)}/">${escapeHtml(peer.n)}</a>${escapeHtml(diff)}</li>`;
      }).join('')}</ul>`);
    }
    const seriesMatch = String(item.n || '').match(/^(.*?)\s*-\s*Part\s+(\d+)$/i);
    if (seriesMatch) {
      const seriesName = seriesMatch[1].trim();
      const currentPart = Number(seriesMatch[2]);
      const series = Object.entries(itemData.missions || {}).map(([peerId, peer]) => {
        const peerMatch = String(peer.n || '').match(/^(.*?)\s*-\s*Part\s+(\d+)$/i);
        return peerMatch && peerMatch[1].trim().toLowerCase() === seriesName.toLowerCase()
          ? { id: peerId, item: peer, part: Number(peerMatch[2]) }
          : null;
      }).filter(Boolean).sort((a, b) => a.part - b.part);
      if (series.length > 1) {
        blocks.push(`<h3>${escapeHtml(seriesName)} sequence</h3><p>This is Part ${currentPart} of ${series.length}. Compare each stage's recorded reward and requirement before choosing where to continue.</p><ol>${series.map(stage => `<li><a href="/item/missions/${encodeURIComponent(stage.id)}/">Part ${stage.part}</a>${stage.item.s?.Reward ? ` — ${escapeHtml(stage.item.s.Reward)}` : ''}</li>`).join('')}</ol>`);
      }
    }
  } else if (category === 'valuables') {
    const price = Number(item.s?.Price);
    const weight = Number(item.s?.Weight);
    const subcategory = String(item.s?.Category || '').trim();
    const comparable = Object.values(itemData.valuables || {}).filter(value => {
      const peerPrice = Number(value.s?.Price);
      const peerWeight = Number(value.s?.Weight);
      return Number.isFinite(peerPrice) && peerPrice > 0
        && Number.isFinite(peerWeight) && peerWeight > 0
        && (!subcategory || value.s?.Category === subcategory);
    });
    if (Number.isFinite(price) && price > 0 && Number.isFinite(weight) && weight > 0 && comparable.length) {
      const valuePerKg = price / weight;
      const rank = 1 + comparable.filter(value => Number(value.s.Price) / Number(value.s.Weight) > valuePerKg).length;
      const categoryName = subcategory || 'valuables';
      blocks.push(`<h3>Carry-value comparison</h3><p>The recorded price of ${escapeHtml(formatCash(price))} over ${escapeHtml(weight)} kg equals ${escapeHtml(formatCash(Math.round(valuePerKg)))} per kg. That ranks ${rank} of ${comparable.length} ${escapeHtml(categoryName)} records with both price and weight available. This comparison uses listed values only; it does not account for availability, route risk, or contract bonuses.</p><p><a href="/guides/">See the wiki's comparison guides</a></p>`);
    }
  }

  if (!blocks.length) return '';
  return `<section class="ip-body" aria-labelledby="item-related-title"><h2 id="item-related-title">Related wiki data</h2>${blocks.join('')}</section>`;
}

function makeItemProvenanceNote(item) {
  const provenance = item.p || {};
  const source = provenance.source
    ? `Source: ${escapeHtml(provenance.source)}`
    : 'Source: community-maintained wiki record; item-specific source not recorded';
  const verifiedAt = provenance.verifiedAt
    ? `Last verified: ${escapeHtml(provenance.verifiedAt)}`
    : 'Last verified: date not recorded';
  const verifiedBy = provenance.verifiedBy ? ` by ${escapeHtml(provenance.verifiedBy)}` : '';
  return `<p class="ip-data-note">${source}. ${verifiedAt}${verifiedBy}. <a href="/contact/">Report a correction</a>.</p>`;
}

function makeItemStaticContent(category, item, contextHtml = '') {
  const categoryRoute = routes.find(route => route.path === category);
  const categoryLabel = categoryRoute ? categoryRoute.title.split(' - ')[0] : category;
  const description = String(item.d || '').trim();
  const objective = String(item.s?.['How to Complete'] || '').trim();
  const tips = String(item.s?.['Tips and Info'] || '').trim();
  const stats = Object.entries(item.s || {})
    .filter(([label, value]) => label !== 'How to Complete' && label !== 'Tips and Info' && ['string', 'number'].includes(typeof value) && String(value).trim())
    .filter(([, value]) => !['?', '? - ?', 'Unknown', 'Nowhere'].includes(String(value).trim()))
    .map(([label, value]) => `<div class="val-stat"><dt class="val-stat-label">${escapeHtml(label)}</dt><dd class="val-stat-value">${escapeHtml(value)}</dd></div>`)
    .join('');
  const image = item.i || `${site}/images/logo.webp`;
  const breadcrumbs = `<nav class="ip-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span class="ip-breadcrumb-sep">/</span><a href="/${escapeHtml(category)}/">${escapeHtml(categoryLabel)}</a><span class="ip-breadcrumb-sep">/</span><span class="ip-breadcrumb-current">${escapeHtml(item.n)}</span></nav>`;
  const details = stats
    ? `<section class="ip-body" aria-labelledby="item-details-title"><h2 id="item-details-title">Recorded details</h2><dl>${stats}</dl></section>`
    : '';
  const objectiveSection = objective
    ? `<section class="ip-body" aria-labelledby="item-objective-title"><h2 id="item-objective-title">How to Complete</h2><p>${escapeHtml(objective)}</p></section>`
    : '';
  const tipsSection = tips
    ? `<section class="ip-body" aria-labelledby="item-tips-title"><h2 id="item-tips-title">Tips and Info</h2><p>${escapeHtml(tips)}</p></section>`
    : '';

  return `<article class="ip-wrap">${breadcrumbs}<header class="ip-hero sidebar-box"><div class="ip-hero-img-wrap"><img class="ip-hero-img" src="${escapeHtml(image)}" alt="${escapeHtml(item.n)}" width="320" height="320" fetchpriority="high"></div><div class="ip-hero-info"><h1 class="ip-title">${escapeHtml(item.n)}</h1></div></header><div class="ip-body">${description ? `<p>${escapeHtml(description)}</p>` : ''}</div>${objectiveSection}${details}${tipsSection}${contextHtml}${makeItemProvenanceNote(item)}</article>`;
}

function buildItemRoute(template, category, id, item, itemData = {}, upgradesByType = new Map()) {
  const canonical = `${site}/item/${encodeURIComponent(category)}/${encodeURIComponent(id)}/`;
  const title = `${item.n} - Wanted Wiki`;
  const stats = Object.entries(item.s || {})
    .filter(([, value]) => ['string', 'number'].includes(typeof value) && String(value).trim())
    .filter(([, value]) => !['?', '? - ?', 'Unknown', 'Nowhere'].includes(String(value).trim()))
    .slice(0, 4)
    .map(([label, value]) => `${label}: ${value}`);
  const description = String(item.d || '').trim()
    || `${item.n} details for Roblox Wanted${stats.length ? `: ${stats.join('; ')}` : ''}.`;
  const image = item.i || `${site}/images/logo.webp`;
  const indexable = hasIndexableItemContent(item);
  const robots = indexable ? 'index, follow' : 'noindex, follow';
  const contextHtml = makeItemContextSection(category, id, item, itemData, upgradesByType);
  let html = template
    .replace('<head>', '<head>\n    <base href="../../../">')
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace(/(<link rel="canonical" href=")[^"]*(">)/, `$1${canonical}$2`);

  html = replaceMeta(html, /(<meta name="description"\s+content=")[^"]*(">)/, description);
  html = replaceMeta(html, /(<meta property="og:title"\s+content=")[^"]*(">)/, title);
  html = replaceMeta(html, /(<meta name="twitter:title"\s+content=")[^"]*(">)/, title);
  html = replaceMeta(html, /(<meta property="og:description"\s+content=")[^"]*(">)/, description);
  html = replaceMeta(html, /(<meta name="twitter:description"\s+content=")[^"]*(">)/, description);
  html = html.replace(/(<meta property="og:url"\s+content=")[^"]*(">)/, `$1${canonical}$2`);
  html = html.replace(/(<meta property="og:image"\s+content=")[^"]*(">)/, `$1${escapeHtml(image)}$2`);
  html = html.replace(/(<meta name="twitter:image"\s+content=")[^"]*(">)/, `$1${escapeHtml(image)}$2`);
  html = html.replace(/(<meta name="robots"\s+content=")[^"]*(">)/, `$1${robots}$2`);
  html = replaceStaticHero(html, makeItemStaticContent(category, item, contextHtml));
  html = html.replace(/js\/data-bundle\.js/g, `js/data-bundles/${category}.js`);
  if (!indexable) html = stripAdContainers(html);
  return html;
}

function loadPolicyRenderers() {
  const policyPath = path.join(root, 'js', 'tabs', 'privacy.js');
  if (!fs.existsSync(policyPath)) return {};
  const context = {};
  vm.runInNewContext(fs.readFileSync(policyPath, 'utf8'), context);
  return context;
}

function buildRoute(template, route, itemData, bundleData = {}, policyRenderers = {}) {
  const routeUrl = `/${route.path}/`;
  const title = route.title;
  const description = route.description;
  let html = template
    .replace(/<!DOCTYPE html>/i, '<!DOCTYPE html>\n<!-- Generated by scripts/build-static-routes.js. Edit the generator, not this file. -->')
    .replace('<head>', '<head>\n    <base href="../">')
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace(/(<link rel="canonical" href=")[^"]*(">)/, `$1${site}${routeUrl}$2`);

  html = replaceMeta(html, /(<meta name="description"\s+content=")[^"]*(">)/, description);
  html = replaceMeta(html, /(<meta property="og:title"\s+content=")[^"]*(">)/, title);
  html = replaceMeta(html, /(<meta name="twitter:title"\s+content=")[^"]*(">)/, title);
  html = replaceMeta(html, /(<meta property="og:description"\s+content=")[^"]*(">)/, description);
  html = replaceMeta(html, /(<meta name="twitter:description"\s+content=")[^"]*(">)/, description);
  html = html.replace(/(<meta property="og:url"\s+content=")[^"]*(">)/, `$1${site}${routeUrl}$2`);

  const relatedLinks = route.related.map(id => {
    const related = routes.find(candidate => candidate.path === id);
    const relatedPath = id ? `${id}/` : '';
    return `<a href="/${relatedPath}">${escapeHtml(related ? related.title.split(' - ')[0] : 'Home')}</a>`;
  }).join('\n            ');
  const routeSections = makeRouteSections(route);
  const categoryGuide = makeCategoryGuides(route);
  const catalogDirectory = makeCatalogDirectory(route, itemData, bundleData);
  const policyHtml = route.policyRenderer && typeof policyRenderers[route.policyRenderer] === 'function'
    ? policyRenderers[route.policyRenderer]()
    : null;
  const staticContent = policyHtml
    ? policyHtml
    : route.path === 'creator-program'
      ? `<article class="creator-program-page"><header class="creator-program-header"><h1>${escapeHtml(title.split(' - ')[0])}</h1><p>${escapeHtml(route.intro)}</p></header>${routeSections}<footer class="creator-program-action"><p>Already verified by the official Wanted community?</p><a class="creator-program-discord" href="https://discord.gg/3NqFCz5sRx" target="_blank" rel="noopener">Open Wanted Wiki Discord</a></footer></article>`
      : route.path === 'promo-codes'
        ? `<section class="route-intro">${catalogDirectory}${categoryGuide}</section>`
        : `<section class="route-intro">\n          <p>WANTED WIKI REFERENCE</p>\n          <h1>${escapeHtml(title.split(' - ')[0])}</h1>\n          <p>${escapeHtml(route.intro)}</p>${catalogDirectory}${routeSections}${categoryGuide}\n          <nav aria-label="Related wiki guides">\n            ${relatedLinks}\n          </nav>\n        </section>`;
  html = replaceStaticHero(html, staticContent);

  html = html.replace(/(href|src)="\/([^\"]*)"/g, (_match, attribute, target) =>
    `${attribute}="${target || './'}"`
  );
  const bundleCategory = route.path === 'home' ? 'shared' : route.path;
  html = html.replace(/js\/data-bundle\.js/g, `js/data-bundles/${bundleCategory}.js`);
  if (['privacy', 'about', 'contact', 'disclaimer', 'creator-program'].includes(route.path)) {
    html = stripAdContainers(html);
  }
  return html;
}

function run() {
  const template = fs.readFileSync(templatePath, 'utf8');
  const itemData = JSON.parse(fs.readFileSync(itemDataPath, 'utf8'));
  const bundleWindow = {};
  const bundlePath = path.join(root, 'js', 'data-bundle.js');
  if (fs.existsSync(bundlePath)) {
    const loadBundle = new Function('window', fs.readFileSync(bundlePath, 'utf8'));
    loadBundle(bundleWindow);
  }
  const policyRenderers = loadPolicyRenderers();
  for (const route of routes) {
    const outputDir = path.join(root, route.path);
    fs.mkdirSync(outputDir, { recursive: true });
    fs.writeFileSync(path.join(outputDir, 'index.html'), buildRoute(template, route, itemData, bundleWindow, policyRenderers), 'utf8');
  }
  const upgradesByType = new Map(parseUpgradeSubcategories().map(sc => [sc.name, sc]));
  let itemPages = 0;
  for (const [category, categoryItems] of Object.entries(itemData)) {
    for (const [id, item] of Object.entries(categoryItems)) {
      if (!/^[a-z0-9-]+$/i.test(id)) continue;
      const outputDir = path.join(root, 'item', category, id);
      fs.mkdirSync(outputDir, { recursive: true });
      fs.writeFileSync(path.join(outputDir, 'index.html'), buildItemRoute(template, category, id, item, itemData, upgradesByType), 'utf8');
      itemPages++;
    }
  }
  console.log(`Generated ${routes.length} static routes.`);
  console.log(`Generated ${itemPages} static item pages.`);
}

if (require.main === module) run();

module.exports = { buildRoute, buildItemRoute, hasIndexableItemContent, routes };
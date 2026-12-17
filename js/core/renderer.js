let _cardIdCounter = 0;

const CARD_IMG_EXT = 'webp';

const buildStatRow = ({ label, value }) => {
  if (!value && value !== 0) return '';
  return `<div class="val-stat"><span class="val-stat-label">${label}</span><span class="val-stat-value">${value}</span></div>`;
};

function makeUniversalCard(item, opts = {}) {
  const name = item.name || item.title || item.code || '';
  const slug = item.id || generateSlug(name);
  const imgSlug = opts.folder === 'missions' ? item.image : (item.image || slug);
  const ext = opts.ext || CARD_IMG_EXT;
  const folder = opts.folder || '';
  const imgSrc = assetUrl(folder ? `images/${folder}/${imgSlug}.${ext}` : `images/${imgSlug}.${ext}`);
  const codeText = opts.codeText || null;

  const rarityKey = opts.rarityKey;
  const rarity = rarityKey ? (RARITIES[rarityKey] || DIFFICULTIES[rarityKey] || TEAMS[rarityKey]) : null;
  const rarityName = rarity ? rarity.name : '';
  const rarityClass = rarity ? rarity.class : '';

  const accentStyle = opts.accentColor
    ? `style="background:${opts.accentColor};box-shadow:0 0 6px ${opts.accentColor};"`
    : '';

  let dateTagHtml = '';
  if (opts.dateTag) {
    const dc = opts.dateColor ? `color:${opts.dateColor};` : '';
    const ds = opts.dateOutline ? `border-color:${opts.dateOutline};box-shadow:0 0 8px ${opts.dateOutline};text-shadow:0 0 5px ${opts.dateOutline};` : '';
    dateTagHtml = `<span class="val-rarity-tag" style="${dc}${ds}">${opts.dateTag}</span>`;
  }

  const cardId = `card-${slug}-${++_cardIdCounter}`;

  const visibleRows = (opts.visibleStats || []).map(buildStatRow).join('');
  const hiddenRows = (opts.hiddenStats || []).map(buildStatRow).join('');

  const hasHidden = hiddenRows.trim() !== '' || (opts.extraBodyHtml || '').trim() !== '';
  const hiddenBlock = hasHidden ? `<div class="val-hidden" id="${cardId}-details">${hiddenRows}${opts.extraBodyHtml || ''}</div>` : '';
  const toggleBtn = '';

  const overlayHtml = opts.overlayHtml || '';
  const overlayLabel = opts.overlayLabel || 'VIEW';

  const overlayBtn = overlayHtml
    ? `<button class="val-overlay-btn" onclick="toggleValCardOverlay(this)">${overlayLabel}</button>`
    : '';

  const overlayPanel = overlayHtml ? `
    <div class="val-overlay-panel">
      <button class="val-overlay-close" onclick="toggleValCardOverlay(this)">✕ Close</button>
      <div class="val-overlay-title">${overlayLabel}</div>
      <div class="val-overlay-body">${overlayHtml}</div>
    </div>` : '';

  const headlineHtml = opts.headlineHtml || '';
  const badgeHtml = opts.badgeHtml || '';
  const displayName = opts.displayName || name;
  const wideClass = opts.wide ? ' val-card-wide' : '';

  const itemCategory = opts.itemCategory || null;
  const seeMoreBtn = (itemCategory && typeof makeSeeMoreBtn === 'function')
    ? makeSeeMoreBtn(itemCategory, item)
    : '';

  return `
    <div class="val-card${wideClass}" data-rarity="${rarityKey || ''}">
      <div class="val-rarity-bar ${rarityClass}" ${accentStyle}></div>
      <div class="val-img-wrap">
        ${codeText
      ? (() => {
        const fs = Math.max(0.55, Math.min(1.8, 9 / codeText.length)) + 'rem';
        return `<div class="val-code-display" style="--code-accent:${opts.accentColor || '#fff'};"><span class="val-code-text" style="font-size:${fs};">${codeText}</span></div>`;
      })()
      : `<img src="${imgSrc}" alt="${name}" loading="lazy" class="val-img"
          onerror="this.onerror=null;this.src='${assetUrl('images/logo.webp')}';this.classList.add('val-img-fallback');">`
    }
        ${rarityName && !opts.dateTag ? `<span class="val-rarity-tag ${rarityClass}">${rarityName}</span>` : ''}
        ${dateTagHtml}
        ${badgeHtml}
        ${overlayBtn}
      </div>
      <div class="val-body">
        ${headlineHtml}
        <h3 class="val-name">${displayName}</h3>
        ${visibleRows}
        ${hiddenBlock}
        ${toggleBtn}
        ${seeMoreBtn}
      </div>
      ${overlayPanel}
    </div>`;
}

function toggleValCardOverlay(btn) {
  const card = btn.closest('.val-card');
  if (!card) return;
  const panel = card.querySelector('.val-overlay-panel');
  if (panel) panel.classList.toggle('active');
}

function renderCard(item, rarityKey, content, folder = null) {
  return makeUniversalCard(item, { folder, rarityKey, extraBodyHtml: content });
}

function renderCardJPG(item, rarityKey, content, folder = null) {
  return makeUniversalCard(item, { folder, rarityKey, extraBodyHtml: content });
}

function renderPriceTag(price) {
  const html = formatPrice(price);
  if (!html) return '';
  return `<div class="val-price-row"><span class="val-price-label">Contract Price</span><span class="val-price-value">${html}</span></div>`;
}

function renderSortButtons(buttons, activeSort) {
  return `<div class="sort-buttons" role="group" aria-label="Sort">${buttons.map(btn => `<button type="button" class="sort-btn ${activeSort === btn.value ? 'active' : ''}" aria-pressed="${activeSort === btn.value}" onclick="${btn.onClick}">${btn.label}</button>`).join('')}</div>`;
}

function scrollToPageSection(id) {
  const target = document.getElementById(id);
  if (!target) return;
  const behavior = window.matchMedia('(max-width: 700px)').matches ? 'auto' : 'smooth';
  target.scrollIntoView({ behavior, block: 'start' });
}
window.scrollToPageSection = scrollToPageSection;

function renderPage(title, sortButtons, cards, disclaimer = null) {
  return `<h2>${title}</h2>${disclaimer ? `<div class="page-disclaimer">${disclaimer}</div>` : ''}${sortButtons}<div class="val-grid">${cards.join('')}</div>`;
}

function renderStat(label, value) {
  if (value === undefined || value === null || value === '' || value === '?' || value === '? - ?') return '';
  return `<div class="val-stat"><span class="val-stat-label">${label}</span><span class="val-stat-value">${value}</span></div>`;
}

function renderStatSuffix(label, val, suffix) {
  return val !== undefined && val !== null ? renderStat(label, `${val}${suffix}`) : '';
}

function renderExpandableCard(item, rarityKey, visibleContent, hiddenContent, ext = CARD_IMG_EXT, folder = null) {
  return makeUniversalCard(item, {
    folder, rarityKey, ext,
    extraBodyHtml: `${visibleContent || ''}${hiddenContent || ''}`,
    showButton: (hiddenContent || '').trim() !== ''
  });
}

function renderExpandableCardJPG(item, rarityKey, visibleContent, hiddenContent, folder = null) {
  return renderExpandableCard(item, rarityKey, visibleContent, hiddenContent, CARD_IMG_EXT, folder);
}

function renderExpandableCardPNG(item, rarityKey, visibleContent, hiddenContent, folder = null) {
  return renderExpandableCard(item, rarityKey, visibleContent, hiddenContent, 'png', folder);
}

function toggleCardOverlay(btn) {
  toggleValCardOverlay(btn);
}

function toggleAttachmentCategory(headerEl) {
  const group = headerEl.closest('.attachment-group');
  if (group) {
    const isOpen = group.classList.toggle('open');
    headerEl.setAttribute('aria-expanded', String(isOpen));
  }
}

function attachmentGroupHtml(category, itemsHtml) {
  return `<div class="attachment-group"><button type="button" class="attachment-category-header" aria-expanded="false" onclick="toggleAttachmentCategory(this)"><span>${category}</span><span class="attachment-chevron">▼</span></button><div class="attachment-category-items">${itemsHtml}</div></div>`;
}

function renderNPCCard(item, rarityKey, visibleContent, hiddenContent, folder = 'npcs') {
  const dialogueData = item.dialogue;
  const hasDialogues = dialogueData && Object.keys(dialogueData).length > 0;

  if (!hasDialogues) {
    return renderExpandableCardJPG(item, rarityKey, visibleContent, hiddenContent, folder);
  }

  const dialoguesHTML = Object.entries(dialogueData).map(([category, items]) => {
    if (!items || items.length === 0) return '';
    const itemsHTML = items.map(d => `<div class="card-overlay-item"><p style="white-space:normal;line-height:1.5;word-break:break-word;">${d.title ? `<strong>${d.title}:</strong> ` : ''}${d.dialogue}</p></div>`).join('');
    return attachmentGroupHtml(category, itemsHTML);
  }).join('');

  return makeUniversalCard(item, {
    folder, rarityKey,
    extraBodyHtml: `${visibleContent || ''}${hiddenContent || ''}`,
    showButton: item.showMoreButton !== false && (hiddenContent || '').trim() !== '',
    overlayHtml: dialoguesHTML,
    overlayLabel: 'DIALOGUES'
  });
}

function renderWeaponCard(item, rarityKey, visibleContent, hiddenContent, folder = 'weapons') {
  const hasAttachments = item.attachments && Object.keys(item.attachments).length > 0;

  if (!hasAttachments) {
    return renderExpandableCardJPG(item, rarityKey, visibleContent, hiddenContent, folder);
  }

  const attachmentsHTML = Object.entries(item.attachments || {}).map(([category, items]) => {
    if (!items || items.length === 0) return '';
    const itemsHTML = items.map(att => `<div class="card-overlay-item"><p><strong>${att.name}:</strong> ${att.price === 0 ? `<span style="color:#666">Free</span>` : formatPrice(att.price)}</p></div>`).join('');
    return attachmentGroupHtml(category, itemsHTML);
  }).join('');

  const contractHtml = formatPrice(item.price?.buy ?? item.contractPrice);
  const headlineHtml = contractHtml ? `<div class="val-price-row"><span class="val-price-label">Contract Price</span><span class="val-price-value">${contractHtml}</span></div>` : '';

  return makeUniversalCard(item, {
    folder, rarityKey,
    headlineHtml,
    extraBodyHtml: `${visibleContent || ''}${hiddenContent || ''}`,
    showButton: item.showMoreButton !== false && (hiddenContent || '').trim() !== '',
    overlayHtml: attachmentsHTML,
    overlayLabel: 'ATTACHMENTS'
  });
}

function renderEventCard(item, visibleContent, hiddenContent, folder = 'events') {
  const name = item.title || item.name || '';
  const imgSlug = item.image || item.id || generateSlug(name);
  const cardId = `card-${imgSlug}-${++_cardIdCounter}`;
  const imgSrc = assetUrl(`images/${folder}/${imgSlug}.${CARD_IMG_EXT}`);

  const dc = item.dateColor ? `color:${item.dateColor};` : '';
  const ds = item.dateOutline ? `border-color:${item.dateOutline};box-shadow:0 0 8px ${item.dateOutline};text-shadow:0 0 5px ${item.dateOutline};` : '';
  const dateTagHtml = item.date ? `<span class="val-rarity-tag" style="${dc}${ds}">${item.date}</span>` : '';

  const hasHidden = (hiddenContent || '').trim() !== '';
  const hiddenBlock = hasHidden ? `<div class="val-hidden" id="${cardId}-details">${hiddenContent}</div>` : '';
  const toggleBtn = '';

  return `
    <div class="val-card val-card-wide">
      <div class="val-rarity-bar" style="background:linear-gradient(90deg,${item.dateOutline || '#fff'},${item.dateColor || '#fff'},${item.dateOutline || '#fff'});"></div>
      <div class="val-img-wrap">
        <img src="${imgSrc}" alt="${name}" loading="lazy" class="val-img" style="object-fit:cover;"
          onerror="this.onerror=null;this.src='${assetUrl('images/logo.webp')}';this.classList.add('val-img-fallback');">
        ${dateTagHtml}
      </div>
      <div class="val-body">
        <h3 class="val-name">${name}</h3>
        ${visibleContent || ''}
        ${hiddenBlock}
        ${toggleBtn}
      </div>
    </div>`;
}
const DONATION_GOAL = {
    current: 0,
    target: 20,
    currency: '$'
};

const UPDATES = [
    { version: "D.07/M.11/Y.2026", description: "Military Bunker", color: "rgb(255, 0, 0)", color2: "rgb(255, 128, 0)" },
    { version: "D.07/M.11/Y.2026", description: "Bag Skins Update & New Car", color: "rgb(255, 89, 0)", color2: "rgb(34, 255, 0)" },
    { version: "D.04/M.10/Y.2026", description: "Money Laundering Update", color: "rgb(255, 255, 255)", color2: "rgb(73, 94, 255)" },
    { version: "D.05/M.09/Y.2026", description: "Motorcycle Update", color: "rgb(255, 60, 0)", color2: "rgb(161, 179, 0)" },
    { version: "D.15/M.08/Y.2026", description: "Evidence Room Update", color: "rgb(0, 42, 255)", color2: "rgb(179, 140, 0)" },
    { version: "D.26/M.07/Y.2026", description: "Police Update", color: "#0091ffff", color2: "#0056b3ff" },
];

const COUNTDOWN_TARGET = new Date('2026-11-21T21:00:00+03:00');
const VAULT_GUESSER_OPTIONS = ['Regular Vault', 'Silver Vault', 'Gold Vault', 'Sapphire Vault', 'Ruby Vault', 'Emerald Vault', 'Amethyst Vault'];
const VAULT_GUESSER_WEIGHTS = [5354, 2634, 1696, 219, 61, 28, 9];
const VAULT_GUESSER_META = {
    'Regular Vault': { image: 'images/atms/regular-vault.webp', color: '#a7b2bf' },
    'Silver Vault': { image: 'images/atms/silver-vault.webp', color: '#dfe7f0' },
    'Gold Vault': { image: 'images/atms/gold-vault.webp', color: '#f5c542' },
    'Sapphire Vault': { image: 'images/atms/sapphire-vault.webp', color: '#4b82ff' },
    'Ruby Vault': { image: 'images/atms/ruby-vault.webp', color: '#f43f5e' },
    'Emerald Vault': { image: 'images/atms/emerald-vault.webp', color: '#19d38c' },
    'Amethyst Vault': { image: 'images/atms/amethyst-vault.webp', color: '#a855f7' },
};
const VAULT_GUESSER_SLOT_MS = 20 * 60 * 1000;
window.COUNTDOWN_TARGET = COUNTDOWN_TARGET;

const youtuberSortKeys = new Map();

function renderYoutubersHTML() {
    const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[character]);

    const formatVideoMetric = (value) => Number.isFinite(value)
        ? Intl.NumberFormat(undefined, { notation: 'compact', maximumFractionDigits: 1 }).format(value)
        : '--';

    const renderYoutuberVideo = (video) => {
        let videoId = '';
        try {
            const url = new URL(video.link);
            if (url.protocol !== 'https:' || url.hostname !== 'www.youtube.com' || url.pathname !== '/watch') return '';
            videoId = url.searchParams.get('v') || '';
        } catch (_) {
            return '';
        }
        if (!/^[\w-]{6,20}$/.test(videoId)) return '';

        const stats = ['views', 'likes', 'clicks']
            .map(metric => `${formatVideoMetric(video[metric])} ${metric}`);

        return `
        <a href="${escapeHTML(video.link)}" target="_blank" rel="noopener" class="featured-video-card" data-video-id="${escapeHTML(videoId)}">
            <div class="video-thumb-container">
                <img src="${escapeHTML(video.thumbnail)}" alt="${escapeHTML(video.title)}" class="video-thumbnail" loading="eager" decoding="async">
                <div class="video-play-overlay"><span>▶</span></div>
            </div>
            <div class="video-title-card">${escapeHTML(video.title)}</div>
            <div class="video-stats">${stats.join(' · ')}</div>
        </a>
    `;
    };

    const youtubersList = [...(window.YOUTUBERS_DATA || [])]
        .map(youtuber => {
            if (!youtuberSortKeys.has(youtuber.name)) youtuberSortKeys.set(youtuber.name, Math.random());
            return youtuber;
        })
        .sort((a, b) => youtuberSortKeys.get(a.name) - youtuberSortKeys.get(b.name));

    return youtubersList.map(youtuber => {
        const videosHTML = (youtuber.videos || []).slice(0, 3).map(renderYoutuberVideo).join('');
        return `
            <div class="youtuber-block">
                <a href="${escapeHTML(youtuber.channelUrl)}" target="_blank" rel="noopener" class="youtuber-header">
                    <img src="${escapeHTML(youtuber.avatar)}" alt="${escapeHTML(youtuber.name)}" class="youtuber-avatar"
                        onerror="this.src='${assetUrl('images/logo.webp')}'">
                    <div class="youtuber-info">
                        <div class="youtuber-name">${escapeHTML(youtuber.name)}</div>
                        <div class="youtuber-subtext">VIEW CHANNEL <span class="yt-arrow">&#8599;</span></div>
                    </div>
                </a>
                ${videosHTML ? `<div class="video-list-container video-row-flex youtuber-videos">${videosHTML}</div>` : ''}
            </div>
        `;
    }).join('');
}

function renderCreatorProgram() {
    return `
        <article class="creator-program-page">
            <header class="creator-program-header">
                <h1>Become a Wiki Content Creator</h1>
                <p>Help Wanted players find creators making videos, streams, and other original content about the game.</p>
            </header>

            <section class="creator-program-eligibility" aria-labelledby="creator-eligibility-title">
                <h2 id="creator-eligibility-title">Who can apply?</h2>
                <p>You must already be a <strong>verified Wanted creator</strong> with the creator role in the official Wanted game community. The Wiki creator group is separate, and each application is reviewed by the Wanted Wiki team.</p>
            </section>

            <section class="creator-program-steps" aria-labelledby="creator-steps-title">
                <h2 id="creator-steps-title">How to join</h2>
                <ol>
                    <li><strong>Confirm your verified creator role.</strong> Make sure the official Wanted creator role is visible on your account in the game community.</li>
                    <li><strong>Join the Wanted Wiki Discord.</strong> Use the application link below, then contact a Wiki staff member about joining the creator team.</li>
                    <li><strong>Share your channel and Wanted work.</strong> Send your creator profile, examples of your Wanted content, and enough information for staff to confirm your official creator role.</li>
                </ol>
                <p>The Wiki team reviews applications individually. If accepted, staff will explain how to join the Wiki's creator group. Applying does not guarantee acceptance.</p>
            </section>

            <footer class="creator-program-action">
                <p>Already verified by the official Wanted community?</p>
                <a class="creator-program-discord" href="https://discord.gg/3NqFCz5sRx" target="_blank" rel="noopener">Open Wanted Wiki Discord</a>
            </footer>
        </article>
    `;
}

document.addEventListener('click', (event) => {
    const videoLink = event.target.closest('.featured-video-card[data-video-id]');
    const videoId = videoLink?.dataset.videoId;
    if (!videoId || !window.WANTED_YOUTUBER_VIDEO_CLICK_URL) return;

    const body = JSON.stringify({ videoId });
    if (navigator.sendBeacon) {
        navigator.sendBeacon(
            window.WANTED_YOUTUBER_VIDEO_CLICK_URL,
            new Blob([body], { type: 'text/plain' })
        );
    } else {
        fetch(window.WANTED_YOUTUBER_VIDEO_CLICK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain' },
            body,
            keepalive: true
        }).catch(() => {});
    }
});

function refreshYoutuberList() {
    const youtuberList = document.querySelector('.youtuber-list');
    if (!youtuberList) return;
    youtuberList.innerHTML = renderYoutubersHTML();
}

document.addEventListener('youtuberDataReady', refreshYoutuberList);
document.addEventListener('youtuberVideosUpdated', refreshYoutuberList);

const HOME_DATA_PRESENTATION_FIELDS = new Set(['image', 'imageurl', 'imagepath', 'thumbnail', 'icon']);

function escapeHomeDataHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[character]);
}

function formatHomeDataLabel(value) {
    return String(value)
        .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
        .replace(/[_-]+/g, ' ')
        .replace(/\b\w/g, character => character.toUpperCase());
}

function renderHomeDataValue(value, depth = 0) {
    if (Array.isArray(value)) {
        if (!value.length) return '<span>None listed</span>';
        return `<ul>${value.map(entry => `<li>${renderHomeDataValue(entry, depth + 1)}</li>`).join('')}</ul>`;
    }
    if (value && typeof value === 'object') {
        if (depth >= 4) return `<span>${escapeHomeDataHTML(JSON.stringify(value))}</span>`;
        const entries = Object.entries(value);
        if (!entries.length) return '<span>None listed</span>';
        return `<dl class="home-data-nested">${entries.map(([key, entry]) => `
            <div><dt>${escapeHomeDataHTML(formatHomeDataLabel(key))}</dt><dd>${renderHomeDataValue(entry, depth + 1)}</dd></div>
        `).join('')}</dl>`;
    }
    if (typeof value === 'boolean') return value ? 'Yes' : 'No';
    return escapeHomeDataHTML(value);
}

function renderHomeDataIndex() {
    const categories = [
        { label: 'Weapons', route: 'weapons', records: () => window.WEAPONS_DATA || [] },
        { label: 'Vehicles', route: 'vehicles', records: () => window.VEHICLES_DATA || [] },
        { label: 'Gun crates', route: 'gun-crates', records: () => window.GUN_CRATES_DATA || [] },
        { label: 'Missions', route: 'missions', records: () => window.MISSIONS_DATA || [] },
        { label: 'Locations', route: 'locations', records: () => typeof MAP_PINS !== 'undefined' ? MAP_PINS : [] },
        { label: 'NPCs', route: 'npcs', records: () => window.NPCS_DATA || [] },
        { label: 'Events', route: 'events', records: () => window.EVENTS_DATA || [] },
        { label: 'ATMs and vaults', route: 'atms', records: () => window.ATMS_AND_VAULTS_DATA || [...(window.ATMS_DATA || []), ...(window.VAULTS_DATA || [])] },
        { label: 'Store', route: 'store', records: () => window.STORE_DATA || [] },
        { label: 'Items', route: 'items', records: () => window.ITEMS_DATA || [] },
        { label: 'Valuables', route: 'valuables', records: () => [
            ...(window.VALUABLES_DATA || []),
            ...(window.CHRISTMAS_VALUABLES_DATA || []),
            ...(window.FOURTH_OF_JULY_VALUABLES_DATA || []),
            ...(window.EASTER_VALUABLES_DATA || [])
        ] },
        { label: 'Promo codes', route: 'promo-codes', records: () => window.PROMO_CODES_DATA || [] }
    ];

    const categoriesHTML = categories.map(category => {
        const records = category.records().filter(record => record && typeof record === 'object');
        if (!records.length) return '';

        const recordsHTML = records.map((record, index) => {
            const name = record.name || record.title || record.code || record.label || record.id || `Record ${index + 1}`;
            const fields = Object.entries(record).filter(([key, value]) =>
                !HOME_DATA_PRESENTATION_FIELDS.has(key.toLowerCase()) && value !== null && value !== undefined && value !== ''
            );
            const fieldsHTML = fields.length
                ? `<dl class="home-data-fields">${fields.map(([key, value]) => `
                    <div><dt>${escapeHomeDataHTML(formatHomeDataLabel(key))}</dt><dd>${renderHomeDataValue(value)}</dd></div>
                `).join('')}</dl>`
                : '<p>No additional fields are recorded.</p>';

            return `<article class="home-data-record"><h3>${escapeHomeDataHTML(name)}</h3>${fieldsHTML}</article>`;
        }).join('');

        return `<details class="home-data-category">
            <summary><span>${escapeHomeDataHTML(category.label)}</span><span class="home-data-count">${records.length} records</span></summary>
            <div class="home-data-category-content">
                <a class="home-data-catalog-link" href="/${category.route}" data-page="${category.route}">Open ${escapeHomeDataHTML(category.label)} catalog</a>
                <div class="home-data-records">${recordsHTML}</div>
            </div>
        </details>`;
    }).join('');

    return `<section class="home-data-index" aria-labelledby="home-data-index-title">
        <h2 id="home-data-index-title">GAME DATA INDEX</h2>
        <p>Browse the same community-maintained records used by the catalogs. Values are shown as recorded and may change with game updates.</p>
        ${categoriesHTML || '<p>Catalog data is loading. Refresh the page to try again.</p>'}
    </section>`;
}

document.addEventListener('wantedDeferredReady', () => {
    const dataIndex = document.querySelector('.home-data-index');
    if (dataIndex) dataIndex.outerHTML = renderHomeDataIndex();
});

function getVaultGuesserSlotStart(date = new Date()) {
    const slotDate = new Date(date);
    slotDate.setSeconds(0, 0);
    const minutes = slotDate.getMinutes();
    slotDate.setMinutes(minutes - (minutes % 20));
    return slotDate;
}

function getNextVaultGuesserTime(date = new Date()) {
    const nextTime = new Date(date);
    nextTime.setSeconds(0, 0);
    const minutes = nextTime.getMinutes();
    const remainder = minutes % 20;

    if (remainder === 0) {
        nextTime.setMinutes(minutes + 20);
    } else {
        nextTime.setMinutes(minutes + (20 - remainder));
    }

    return nextTime;
}

function formatVaultGuessTime(date = new Date()) {
    return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

function getVaultGuessForSlot(date = new Date()) {
    const slotStart = getVaultGuesserSlotStart(date);
    const slotIndex = Math.floor(slotStart.getTime() / VAULT_GUESSER_SLOT_MS);
    const slotHash = Math.imul(slotIndex, 2654435761) >>> 0;
    const weightTotal = VAULT_GUESSER_WEIGHTS.reduce((total, weight) => total + weight, 0);
    let weightedSlot = slotHash % weightTotal;

    for (let index = 0; index < VAULT_GUESSER_OPTIONS.length; index++) {
        weightedSlot -= VAULT_GUESSER_WEIGHTS[index];
        if (weightedSlot < 0) return VAULT_GUESSER_OPTIONS[index];
    }

    return VAULT_GUESSER_OPTIONS[VAULT_GUESSER_OPTIONS.length - 1];
}

function getVaultGuessForNextSlot(date = new Date()) {
    return getVaultGuessForSlot(getNextVaultGuesserTime(date));
}

function initVaultGuesser() {
    const resultEl = document.getElementById('vault-guesser-result');
    const nextEl = document.getElementById('vault-guesser-next');
    if (!resultEl || !nextEl) return;

    if (window.__vaultGuesserTimer) {
        clearTimeout(window.__vaultGuesserTimer);
    }

    const refreshGuess = () => {
        const now = new Date();
        const nextGuessTime = getNextVaultGuesserTime(now);
        const guessedVault = getVaultGuessForNextSlot(now);
        const meta = VAULT_GUESSER_META[guessedVault] || VAULT_GUESSER_META['Regular Vault'];
        const color = meta.color || '#ffffff';

        resultEl.innerHTML = `
            <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;">
                <div style="font-size:0.68rem;letter-spacing:0.16em;color:#d8d8d8;text-transform:uppercase;">THE NEXT VAULT WILL BE</div>
                <div style="display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;">
                    <img src="${meta.image}" alt="${guessedVault}" style="width:42px;height:42px;object-fit:contain;filter:drop-shadow(0 0 10px ${color});">
                    <span style="color:${color};text-shadow:0 0 12px ${color};letter-spacing:0.08em;font-weight:700;">${guessedVault}</span>
                </div>
            </div>
        `;
        nextEl.textContent = `NEXT GUESS: ${formatVaultGuessTime(nextGuessTime)}`;

        const waitMs = Math.max(1000, nextGuessTime.getTime() - now.getTime());
        window.__vaultGuesserTimer = setTimeout(() => {
            refreshGuess();
        }, waitMs);
    };

    refreshGuess();
}

function renderHome() {

    const updatesHTML = UPDATES.map(update => {
        const isRainbow = !!update.color2;
        const colorVars = isRainbow ? `--color-1: ${update.color}; --color-2: ${update.color2};` : '';
        const textClass = isRainbow ? 'rainbow-text' : '';
        const textColorStyle = isRainbow ? '' : `color: ${update.color};`;

        return `
        <div class="update-row">
            <div class="update-dot" style="background: ${update.color}; box-shadow: 0 0 6px ${update.color};"></div>
            <div>
                <div class="update-version ${textClass}" style="${colorVars}${textColorStyle}">
                    ${update.version}
                </div>
                <div class="update-desc">${update.description}</div>
            </div>
        </div>
    `;
    }).join('');

    const renderStaffItem = (person, type) => {
        const filenameName = (person.name || "").toLowerCase().replace(/\s+/g, '');
        const roleText = type === 'contributor' ? person.contributions : (person.title || 'STAFF');

        let nameColorStyle = '';
        if (person.name === 'Davy' || type === 'manager') {
            nameColorStyle = 'style="color: #ffd700;"';
        } else if (type === 'staff') {
            nameColorStyle = 'style="color: #b266ff;"';
        } else if (type === 'contributor') {
            nameColorStyle = 'style="color: #ff8c1a;"';
        }

        return `
            <div class="staff-inline-item">
                <img src="images/contributors/${filenameName}.webp" alt="${person.name}" class="staff-inline-avatar" onerror="this.src='images/wikiadmin.png'">
                <div class="staff-inline-name" ${nameColorStyle}>${person.name}</div>
                <div class="staff-inline-role">${roleText}</div>
            </div>
        `;
    };

    const managersHTML = (window.CONTRIBUTORS_DATA?.managers || CONTRIBUTORS_DATA?.managers || []).map(p => renderStaffItem(p, 'manager')).join('');
    const staffHTML = (window.CONTRIBUTORS_DATA?.staff || CONTRIBUTORS_DATA?.staff || []).map(p => renderStaffItem(p, 'staff')).join('');
    const inlineContributorsHTML = (window.CONTRIBUTORS_DATA?.contributors || CONTRIBUTORS_DATA?.contributors || []).map(p => renderStaffItem(p, 'contributor')).join('');

    const totalWeapons = (window.GUNS_DATA?.length || 0) + (window.EQUIPMENT_DATA?.length || 0) + (window.EXPLOSIVES_DATA?.length || 0);
    const totalItems = window.ITEMS_DATA?.length || 0;
    const totalVehicles = window.VEHICLES_DATA?.length || 0;
    const totalMissions = window.MISSIONS_DATA?.length || 0;
    const totalValuables = window.VALUABLES_DATA?.length || 0;

    const wikiStatsHTML = [
        { icon: '🔫', label: 'Weapons', count: totalWeapons },
        { icon: '🧰', label: 'Items', count: totalItems },
        { icon: '🚗', label: 'Vehicles', count: totalVehicles },
        { icon: '📋', label: 'Missions', count: totalMissions },
        { icon: '💎', label: 'Valuables', count: totalValuables },
    ]
        .sort((a, b) => a.count - b.count)
        .map(s => `
        <div class="wiki-stat-row">
            <span class="wiki-stat-icon">${s.icon}</span>
            <span class="wiki-stat-label">${s.label}</span>
            <span class="wiki-stat-value">${s.count}</span>
        </div>
    `).join('');

    const activeCodes = (window.PROMO_CODES_DATA || []).filter(c => c.active);
    const activeCodesHTML = activeCodes.length > 0
        ? activeCodes.map(c => `
            <div class="sidebar-code-row">
                <div class="sidebar-code-tag">${c.code}</div>
                <div class="sidebar-code-reward">${c.reward}</div>
            </div>
        `).join('')
        : `<div style="color:#888;font-size:0.8rem;">No active codes at this time.</div>`;

    const makeCatCard = (title, emoji, desc, tab, imgSrc) => `
        <a href="/${tab}" data-page="${tab}" class="home-category-card">
            <div class="cat-content">
                <div class="cat-header">
                    <h3 class="cat-title">${title}</h3>
                    <span class="cat-icon" aria-hidden="true">${emoji}</span>
                </div>
                <p class="cat-desc">${desc}</p>
            </div>
        </a>
    `;

    const donationPercent = DONATION_GOAL.current > 0 && DONATION_GOAL.target > 0
        ? Math.min(100, Math.round((DONATION_GOAL.current / DONATION_GOAL.target) * 100))
        : null;

    const videoCreatorsHTML = renderYoutubersHTML();
    const homeDataIndexHTML = renderHomeDataIndex();

    return `
        <div class="home-container">
            <div class="home-main-content">
                <div class="hero-section">
                    <div class="hero-bg"></div>
                    <div class="hero-logo-container">
                        <img src="${assetUrl('images/logo.webp')}" alt="WANTED Logo" class="hero-logo" width="1066" height="852">
                    </div>
                    <h1 class="hero-title">WANTED WIKI</h1>
                    <p class="hero-text">
                        Community reference for the Roblox game <strong>Wanted</strong>: weapon and vehicle stats, upgrade costs, mission rewards, gun crates, active promo codes, and comparison guides.<br><br>
                        <em>Unofficial fan wiki, not affiliated with Roblox or DevvGames.</em>
                    </p>

                </div>

                <div class="main-grid-container">
                    <div class="main-grid-col">
                        <div class="grid-header">
                            <h2 class="grid-title"><span class="cat-icon">⚔️</span> COMBAT</h2>
                            <div class="grid-nav-arrows">
                                <button type="button" class="grid-arrow" aria-label="Scroll left" onclick="scrollCardGrid('grid-combat',-1)">&lt;</button>
                                <button type="button" class="grid-arrow" aria-label="Scroll right" onclick="scrollCardGrid('grid-combat',1)">&gt;</button>
                            </div>
                        </div>
                        <div class="inner-card-grid" id="grid-combat">
                            ${makeCatCard('WEAPONS', '🔫', 'Weapon stats, attachments and prices.', 'weapons', 'images/weapons/ak-47.webp')}
                            ${makeCatCard('VEHICLES', '🚗', 'Vehicle stats, handling and modifications.', 'vehicles', 'images/vehicles/razor.webp')}
                            ${makeCatCard('GUN CRATES', '📦', 'Gun crates and their locations.', 'gun-crates', 'images/crates/ak-47-crate.webp')}
                        </div>
                    </div>

                    <div class="main-grid-col">
                        <div class="grid-header">
                            <h2 class="grid-title"><span class="cat-icon">🌍</span> WORLD</h2>
                            <div class="grid-nav-arrows">
                                <button type="button" class="grid-arrow" aria-label="Scroll left" onclick="scrollCardGrid('grid-world',-1)">&lt;</button>
                                <button type="button" class="grid-arrow" aria-label="Scroll right" onclick="scrollCardGrid('grid-world',1)">&gt;</button>
                            </div>
                        </div>
                        <div class="inner-card-grid" id="grid-world">
                            ${makeCatCard('LOCATIONS', '🗺️', 'The map of key locations.', 'locations', 'images/map/TopLeft.png')}
                            ${makeCatCard('NPCs', '👥', 'NPCs and their dialogues.', 'npcs', '')}
                            ${makeCatCard('MISSIONS', '📋', 'Info on missions and how to complete them.', 'missions', 'images/missions/bank-heist.webp')}
                            ${makeCatCard('EVENTS', '🌍', 'Info on festive game events.', 'events', '')}
                            <a href="/guides/" class="home-category-card"><div class="cat-content"><div class="cat-header"><h3 class="cat-title">GUIDES</h3><span class="cat-icon" aria-hidden="true">📘</span></div><p class="cat-desc">Budget vehicles, upgrade costs, crates and weapon tables.</p></div></a>
                            ${makeCatCard('TIPS AND TRICKS', '💡', 'Practical comparisons and game guides.', 'tips-and-tricks', '')}
                        </div>
                    </div>

                    <div class="main-grid-col">
                        <div class="grid-header">
                            <h2 class="grid-title"><span class="cat-icon">💰</span> ECONOMY</h2>
                            <div class="grid-nav-arrows">
                                <button type="button" class="grid-arrow" aria-label="Scroll left" onclick="scrollCardGrid('grid-economy',-1)">&lt;</button>
                                <button type="button" class="grid-arrow" aria-label="Scroll right" onclick="scrollCardGrid('grid-economy',1)">&gt;</button>
                            </div>
                        </div>
                        <div class="inner-card-grid" id="grid-economy">
                            ${makeCatCard('ATMs & VAULTS', '🏧', 'Info on ATMs and Vaults.', 'atms', 'images/cash.webp')}
                            ${makeCatCard('STORE', '🛒', 'Info on the in-game store.', 'store', '')}
                            ${makeCatCard('ITEMS', '🧰', 'Tools and useful items.', 'items', 'images/items/buzzsaw.webp')}
                            ${makeCatCard('VALUABLES', '💎', 'Info on valuables and their prices.', 'valuables', 'images/valuables/diamond.webp')}
                            ${makeCatCard('PROMO CODES', '🏷️', 'Active promo codes and rewards.', 'promo-codes', 'images/cash.webp')}
                        </div>
                    </div>
                </div>

                <div class="videos-section">
                    <div class="sidebar-block" style="width: 100%;">
                        <h2 class="sidebar-title">CONTENT CREATORS</h2>
                        <div class="youtuber-list">
                            ${videoCreatorsHTML}
                        </div>
                        <a class="creator-program-cta" href="/creator-program" data-page="creator-program">
                            <span>Become a Wiki Content Creator</span>
                            <span class="creator-program-cta-mark" aria-hidden="true"></span>
                        </a>
                    </div>
                </div>
            </div>

            <div class="home-admin-sidebar">
                <div class="admin-section">

<div class="sidebar-block">
    <h2 class="sidebar-title">OFFICIAL LINKS</h2>
    <div class="official-links-grid">
        <a href="https://www.roblox.com/games/14438406081/Wanted" target="_blank" rel="noopener" class="official-link-btn official-link-btn--roblox">
            <span class="official-link-icon">🎮</span>
            <span>WANTED GAME</span>
        </a>
        <a href="https://discord.gg/wanted" target="_blank" rel="noopener" class="official-link-btn official-link-btn--discord">
            <span class="official-link-icon">📡</span>
            <span>WANTED DISCORD</span>
        </a>
        <a href="https://www.roblox.com/communities/4856485/DevvGames" target="_blank" rel="noopener" class="official-link-btn official-link-btn--roblox">
            <span class="official-link-icon">👥</span>
            <span>DEVVGAMES GROUP</span>
        </a>
        <a href="https://x.com/DevvGamesRblx" target="_blank" rel="noopener" class="official-link-btn official-link-btn--twitter">
            <span class="official-link-icon">🐦</span>
            <span>DEVVGAMES TWITTER/X</span>
        </a>
    </div>
</div>

<div class="sidebar-block">
    <h2 class="sidebar-title">WIKI DISCORD SERVER</h2>
    <div class="discord-widget-box">
        <div class="discord-widget-header">
            <span class="discord-widget-icon">📡</span>
            <div class="discord-widget-info">
                <div class="discord-widget-name">Wanted Wiki</div>
                <div class="discord-widget-status"><span class="discord-dot"></span>Community &amp; Support</div>
            </div>
        </div>
        <a href="https://discord.gg/3NqFCz5sRx" target="_blank" rel="noopener" class="discord-join-btn">
            JOIN SERVER
        </a>
    </div>
</div>

<div class="sidebar-block">
    <h2 class="sidebar-title">SUPPORT THE WIKI</h2>
    <div class="discord-widget-box bmac-widget-box">
        <div class="discord-widget-header">
            <span class="discord-widget-icon">☕</span>
            <div class="discord-widget-info">
                <div class="discord-widget-name">BUY ME A COFFEE</div>
                <div class="discord-widget-status"><span class="discord-dot"></span>Help cover website hosting</div>
            </div>
        </div>
        ${donationPercent === null ? '' : `<div class="bmac-goal-section">
            <div class="bmac-goal-header">
                <span class="bmac-goal-label">YEARLY GOAL</span>
                <span class="bmac-goal-values">${DONATION_GOAL.currency}${DONATION_GOAL.current} / ${DONATION_GOAL.currency}${DONATION_GOAL.target}</span>
            </div>
            <div class="bmac-progress-track">
                <div class="bmac-progress-fill" style="width: ${donationPercent}%;"></div>
            </div>
            <div class="bmac-goal-subtext">${donationPercent}% funded</div>
        </div>`}
        <a href="https://buymeacoffee.com/webwithdavy" target="_blank" rel="noopener" class="discord-join-btn">
            DONATE
        </a>
    </div>
</div>

                    <div class="sidebar-block">
                        <h2 class="sidebar-title">RECENT UPDATES</h2>
                        <div class="sidebar-box">
                            <div class="updates-list sidebar-updates-list">
                                ${updatesHTML}
                            </div>
                        </div>
                    </div>

                    <div class="sidebar-block">
                        <div class="sidebar-box countdown-box" style="width: 100%;">
                            <div class="countdown-header">
                                <span class="countdown-icon">⏱</span>
                                <h3 class="countdown-title">NEXT UPDATE</h3>
                            </div>
                            <div id="countdown-display" class="countdown-display">
                                <div class="countdown-time">Calculating...</div>
                            </div>
                        </div>
                    </div>

                    <div class="sidebar-block">
                        <h2 class="sidebar-title">ACTIVE CODES</h2>
                        <div class="sidebar-box sidebar-codes-box">
                            ${activeCodesHTML}
                            <button class="sidebar-codes-more" onclick="goToTab('promo-codes')">SEE ALL CODES →</button>
                        </div>
                    </div>

                    <div class="sidebar-block">
                        <h2 class="sidebar-title">WIKI STATS</h2>
                        <div class="sidebar-box wiki-stats-box">
                            ${wikiStatsHTML}
                        </div>
                    </div>

                    <div class="sidebar-block">
                        <h2 class="sidebar-title">WIKI CONTRIBUTORS</h2>
                        <div class="sidebar-box staff-group-box">
                            <div class="staff-inline-grid" style="border-bottom: none; margin-bottom: 0; padding-bottom: 0;">
                                ${managersHTML}
                                <div class="staff-divider"></div>
                                ${staffHTML}
                                ${inlineContributorsHTML}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
        ${homeDataIndexHTML}
    `;
}

function hasCompletedAdConsent() {
    if (window.__WANTED_TCF_CONSENT_READY) return true;
    if (typeof window.__tcfapi !== 'function') return false;

    if (!window.__WANTED_TCF_CONSENT_LISTENER) {
        window.__WANTED_TCF_CONSENT_LISTENER = true;
        window.__tcfapi('addEventListener', 2, (tcData, success) => {
            if (!success || !tcData) return;
            if (!['tcloaded', 'useractioncomplete'].includes(tcData.eventStatus)) return;
            if (typeof tcData.gdprApplies !== 'boolean') return;
            if (tcData.gdprApplies && !tcData.tcString) return;

            window.__WANTED_TCF_CONSENT_READY = true;
            if (window.__WANTED_ADS_PAGE) initAdSense(window.__WANTED_ADS_PAGE);
        });
    }

    return false;
}

function initAdSense(page) {
    window.__WANTED_ADS_PAGE = page;
    const adEligiblePages = new Set([
        'valuables', 'weapons', 'vehicles', 'gun-crates',
        'missions', 'npcs', 'tips-and-tricks'
    ]);
    const content = document.getElementById('page-container');
    const publisherText = content?.textContent.replace(/\s+/g, ' ').trim() || '';
    const hasRenderedContent = publisherText.length >= 800
        && !content.querySelector('.loading, .page-render-error, .ip-not-found');
    const shouldShowAds = adEligiblePages.has(page) && hasRenderedContent;
    document.querySelectorAll('.wiki-ad').forEach(adBox => {
        adBox.hidden = !shouldShowAds;
    });
    if (!shouldShowAds) return;
    if (!hasCompletedAdConsent()) return;

    const config = window.ADSENSE_CONFIG || {};
    const ads = [...document.querySelectorAll('.wiki-ad ins.adsbygoogle')];
    if (!ads.length || !config.publisherId || !config.slotId) return;

    const isPublisherId = /^ca-pub-\d+$/.test(config.publisherId);
    const isSlotId = /^\d+$/.test(config.slotId);
    if (!isPublisherId || !isSlotId) {
        console.warn('AdSense configuration is invalid. Expected a ca-pub ID and numeric slot ID.');
        return;
    }

    const setup = ads.map(ad => ({ ad, adBox: ad.closest('.wiki-ad') }));

    setup.forEach(({ ad, adBox }) => {
        ad.dataset.adClient = config.publisherId;
        ad.dataset.adSlot = config.slotId;

        if (ad.dataset.adStatus === 'filled') {
            adBox.hidden = false;
            return;
        }
        if (ad.dataset.adRequested === 'true') return;

        adBox.hidden = true;
        const observer = new MutationObserver(() => {
            if (ad.dataset.adStatus === 'filled') {
                adBox.hidden = false;
                observer.disconnect();
            }
        });
        observer.observe(ad, { attributes: true, childList: true, subtree: true });
        setTimeout(() => observer.disconnect(), 15000);
    });

    const renderAd = ad => {
        if (ad.dataset.adRequested === 'true') return;
        if (ad.clientWidth < 250) {
            if (!ad.dataset.resizeWatched && typeof ResizeObserver === 'function') {
                ad.dataset.resizeWatched = 'true';
                new ResizeObserver(() => renderAd(ad)).observe(ad);
            }
            return;
        }
        ad.dataset.adRequested = 'true';
        try {
            (window.adsbygoogle = window.adsbygoogle || []).push({});
        } catch (error) {
            ad.dataset.adRequested = 'false';
            console.warn('AdSense could not render this ad.', error);
        }
    };

    const renderAll = () => setup.forEach(({ ad }) => renderAd(ad));

    if (document.getElementById('adsense-loader')) {
        renderAll();
        return;
    }

    const script = document.createElement('script');
    script.id = 'adsense-loader';
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(config.publisherId)}`;
    script.onload = renderAll;
    document.head.appendChild(script);
}

function scrollCardGrid(gridId, direction) {
    const grid = document.getElementById(gridId);
    if (!grid) return;
    const card = grid.firstElementChild;
    if (!card) return;
    const cardWidth = card.offsetWidth + 10;
    const scrollAmount = cardWidth * 2 * direction;
    grid.scrollBy({ left: scrollAmount, behavior: 'smooth' });
}

window.scrollCardGrid = scrollCardGrid;

function goToTab(tabId) {
    if (typeof window.loadPage === 'function') {
        window.loadPage(tabId);
        return;
    }
    if (typeof window.switchTab === 'function') {
        window.switchTab(tabId);
        return;
    }
    const navTab = document.querySelector(
        `.tab[data-tab="${tabId}"], .tab[data-page="${tabId}"], .tab[href="#${tabId}"], [data-tab="${tabId}"]`
    );
    if (navTab) {
        navTab.click();
    }
}


window.goToTab = goToTab;
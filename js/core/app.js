const container = document.getElementById("page-container");
const bgm = document.getElementById("bgm");
const loadSfx = document.getElementById("sfx-load");
const clickSfx = document.getElementById("sfx-click");
const hoverSfx = document.getElementById("sfx-hover");
const volumeSlider = document.getElementById("bgm-volume");
const bgmStopBtn = document.getElementById("bgm-stop-btn");
const sizeSlider = document.getElementById("card-size-slider");

window.audioUnlocked = false;
window.audioStopped = localStorage.getItem("bgmStopped") === "true";

const playBGM = () => {
    if (!window.audioUnlocked || window.audioStopped || document.hidden || !bgm) return;
    bgm.play().catch(() => { });
};

window.loadPage = loadPage;

const VALID_PAGES = ["home", "valuables", "atms", "weapons", "vehicles", "gun-crates", "missions", "npcs", "locations", "store", "items", "events", "promo-codes", "tips-and-tricks", "creator-program", "about", "contact", "disclaimer", "privacy"];
const PAGE_NAMES = {
    home: 'HOME', valuables: 'VALUABLES', atms: 'ATMs & VAULTS',
    weapons: 'WEAPONS', vehicles: 'VEHICLES', 'gun-crates': 'GUN CRATES',
    missions: 'MISSIONS', npcs: 'NPCs', locations: 'LOCATIONS',
    store: 'STORE', items: 'ITEMS', events: 'EVENTS', 'promo-codes': 'PROMO CODES', 'tips-and-tricks': 'TIPS AND TRICKS', 'creator-program': 'CREATOR PROGRAM', about: 'ABOUT', contact: 'CONTACT', disclaimer: 'DISCLAIMER', privacy: 'PRIVACY'
};

const PAGE_META = {
    home: { title: 'Wanted Wiki - Roblox Wanted Game Wiki', path: '/', description: 'Wanted Wiki is the complete Roblox Wanted game guide: weapons, vehicles, missions, locations, NPCs, promo codes, gun crates, valuables, ATMs and events.' },
    valuables: { title: 'Valuables - Wanted Wiki', path: '/valuables', description: 'Find every valuable, rarity, weight and sell price in the Roblox Wanted game.' },
    atms: { title: 'ATMs & Vaults - Wanted Wiki', path: '/atms', description: 'Find ATMs, vaults, cash limits and locations in the Roblox Wanted game.' },
    weapons: { title: 'Weapons - Wanted Wiki', path: '/weapons', description: 'Browse every Roblox Wanted weapon with damage, fire rate, ammo, price and other stats.' },
    vehicles: { title: 'Vehicles - Wanted Wiki', path: '/vehicles', description: 'Browse every Roblox Wanted vehicle with prices, performance and locations.' },
    'gun-crates': { title: 'Gun Crates - Wanted Wiki', path: '/gun-crates', description: 'Find every gun crate, its contents, price and location in Roblox Wanted.' },
    missions: { title: 'Missions - Wanted Wiki', path: '/missions', description: 'Learn how to complete every Roblox Wanted mission and collect its rewards.' },
    npcs: { title: 'NPCs - Wanted Wiki', path: '/npcs', description: 'Find Roblox Wanted NPCs, dialogue, roles and locations.' },
    locations: { title: 'Locations - Wanted Wiki', path: '/locations', description: 'Explore the complete Roblox Wanted map and find important locations.' },
    store: { title: 'Store - Wanted Wiki', path: '/store', description: 'Browse the Roblox Wanted store, items, prices and availability.' },
    items: { title: 'Items - Wanted Wiki', path: '/items', description: 'Browse every item in Roblox Wanted with descriptions, prices and uses.' },
    events: { title: 'Events - Wanted Wiki', path: '/events', description: 'Track Roblox Wanted events, dates, rewards and how to participate.' },
    'promo-codes': { title: 'Promo Codes - Wanted Wiki', path: '/promo-codes', description: 'Find the latest active Roblox Wanted promo codes and rewards.' },
    'tips-and-tricks': { title: 'Tips and Tricks - Wanted Wiki', path: '/tips-and-tricks', description: 'Practical Wanted game tips, starter vehicles, mission guidance, gun crate comparisons, and money printer yield.' },
    'creator-program': { title: 'Become a Wiki Content Creator - Wanted Wiki', path: '/creator-program', description: 'Learn the verified Wanted creator eligibility and how to apply to join the Wanted Wiki content creator team.' },
    about: { title: 'About - Wanted Wiki', path: '/about', description: 'Who maintains Wanted Wiki and how game data is collected and updated.' },
    contact: { title: 'Contact - Wanted Wiki', path: '/contact', description: 'How to contact the Wanted Wiki team or report outdated game stats.' },
    disclaimer: { title: 'Disclaimer - Wanted Wiki', path: '/disclaimer', description: 'Unofficial fan wiki disclaimer for Wanted Wiki.' },
    privacy: { title: 'Privacy Policy - Wanted Wiki', path: '/privacy', description: 'Privacy Policy for Wanted Wiki, including advertising, cookies, local storage and third-party services.' }
};

function setPageMeta(page) {
    const meta = PAGE_META[page] || PAGE_META.home;
    const canonicalPath = meta.path === '/' ? '/' : `${meta.path.replace(/\/+$/, '')}/`;
    const canonicalUrl = `https://wantedrblx.com${canonicalPath}`;
    document.title = meta.title;
    const robots = document.querySelector('meta[name="robots"]');
    if (robots) robots.content = 'index, follow';
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = canonicalUrl;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = meta.description;
    document.querySelectorAll('meta[property="og:title"], meta[name="twitter:title"]').forEach(element => {
        element.content = meta.title;
    });
    document.querySelectorAll('meta[property="og:description"], meta[name="twitter:description"]').forEach(element => {
        element.content = meta.description;
    });
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.content = canonicalUrl;
}

function getRoutePath() {
    let path = window.location.pathname;
    if (window.location.protocol === 'file:') {
        const basePath = new URL(document.baseURI).pathname;
        if (path.startsWith(basePath)) path = path.slice(basePath.length);
        path = path.replace(/(^|\/)index\.html$/i, '');
    }
    return path.replace(/^\/+|\/+$/g, '');
}

function getCurrentPage() {
    const hash = window.location.hash.replace(/^#/, '');
    if (hash.startsWith('item/')) return null;
    if (window.location.protocol === 'file:' && VALID_PAGES.includes(hash)) return hash;
    const path = getRoutePath();
    if (VALID_PAGES.includes(path)) return path;
    if (VALID_PAGES.includes(hash)) return hash;
    return 'home';
}
window.getCurrentPage = getCurrentPage;

function loadPage(page, saveToHistory = true, sectionId = null) {
    if (!container) return;
    if (typeof initAdSense === 'function') initAdSense(null);

    const currentPath = getRoutePath();
    const currentHash = window.location.hash.replace(/^#/, '');
    if (window.location.protocol !== 'file:' && !saveToHistory && !VALID_PAGES.includes(currentPath) && VALID_PAGES.includes(currentHash)) {
        window.history.replaceState({ page }, '', page === 'home' ? '/' : `/${page}`);
    }


    document.querySelectorAll(".tab[data-page]").forEach(t => {
        t.classList.toggle("active", t.dataset.page === page);
    });

    const isLowEnd = document.body.classList.contains('low-end-mode');

    if (!isLowEnd) {
        container.style.opacity = '0';
        container.style.transform = 'translateY(10px)';
    }

    setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
        container.innerHTML = '<div class="loading glitch" data-text="LOADING...">LOADING ARCHIVE...</div>';

        if (window.audioUnlocked && loadSfx) {
            loadSfx.currentTime = 0;
            loadSfx.volume = 0.3;
            loadSfx.play().catch(() => { });
        }

        let content = "";
        try {
            switch (page) {
                case "home": content = typeof renderHome === "function" ? renderHome() : ""; break;
                case "valuables": content = typeof renderValuables === "function" ? renderValuables() : ""; break;
                case "atms": content = typeof renderATMs === "function" ? renderATMs() : ""; break;
                case "weapons": content = typeof renderWeapons === "function" ? renderWeapons() : ""; break;
                case "vehicles": content = typeof renderVehicles === "function" ? renderVehicles() : ""; break;
                case "gun-crates": content = typeof renderGunCrates === "function" ? renderGunCrates() : ""; break;
                case "missions": content = typeof renderMissions === "function" ? renderMissions() : ""; break;
                case "npcs": content = typeof renderNPCs === "function" ? renderNPCs() : ""; break;
                case "locations": content = typeof renderLocations === "function" ? renderLocations() : ""; break;
                case "store": content = typeof renderStore === "function" ? renderStore() : ""; break;
                case "items": content = typeof renderItems === "function" ? renderItems() : ""; break;
                case "events": content = typeof renderEvents === "function" ? renderEvents() : ""; break;
                case "promo-codes": content = typeof renderPromoCodes === "function" ? renderPromoCodes() : ""; break;
                case "tips-and-tricks": content = typeof renderTipsAndTricks === "function" ? renderTipsAndTricks() : ""; break;
                case "creator-program": content = typeof renderCreatorProgram === "function" ? renderCreatorProgram() : ""; break;
                case "about": content = typeof renderAbout === "function" ? renderAbout() : ""; break;
                case "contact": content = typeof renderContact === "function" ? renderContact() : ""; break;
                case "disclaimer": content = typeof renderDisclaimer === "function" ? renderDisclaimer() : ""; break;
                case "privacy": content = typeof renderPrivacy === "function" ? renderPrivacy() : ""; break;
                default: content = `<h2>Page Not Found</h2><p><a href="/" data-page="home">Return to the Wanted Wiki home page</a></p>`;
            }
        } catch (e) {
            console.error("Error rendering page:", page, e);
            content = `<section class="page-render-error"><h2>ERROR</h2><p>Failed to load ${page}. Check console for details.</p></section>`;
        }

        container.innerHTML = content;
        setPageMeta(page);

        const pageLabel = document.getElementById('page-label');
        if (pageLabel) pageLabel.textContent = PAGE_NAMES[page] || page.toUpperCase();
        const breadcrumb = document.getElementById('page-breadcrumb');
        if (breadcrumb) {
            breadcrumb.classList.add('visible');
            clearTimeout(breadcrumb._hideTimer);
            breadcrumb._hideTimer = setTimeout(() => breadcrumb.classList.remove('visible'), 1200);
        }

        if (sectionId) {
            requestAnimationFrame(() => scrollToPageSection(sectionId));
        }

        if (saveToHistory) {
            const url = window.location.protocol === 'file:'
                ? `${window.location.pathname}${page === "home" ? '' : `#${page}`}`
                : page === "home" ? "/" : `/${page}${sectionId ? `#${sectionId}` : ''}`;
            window.history.pushState({ page }, "", url);
        }

        document.dispatchEvent(new CustomEvent('wantedPageChanged', { detail: { page } }));

        if (page === "home") {
            if (typeof initCountdownTimer === "function") initCountdownTimer();
            if (typeof initVaultGuesser === "function") initVaultGuesser();
        }
        if (typeof initAdSense === "function") initAdSense(page);

        const cards = container.querySelectorAll('.val-card');

        if (isLowEnd) {
            container.style.opacity = '1';
            container.style.transform = 'none';
            cards.forEach(card => {
                card.style.opacity = '1';
                card.style.transform = 'none';
                card.style.transition = 'none';
            });
            return;
        }

        cards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px) skew(-1deg)';
        });

        requestAnimationFrame(() => {
            container.style.opacity = '1';
            container.style.transform = 'translateY(0)';
            cards.forEach((card, index) => {
                setTimeout(() => {
                    card.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1), opacity 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
                    card.style.opacity = '1';
                    card.style.transform = '';
                }, Math.min(index, 13) * 18);
            });
        });
    }, isLowEnd ? 0 : 60);
}

window.addEventListener("popstate", (event) => {
    if (typeof _handleItemPagePath === 'function' && _handleItemPagePath()) return;

    const hash = window.location.hash.replace(/^#/, '');

    if (hash.startsWith('item/') && typeof _handleItemPageHash === 'function') {
        if (_handleItemPageHash(hash)) return;
    }

    const path = getRoutePath();
    let page = (event.state && event.state.page) || (VALID_PAGES.includes(path) ? path : null);
    if (!page) {
        page = VALID_PAGES.includes(hash) ? hash : "home";
    }

    loadPage(page, false);
});

function initApp() {
    const bootPath = getRoutePath();
    const bootHash = window.location.hash.replace(/^#/, '');
    if (window.location.protocol !== 'file:' && !VALID_PAGES.includes(bootPath) && VALID_PAGES.includes(bootHash)) {
        window.history.replaceState({ page: bootHash }, '', bootHash === 'home' ? '/' : `/${bootHash}`);
    }

    const themeSelect = document.getElementById('theme-select');
    if (themeSelect) {
        const storedTheme = localStorage.getItem('visualTheme');
        const savedTheme = ['christmas', 'classic', 'frutiger-aero'].includes(storedTheme) ? storedTheme : 'classic';
        themeSelect.value = savedTheme;
        const applyTheme = (theme, initial = false) => {
            const useChristmasTheme = theme === 'christmas';
            const useAeroTheme = theme === 'frutiger-aero';
            document.body.classList.toggle('frutiger-aero', useAeroTheme);
            document.body.classList.toggle('christmas-theme', useChristmasTheme);
            const activeTheme = theme === 'frutiger-aero' ? 'frutiger-aero' : useChristmasTheme ? 'christmas' : 'classic';
            localStorage.setItem('visualTheme', activeTheme);
            document.dispatchEvent(new CustomEvent('wantedThemeChanged', {
                detail: { theme: activeTheme, initial }
            }));
        };

        applyTheme(savedTheme, true);
        themeSelect.addEventListener('change', () => applyTheme(themeSelect.value));
    }

    if (typeof initMobileMenu === 'function') initMobileMenu();
    if (typeof initDropdownNav === 'function') initDropdownNav();
    if (typeof initSettingsPanel === 'function') initSettingsPanel(clickSfx);
    if (typeof initHeaderResize === 'function') initHeaderResize();
    if (typeof initSidebarToggle === 'function') initSidebarToggle(clickSfx);
    if (typeof initSearch === 'function') initSearch(container, window.renderSearchItem);

    const initGlobalSounds = () => {
        const interactiveSelectors = [
            'button',
            '.tab',
            '.sort-btn',
            '.card-details-toggle',
            '.val-toggle',
            '.card-overlay-button',
            '.attachment-category-header',
            '.settings-toggle',
            '.settings-close',
            '.low-end-toggle',
            '.sidebar-toggle',
            '.always-show-more-toggle',
            '.hamburger',
            '.settings-backdrop',
            '.setting-select',
            '.page-jump-nav a',
            '.home-category-card',
            'a'
        ].join(', ');

        const resumeAudio = (event) => {
            if (event.target.closest('#bgm-stop-btn')) return;
            if (bgm && bgm.paused) playBGM();
        };

        document.addEventListener('click', (e) => {
            resumeAudio(e);
            const el = e.target.closest(interactiveSelectors);
            if (el && window.audioUnlocked && clickSfx) {
                clickSfx.currentTime = 0;
                clickSfx.volume = 0.4;
                clickSfx.play().catch(() => { });
            }
        }, true);

        document.addEventListener('mouseover', (e) => {
            const el = e.target.closest(interactiveSelectors);
            if (!window.matchMedia('(hover: hover)').matches) return;
            if (el && window.audioUnlocked && hoverSfx) {
                if (el.dataset.hovered === "true") return;
                el.dataset.hovered = "true";

                hoverSfx.currentTime = 0;
                hoverSfx.volume = 0.2;
                hoverSfx.play().catch(() => { });
            }
        }, true);

        document.addEventListener('mouseout', (e) => {
            const el = e.target.closest(interactiveSelectors);
            if (el && !el.contains(e.relatedTarget)) {
                el.dataset.hovered = "false";
            }
        }, true);
    };

    initGlobalSounds();
    if (bgm && volumeSlider) {
        const savedVol = localStorage.getItem("bgmVolume") || 0.05;
        volumeSlider.value = savedVol;
        bgm.volume = savedVol;

        volumeSlider.addEventListener("input", () => {
            bgm.volume = volumeSlider.value;
            localStorage.setItem("bgmVolume", volumeSlider.value);
        });
    }

    if (sizeSlider) {
        const savedSize = localStorage.getItem("cardSize") || 150;
        sizeSlider.value = savedSize;
        document.documentElement.style.setProperty('--card-min-size', `${savedSize}px`);

        sizeSlider.addEventListener("input", () => {
            document.documentElement.style.setProperty('--card-min-size', `${sizeSlider.value}px`);
            localStorage.setItem("cardSize", sizeSlider.value);
        });
    }

    document.addEventListener('click', (e) => {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

        const link = e.target.closest('a');
        if (!link || link.target === '_blank' || link.hasAttribute('download')) return;
        if (!link.hasAttribute('href')) return;

        const url = new URL(link.href, window.location.href);
        if (url.origin !== window.location.origin) return;

        const linkedPage = link.dataset.page || url.pathname.replace(/^\/+|\/+$/g, '');
        const page = linkedPage || 'home';
        if (!VALID_PAGES.includes(page)) return;

        e.preventDefault();
        const hash = url.hash.replace(/^#/, '').toLowerCase();
        const sectionId = page === 'weapons'
            ? (hash.startsWith('weapons-') ? hash : hash ? `weapons-${hash}` : null)
            : null;
        loadPage(page, true, sectionId);
    });

    const DEFERRED_PAGES = ["atms", "events", "gun-crates", "items", "locations", "missions", "npcs", "store", "tips-and-tricks", "valuables", "vehicles", "weapons"];

    window.__deferredReady = false;
    document.addEventListener('wantedDeferredReady', () => {
        window.__deferredReady = true;
        if (window.__pendingDeferredPage) {
            const page = window.__pendingDeferredPage;
            window.__pendingDeferredPage = null;
            loadPage(page, false);
        }
    }, { once: true });

    if (typeof initGarage === 'function') {
        initGarage((skipped) => {
            window.audioUnlocked = true;

            const currentPath = getRoutePath();
            if (/^guides(?:\/|$)/i.test(currentPath)) {
                if (!skipped) playBGM();
                return;
            }

            if (typeof _handleItemPagePath === 'function' && _handleItemPagePath()) {
                if (!skipped) playBGM();
                return;
            }

            const hash = window.location.hash.replace(/^#/, '');

            if (hash.startsWith('item/') && typeof _handleItemPageHash === 'function') {
                if (!skipped) playBGM();
                _handleItemPageHash(hash);
                return;
            }

            const path = getRoutePath();
            if (window.location.protocol !== 'file:' && !VALID_PAGES.includes(path) && VALID_PAGES.includes(hash)) {
                window.history.replaceState({ page: hash }, '', hash === 'home' ? '/' : `/${hash}`);
            }
            const initialPage = window.location.protocol === 'file:' && VALID_PAGES.includes(hash)
                ? hash
                : VALID_PAGES.includes(path) ? path : VALID_PAGES.includes(hash) ? hash : "home";
            const initialSectionId = initialPage === 'weapons' && hash
                ? (hash.startsWith('weapons-') ? hash : `weapons-${hash}`)
                : null;

            const targetTab = document.querySelector(`.tab[data-page="${initialPage}"]`);
            if (targetTab) {
                targetTab.classList.add("active");
            }

            const RENDERER_MAP = {
                home: 'renderHome', valuables: 'renderValuables', atms: 'renderATMs',
                weapons: 'renderWeapons', vehicles: 'renderVehicles', 'gun-crates': 'renderGunCrates',
                missions: 'renderMissions', npcs: 'renderNPCs', locations: 'renderLocations',
                store: 'renderStore', items: 'renderItems', events: 'renderEvents', 'promo-codes': 'renderPromoCodes', 'tips-and-tricks': 'renderTipsAndTricks', about: 'renderAbout', contact: 'renderContact', disclaimer: 'renderDisclaimer', privacy: 'renderPrivacy'
            };
            const rendererName = RENDERER_MAP[initialPage] || '';
            const rendererReady = !DEFERRED_PAGES.includes(initialPage) || typeof window[rendererName] === 'function';

            if (!rendererReady) {
                if (window.__deferredReady) {
                    if (skipped) {
                        loadPage(initialPage, false, initialSectionId);
                    } else {
                        playBGM();
                        loadPage(initialPage, false, initialSectionId);
                    }
                } else {
                    window.__pendingDeferredPage = initialPage;
                    if (!skipped) playBGM();
                }
            } else {
                if (skipped) {
                    loadPage(initialPage, false, initialSectionId);
                } else {
                    playBGM();
                    loadPage(initialPage, false, initialSectionId);
                }
            }
        });
    }

    const startAudioOnInteraction = (event) => {
        if (event.target.closest('#bgm-stop-btn')) return;
        if (bgm && bgm.paused) playBGM();
    };
    window.addEventListener('mousedown', startAudioOnInteraction, true);
    window.addEventListener('keydown', startAudioOnInteraction, true);

    let wasPlayingBeforeTabHidden = false;
    document.addEventListener('visibilitychange', () => {
        if (!bgm) return;

        if (document.hidden) {
            wasPlayingBeforeTabHidden = !bgm.paused;
            bgm.pause();
            return;
        }

        if (wasPlayingBeforeTabHidden && !window.audioStopped) playBGM();
        wasPlayingBeforeTabHidden = false;
    });

    if (bgmStopBtn) {
        const syncBGMStopButton = () => {
            const isStopped = window.audioStopped;
            bgmStopBtn.textContent = isStopped ? 'Resume Music' : 'Stop Music';
            bgmStopBtn.setAttribute('aria-pressed', String(isStopped));
        };

        syncBGMStopButton();
        bgmStopBtn.addEventListener('click', () => {
            window.audioStopped = !window.audioStopped;
            localStorage.setItem('bgmStopped', String(window.audioStopped));
            if (window.audioStopped) {
                if (bgm) bgm.pause();
            } else {
                playBGM();
            }
            syncBGMStopButton();
        });
    }

    const lowEndToggle = document.getElementById("low-end-toggle");
    const lowEndStatus = document.getElementById("low-end-status");
    if (lowEndToggle && lowEndStatus) {
        const syncLowEndToggle = () => {
            const isLowEnd = document.body.classList.contains("low-end-mode");
            lowEndToggle.classList.toggle("active", isLowEnd);
            lowEndStatus.textContent = isLowEnd ? 'ON' : 'OFF';
        };

        syncLowEndToggle();
        window.addEventListener('pageshow', syncLowEndToggle);
        lowEndToggle.addEventListener("click", () => {
            const active = document.body.classList.toggle("low-end-mode");
            lowEndToggle.classList.toggle("active", active);
            lowEndStatus.textContent = active ? 'ON' : 'OFF';
            localStorage.setItem("lowEndMode", active ? "true" : "false");
        });
    }


    const introToggle = document.getElementById("intro-toggle");
    const introStatus = document.getElementById("intro-status");
    if (introToggle && introStatus) {
        const isOn = localStorage.getItem("skipGarageIntro") === "false";

        if (isOn) introToggle.classList.add("active");
        introStatus.textContent = isOn ? 'ON' : 'OFF';

        introToggle.addEventListener("click", () => {
            const nowOn = introToggle.classList.toggle("active");
            introStatus.textContent = nowOn ? 'ON' : 'OFF';
            localStorage.setItem("skipGarageIntro", nowOn ? "false" : "true");
        });
    }

    const bgmUploadBtn = document.getElementById("bgm-upload-btn");
    const bgmResetBtn = document.getElementById("bgm-reset-btn");
    const bgmUpload = document.getElementById("bgm-upload");

    let _audioDB = null;
    const getAudioDB = () => new Promise((resolve, reject) => {
        if (_audioDB) { resolve(_audioDB); return; }
        const req = indexedDB.open("audioStorage", 1);
        req.onupgradeneeded = (e) => e.target.result.createObjectStore("audio");
        req.onsuccess = (e) => { _audioDB = e.target.result; resolve(_audioDB); };
        req.onerror = () => reject(req.error);
    });

    const getCustomMusic = async () => {
        try {
            const db = await getAudioDB();
            return new Promise((resolve) => {
                const getReq = db.transaction("audio", "readonly").objectStore("audio").get("custom_bgm");
                getReq.onsuccess = () => resolve(getReq.result);
                getReq.onerror = () => resolve(null);
            });
        } catch (_) { return null; }
    };

    const saveCustomMusic = async (data) => {
        const db = await getAudioDB();
        return new Promise((resolve) => {
            const tx = db.transaction("audio", "readwrite");
            tx.objectStore("audio").put(data, "custom_bgm");
            tx.oncomplete = () => resolve();
        });
    };

    const deleteCustomMusic = async () => {
        const db = await getAudioDB();
        return new Promise((resolve) => {
            const tx = db.transaction("audio", "readwrite");
            tx.objectStore("audio").delete("custom_bgm");
            tx.oncomplete = () => resolve();
        });
    };

    const setThemeTrack = (theme) => {
        if (!bgm || bgm.dataset.customUrl) return;

        const nextTrack = theme === 'frutiger-aero'
            ? 'sounds/aero-background.aac'
            : theme === 'christmas' ? 'sounds/christmas-background.aac' : 'sounds/background.aac';
        if (bgm.getAttribute('src') === nextTrack) return;

        const resumePlayback = window.audioUnlocked && !bgm.paused;
        bgm.pause();
        bgm.src = nextTrack;
        bgm.load();
        if (resumePlayback) playBGM();
    };

    const updateBGM = async () => {
        const customData = await getCustomMusic();
        if (customData && bgm) {
            const blob = new Blob([customData], { type: 'audio/aac' });
            const url = URL.createObjectURL(blob);
            if (bgm.dataset.customUrl) URL.revokeObjectURL(bgm.dataset.customUrl);
            bgm.src = url;
            bgm.dataset.customUrl = url;
            playBGM();
        } else {
            setThemeTrack(localStorage.getItem('visualTheme'));
        }
    };

    document.addEventListener('wantedThemeChanged', async (event) => {
        if (await getCustomMusic()) return;
        setThemeTrack(event.detail.theme);
    });

    if (bgmUploadBtn && bgmUpload) {
        bgmUploadBtn.addEventListener("click", () => bgmUpload.click());
        bgmUpload.addEventListener("change", async (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = async (event) => {
                    await saveCustomMusic(event.target.result);
                    await updateBGM();
                };
                reader.readAsArrayBuffer(file);
            }
        });
    }

    if (bgmResetBtn) {
        bgmResetBtn.addEventListener("click", async () => {
            await deleteCustomMusic();
            if (bgm) {
                if (bgm.dataset.customUrl) URL.revokeObjectURL(bgm.dataset.customUrl);
                delete bgm.dataset.customUrl;
                const theme = localStorage.getItem('visualTheme');
                bgm.src = theme === 'frutiger-aero'
                    ? "sounds/aero-background.aac"
                    : theme === 'christmas' ? "sounds/christmas-background.aac" : "sounds/background.aac";
                playBGM();
            }
        });
    }

    updateBGM();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp, { once: true });
} else {
    initApp();
}
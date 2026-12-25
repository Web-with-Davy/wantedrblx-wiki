(() => {
    if (window.location.protocol === 'file:') return;

    const VERSION_KEY = 'wanted-wiki-deployment-version';
    const RELOAD_PARAM = '__wanted_version';
    const RELOAD_ATTEMPT_KEY = '__wanted_reload_attempt';
    const CHECK_INTERVAL_MS = 60_000;
    const UPDATE_COUNTDOWN_MS = 10_000;
    let reloadStarted = false;
    let countdownTimer = null;

    // Clean up cache-busting reload parameter from URL bar after load without causing a reload
    const currentUrl = new URL(window.location.href);
    let strippedParam = false;
    if (currentUrl.searchParams.has(RELOAD_PARAM)) {
        currentUrl.searchParams.delete(RELOAD_PARAM);
        strippedParam = true;
    }
    if (currentUrl.searchParams.has('__v')) {
        currentUrl.searchParams.delete('__v');
        strippedParam = true;
    }
    if (strippedParam) {
        if (/\/index\.html$/i.test(currentUrl.pathname)) {
            currentUrl.pathname = currentUrl.pathname.replace(/index\.html$/i, '');
        }
        window.history.replaceState({}, document.title, `${currentUrl.pathname}${currentUrl.search}${currentUrl.hash}`);
    }

    function getCurrentVersion() {
        return window.__WANTED_VERSION || document.querySelector('meta[name="app-version"]')?.content || null;
    }

    async function fetchServerVersion() {
        const timestamp = Date.now();
        // 1. Try static version.json first (fast, reliable, zero GitHub API rate limits)
        try {
            const res = await fetch(`/version.json?_t=${timestamp}`, {
                cache: 'no-store',
                headers: { 'Accept': 'application/json', 'Cache-Control': 'no-cache' }
            });
            if (res.ok) {
                const data = await res.json();
                if (data && typeof data.version === 'string' && data.version) {
                    return data.version;
                }
            }
        } catch (_) {}

        // 2. Fallback to /version endpoint if version.json is not directly reachable
        try {
            const res = await fetch(`/version?_t=${timestamp}`, {
                cache: 'no-store',
                headers: { 'Accept': 'application/json', 'Cache-Control': 'no-cache' }
            });
            if (res.ok) {
                const data = await res.json();
                if (data && typeof data.version === 'string' && data.version) {
                    return data.version;
                }
            }
        } catch (_) {}

        return null;
    }

    function wasReloadAttemptedForVersion(serverVersion) {
        try {
            const attempt = JSON.parse(sessionStorage.getItem(RELOAD_ATTEMPT_KEY) || 'null');
            return attempt?.version === serverVersion;
        } catch (_) {
            return false;
        }
    }

    async function clearBrowserCaches() {
        if ('caches' in window) {
            try {
                const cacheNames = await caches.keys();
                await Promise.allSettled(cacheNames.map(cacheName => caches.delete(cacheName)));
            } catch (error) {
                console.warn('Could not clear site caches.', error);
            }
        }

        if ('serviceWorker' in navigator) {
            try {
                const registrations = await navigator.serviceWorker.getRegistrations();
                await Promise.allSettled(registrations.map(registration => registration.unregister()));
            } catch (error) {
                console.warn('Could not unregister service workers.', error);
            }
        }
    }

    function showUpdateNotice(serverVersion) {
        const notice = document.createElement('section');
        notice.id = 'site-update-notice';
        notice.setAttribute('role', 'alert');
        notice.setAttribute('aria-atomic', 'true');

        const message = document.createElement('div');
        message.className = 'site-update-message';

        const title = document.createElement('strong');
        title.textContent = 'Site update ready';

        const description = document.createElement('p');
        description.textContent = 'A new version is ready. This page will refresh automatically in 10 seconds.';
        message.append(title, description);

        const countdown = document.createElement('div');
        countdown.className = 'site-update-countdown';
        countdown.setAttribute('aria-hidden', 'true');

        const seconds = document.createElement('span');
        seconds.textContent = '10';
        const unit = document.createElement('small');
        unit.textContent = 'SEC';
        countdown.append(seconds, unit);

        const reloadButton = document.createElement('button');
        reloadButton.type = 'button';
        reloadButton.className = 'site-update-reload';
        reloadButton.textContent = 'Reload now';

        let navigationStarted = false;
        const executeReload = () => {
            if (navigationStarted) return;
            navigationStarted = true;
            if (countdownTimer !== null) window.clearTimeout(countdownTimer);
            const reloadUrl = new URL(window.location.href);
            if (!/\/index\.html$/i.test(reloadUrl.pathname)) {
                reloadUrl.pathname = reloadUrl.pathname.endsWith('/')
                    ? `${reloadUrl.pathname}index.html`
                    : `${reloadUrl.pathname}/index.html`;
            }
            reloadUrl.searchParams.set(RELOAD_PARAM, `${serverVersion}-${Date.now()}`);
            reloadUrl.searchParams.set('__v', serverVersion);
            window.location.replace(reloadUrl.href);
        };

        reloadButton.addEventListener('click', executeReload);
        notice.append(message, countdown, reloadButton);
        document.body.appendChild(notice);

        const deadline = Date.now() + UPDATE_COUNTDOWN_MS;
        const updateCountdown = () => {
            if (countdownTimer !== null) window.clearTimeout(countdownTimer);
            countdownTimer = null;

            const remaining = deadline - Date.now();
            if (remaining <= 0) {
                executeReload();
                return;
            }

            seconds.textContent = String(Math.ceil(remaining / 1000));
            countdownTimer = window.setTimeout(updateCountdown, Math.min(1000, remaining));
        };

        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible') updateCountdown();
        });
        updateCountdown();
    }

    async function checkForUpdate() {
        if (reloadStarted) return;

        const currentVersion = getCurrentVersion();
        if (!currentVersion) return;

        try {
            const serverVersion = await fetchServerVersion();
            if (!serverVersion || reloadStarted) return;

            // Running page already has the latest published version
            if (serverVersion === currentVersion) {
                try {
                    sessionStorage.removeItem(RELOAD_ATTEMPT_KEY);
                    localStorage.setItem(VERSION_KEY, serverVersion);
                } catch (_) {}
                return;
            }

            // Avoid repeating a failed refresh notice for the same published version.
            if (wasReloadAttemptedForVersion(serverVersion)) return;

            reloadStarted = true;
            try {
                sessionStorage.setItem(RELOAD_ATTEMPT_KEY, JSON.stringify({
                    version: serverVersion,
                    time: Date.now()
                }));
                localStorage.setItem(VERSION_KEY, serverVersion);
            } catch (_) {}

            void clearBrowserCaches();
            showUpdateNotice(serverVersion);
        } catch (error) {
            reloadStarted = false;
            console.warn('Could not check for a site update.', error);
        }
    }

    // Defer initial check slightly so it doesn't contend with initial page paint
    setTimeout(checkForUpdate, 3_000);
    window.setInterval(checkForUpdate, CHECK_INTERVAL_MS);
    window.addEventListener('focus', checkForUpdate);
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') checkForUpdate();
    });
})();

(function () {
    'use strict';

    const SEEN_KEY = 'santaGiveawayLetterNoticeSeen_v3';
    const ENTRY_URL = 'https://wanted-youtube-videos.the-davy-devv.workers.dev/giveaway/entries';

    function hasSeenLetter() {
        try {
            return localStorage.getItem(SEEN_KEY) === 'true';
        } catch (_) {
            return false;
        }
    }

    function rememberLetter() {
        try {
            localStorage.setItem(SEEN_KEY, 'true');
        } catch (_) {}
    }

    function openLetter() {
        if (document.getElementById('santa-giveaway-dialog')) return;

        const dialog = document.createElement('dialog');
        dialog.id = 'santa-giveaway-dialog';
        dialog.className = 'santa-giveaway-dialog';
        dialog.setAttribute('aria-labelledby', 'santa-giveaway-title');
        dialog.setAttribute('aria-describedby', 'santa-giveaway-copy santa-giveaway-privacy');
        dialog.innerHTML = `
            <article class="santa-letter">
                <header class="santa-letter-header">
                    <div class="santa-letter-heading">
                        <span class="santa-letter-overline">A note from the North Pole</span>
                        <h2 id="santa-giveaway-title">Santa's wanted list</h2>
                        <p>One little letter. One very big present.</p>
                    </div>
                    <img class="santa-letter-image" src="images/events/christmas-2025.webp" alt="Santa beside his bright red sleigh">
                    <button class="santa-letter-close" type="button" aria-label="Close Santa's letter">×</button>
                </header>
                <div class="santa-letter-body">
                    <p class="santa-letter-address">Dear player,</p>
                    <p id="santa-giveaway-copy" class="santa-letter-copy">The elves found room for one more name on the list. Add your Roblox username for a chance to receive a big holiday present in the Wanted Wiki community giveaway.</p>
                <form id="santa-giveaway-form" class="santa-letter-form">
                    <label for="santa-roblox-username">Your Roblox username</label>
                    <input id="santa-roblox-username" name="username" type="text" minlength="3" maxlength="20" pattern="[A-Za-z0-9][A-Za-z0-9_]{1,18}[A-Za-z0-9]" autocomplete="off" autocapitalize="none" spellcheck="false" required>
                    <label class="santa-letter-consent">
                        <input name="consent" type="checkbox" required>
                        <span>I agree to send my username for giveaway entry administration.</span>
                    </label>
                    <p id="santa-giveaway-privacy" class="santa-letter-privacy">Your username will be stored by Cloudflare for giveaway administration. Never enter your password. This independent fan giveaway is not sponsored by Roblox.</p>
                    <p id="santa-giveaway-status" class="santa-letter-status" role="status" aria-live="polite"></p>
                    <div class="santa-letter-actions">
                        <button class="santa-letter-submit" type="submit">Send to Santa</button>
                        <button class="santa-letter-dismiss" type="button">Maybe later</button>
                    </div>
                </form>
                <p class="santa-letter-signoff">Wishing you a merry heist,<br><strong>Santa &amp; the Wiki elves</strong></p>
                </div>
            </article>`;

        document.body.appendChild(dialog);
        dialog.showModal();

        let entrySubmitted = false;
        dialog.querySelector('#santa-roblox-username').focus();
        dialog.querySelector('.santa-letter-dismiss').addEventListener('click', () => {
            dialog.close();
        });
        dialog.querySelector('.santa-letter-close').addEventListener('click', () => dialog.close());
        dialog.addEventListener('close', () => dialog.remove(), { once: true });
        dialog.querySelector('#santa-giveaway-form').addEventListener('submit', async event => {
            event.preventDefault();
            const form = event.currentTarget;
            const submitButton = form.querySelector('.santa-letter-submit');
            const status = form.querySelector('#santa-giveaway-status');
            submitButton.disabled = true;
            submitButton.textContent = 'Sending...';
            status.textContent = 'Sending your note to the North Pole...';

            try {
                const response = await fetch(ENTRY_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        username: form.elements.username.value.trim(),
                        consent: form.elements.consent.checked
                    })
                });
                if (!response.ok) throw new Error(response.status === 429 ? 'Please wait a minute before trying again.' : 'We could not send your entry. Please try again later.');
                entrySubmitted = true;
                rememberLetter();
                status.textContent = 'Your entry was sent. Check the Wanted Wiki for giveaway updates.';
                submitButton.textContent = 'Entry sent';
                window.setTimeout(() => dialog.close(), 1600);
            } catch (error) {
                status.textContent = error.message || 'We could not send your entry. Please try again later.';
                submitButton.disabled = false;
                submitButton.textContent = 'Try again';
            }
        });
    }

    function showNotice() {
        if (hasSeenLetter() || document.getElementById('santa-giveaway-notice')) return;

        const notice = document.createElement('aside');
        notice.id = 'santa-giveaway-notice';
        notice.className = 'santa-giveaway-notice';
        notice.setAttribute('role', 'status');
        notice.setAttribute('aria-label', "Santa's letter notification");
        notice.innerHTML = `
            <button class="santa-notice-open" type="button">
                <span class="santa-notice-postage" aria-hidden="true">
                    <img src="images/events/christmas-2025.webp" alt="">
                </span>
                <span class="santa-notice-copy">
                    <span class="santa-notice-overline">North Pole / Air Mail</span>
                    <span class="santa-notice-title">A letter from Santa!</span>
                    <span class="santa-notice-detail">Tap to open your holiday note</span>
                </span>
            </button>
            <button class="santa-notice-dismiss" type="button" aria-label="Dismiss Santa's letter notification">×</button>`;

        document.body.appendChild(notice);
        notice.querySelector('.santa-notice-open').addEventListener('click', () => {
            notice.remove();
            openLetter();
        });
        notice.querySelector('.santa-notice-dismiss').addEventListener('click', () => notice.remove());
    }

    if (hasSeenLetter()) return;

    const stylesheet = document.createElement('link');
    const version = window.__WANTED_VERSION || document.querySelector('meta[name="app-version"]')?.content;
    stylesheet.rel = 'stylesheet';
    const stylesheetUrl = new URL('css/features/santa-giveaway.css', document.baseURI);
    if (version) stylesheetUrl.searchParams.set('v', version);
    stylesheet.href = stylesheetUrl.href;
    stylesheet.onload = () => window.setTimeout(showNotice, 1200);
    stylesheet.onerror = () => window.setTimeout(showNotice, 1200);
    document.head.appendChild(stylesheet);
})();
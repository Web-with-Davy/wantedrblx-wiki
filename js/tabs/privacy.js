function renderPrivacy() {
    return `
        <article class="policy-page">
            <header class="policy-header">
                <p class="policy-eyebrow">SITE POLICY</p>
                <h1>Privacy Policy</h1>
                <p class="policy-updated">Last updated: December 19, 2026</p>
            </header>

            <section class="policy-section">
                <h2>About this policy</h2>
                <p>This Privacy Policy explains how Wanted Wiki collects and uses information when you visit wantedrblx.com. Wanted Wiki is a community reference site for the Roblox game Wanted.</p>
            </section>

            <section class="policy-section">
                <h2>Information we collect</h2>
                <p>Wanted Wiki does not require an account. If you choose to enter the community giveaway, we collect the Roblox username you submit and the time of your entry. Do not submit a password, email address, or other personal information.</p>
                <p>The site stores some preferences in your browser's local storage, such as theme, layout, audio, and display settings. These settings stay on your device and are not sent to us.</p>
                <p>Giveaway usernames are sent to our Cloudflare Worker and stored in the dedicated Cloudflare D1 database for giveaway administration. Entries are retained while they are needed to administer the giveaway and related requests. Contact the Wanted Wiki team through the Discord server below with privacy questions or requests.</p>
                <p>Our hosting and security providers may process technical information such as IP address, browser type, requested URL, and request time to deliver and protect the site.</p>
            </section>

            <section class="policy-section">
                <h2>Advertising</h2>
                <p>Wanted Wiki displays Google AdSense advertisements on eligible game-reference pages. Google and its advertising partners may process information such as your IP address, browser or device information, page URL, and ad interactions to serve, measure, limit, and protect advertising. They may use cookies, web beacons, or similar technologies. Third parties may place or read cookies in your browser or use web beacons or IP addresses as a result of ad serving.</p>
                <p>Read <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">how Google uses data when you use partner sites or apps</a>. You can manage available advertising personalization settings at <a href="https://adssettings.google.com/" target="_blank" rel="noopener">Google Ad Settings</a>.</p>
                <p>Ads are labeled and kept separate from the site's editorial content. We do not control the content of individual advertisements.</p>
            </section>

            <section class="policy-section">
                <h2>Cookies and consent</h2>
                <p>Google ad requests are made only on eligible game-reference pages after the site receives a completed TCF consent signal. If a consent platform is unavailable or has not completed its signal, the site does not request ads. In regions where Google requires a certified consent platform, the publisher must configure an eligible Google-certified CMP. Available advertising personalization options depend on your choices and location.</p>
                <p>This privacy page does not request an advertisement. You can manage available advertising personalization settings at <a href="https://adssettings.google.com/" target="_blank" rel="noopener">Google Ad Settings</a>; changing those settings may not disable all advertising.</p>
                <p>Disabling cookies or using an ad blocker may affect advertising, but it does not prevent you from using the wiki.</p>
            </section>

            <section class="policy-section">
                <h2>Children's privacy</h2>
                <p>Roblox has a broad audience that includes minors. The giveaway is optional. If you are under 13, ask a parent or guardian before submitting a Roblox username. Parents or guardians can contact us through the <a href="https://discord.gg/3NqFCz5sRx" target="_blank" rel="noopener">Wanted Wiki Discord server</a>.</p>
            </section>

            <section class="policy-section">
                <h2>Third-party links</h2>
                <p>The wiki links to Roblox, Discord, Buy Me a Coffee, YouTube, X, and other third-party services. Their privacy practices are governed by their own policies, not this one.</p>
            </section>

            <section class="policy-section">
                <h2>Changes and contact</h2>
                <p>We may update this policy when the site, advertising providers, or applicable requirements change. The latest version will always be posted on this page.</p>
                <p>For privacy questions or requests, contact the Wanted Wiki team through the <a href="https://discord.gg/3NqFCz5sRx" target="_blank" rel="noopener">Wanted Wiki Discord server</a>.</p>
            </section>

            <a class="policy-back-link" href="/" data-page="home">← Back to the wiki</a>
        </article>
    `;
}

function renderAbout() {
    return `
        <article class="policy-page">
            <header class="policy-header">
                <p class="policy-eyebrow">SITE INFO</p>
                <h1>About Wanted Wiki</h1>
            </header>

            <section class="policy-section">
                <h2>What this site is</h2>
                <p>Wanted Wiki (wantedrblx.com) is an independent, fan-run reference site for the Roblox game Wanted. It collects game data that players look up often: weapons, vehicles, missions, NPCs, valuables, ATMs and vaults, gun crates, store items, locations, events, and promo codes.</p>
            </section>

            <section class="policy-section">
                <h2>How data is maintained</h2>
                <p>Entries are collected and checked in-game by community contributors. Values such as prices, rewards, cooldowns, and damage stats can change after game updates. Missing fields are left blank or marked unknown rather than guessed.</p>
            </section>

            <section class="policy-section">
                <h2>Who runs it</h2>
                <p>Wanted Wiki is maintained by players and volunteers through the <a href="https://discord.gg/3NqFCz5sRx" target="_blank" rel="noopener">Wanted Wiki Discord server</a>. It is not run by Roblox or DevvGames.</p>
            </section>

            <a class="policy-back-link" href="/" data-page="home">← Back to the wiki</a>
        </article>
    `;
}

function renderContact() {
    return `
        <article class="policy-page">
            <header class="policy-header">
                <p class="policy-eyebrow">SITE INFO</p>
                <h1>Contact</h1>
            </header>

            <section class="policy-section">
                <h2>Reach the wiki team</h2>
                <p>The fastest way to contact the Wanted Wiki team is through the <a href="https://discord.gg/3NqFCz5sRx" target="_blank" rel="noopener">Wanted Wiki Discord server</a>.</p>
            </section>

            <section class="policy-section">
                <h2>Reporting wrong or outdated info</h2>
                <p>If a stat, price, reward, location, or promo code looks out of date, post the item name and what you saw in-game on Discord. A screenshot helps contributors verify the change faster.</p>
            </section>

            <section class="policy-section">
                <h2>Privacy and site requests</h2>
                <p>For questions about the <a href="/privacy" data-page="privacy">Privacy Policy</a>, community giveaways, or content removal requests, message a staff member on the Discord server above.</p>
            </section>

            <a class="policy-back-link" href="/" data-page="home">← Back to the wiki</a>
        </article>
    `;
}

function renderDisclaimer() {
    return `
        <article class="policy-page">
            <header class="policy-header">
                <p class="policy-eyebrow">SITE INFO</p>
                <h1>Disclaimer</h1>
            </header>

            <section class="policy-section">
                <h2>Unofficial fan site</h2>
                <p>Wanted Wiki is an unofficial community reference site for the Roblox game Wanted. It is not affiliated with, endorsed by, or sponsored by Roblox Corporation or DevvGames.</p>
            </section>

            <section class="policy-section">
                <h2>Game names and assets</h2>
                <p>Game names, trademarks, logos, and in-game content referenced on this site belong to their respective owners. Information is provided for player reference only.</p>
            </section>

            <section class="policy-section">
                <h2>Accuracy</h2>
                <p>Wanted is updated regularly, so prices, stats, mission rewards, spawn locations, and promo codes listed here may differ from the live game. Always check in-game before spending cash or Robux.</p>
            </section>

            <a class="policy-back-link" href="/" data-page="home">← Back to the wiki</a>
        </article>
    `;
}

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
                <p>Read <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">how Google uses data when you use partner sites or apps</a>. You can manage available advertising personalisation settings at <a href="https://adssettings.google.com/" target="_blank" rel="noopener">Google Ad Settings</a>.</p>
                <p>Ads are labeled and kept separate from the site's editorial content. We do not control the content of individual advertisements.</p>
            </section>

            <section class="policy-section">
                <h2>Cookies and consent</h2>
                <p>Google AdSense is loaded only on eligible game-reference pages; this privacy page does not request an advertisement. Available advertising personalisation and consent options depend on Google's controls and your location. Ad Settings can change personalisation preferences but may not disable all advertising.</p>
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

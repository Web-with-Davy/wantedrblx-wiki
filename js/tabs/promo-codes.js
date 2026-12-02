let promoCodeFilter = 'active';

function renderPromoCodes(filter = promoCodeFilter) {
  promoCodeFilter = filter;
  const filteredCodes = PROMO_CODES_DATA
    .filter(item => filter === 'active' ? item.active : !item.active)
    .sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)) || a.code.localeCompare(b.code));

  const cards = filteredCodes.map(item => {
    const statusColor = item.active ? '#00ffaa' : '#ff3333';
    const statusText  = item.active ? 'Active'  : 'Inactive';
    const statusHtml  = `<span style="color:${statusColor};text-shadow:0 0 5px ${statusColor};">${statusText}</span>`;
    const expiredClass = item.active ? '' : ' expired-code';
    const copyBtnHtml = `<button class="val-copy-btn${expiredClass}" onclick="copyPromoCode('${item.code}', this)">⎘ Copy Code</button>`;

    return makeUniversalCard(item, {
      codeText: item.code,
      rarityKey: null,
      accentColor: statusColor,
      dateTag: item.isNew ? 'NEW' : null,
      dateColor: '#fff',
      dateOutline: '#00ffaa',
      visibleStats: [
        { label: 'Status', value: statusHtml },
        { label: 'Reward', value: item.reward },
      ].filter(s => s.value),
      hiddenStats: [
        { label: 'Description', value: item.description },
      ].filter(s => s.value),
      extraBodyHtml: copyBtnHtml
    });
  }).join('');

  const filterButtons = renderSortButtons([
    { label: 'Active',   value: 'active',   onClick: "filterPromoCodes('active')"   },
    { label: 'Inactive', value: 'inactive', onClick: "filterPromoCodes('inactive')" }
  ], filter);
  const activeCount = PROMO_CODES_DATA.filter(item => item.active).length;

  return `
    <article class="promo-codes-page">
      <header class="promo-codes-intro">
        <h1>Wanted Promo Codes</h1>
        <p>Browse the codes currently marked active by the Wanted Wiki, check each listed reward, and copy a code before entering it in the game.</p>
        <p><strong>${activeCount} codes are currently marked active.</strong> Code availability is controlled by the game and can change without notice.</p>
      </header>
    ${filterButtons}
    <div class="val-grid">${cards}</div>
      <section class="promo-codes-guide">
        <h2>How to Redeem a Code</h2>
        <ol>
          <li>Open Wanted in Roblox and find the game's code-redemption control.</li>
          <li>Copy an active code from this list, then enter it in the redemption field.</li>
          <li>Submit the code and check the in-game confirmation and reward.</li>
        </ol>
        <p>The game's interface can change, so use the current in-game menu if the redemption control has moved.</p>
      </section>
      <section class="promo-codes-guide">
        <h2>If a Code Is Rejected</h2>
        <p>Check that the copied text has no extra spaces, confirm that the code is still listed as active, and review the game's response. A code may already have been redeemed on your account, may have expired since our last update, or may have a game-specific eligibility requirement.</p>
        <p>The active and inactive filters reflect the entries maintained in this wiki; they are not a guarantee that a code will be accepted by the game. Listed rewards are the rewards recorded for each code.</p>
      </section>
    </article>
  `;
}

function filterPromoCodes(status) {
  const container = document.getElementById("page-container");
  if (container) container.innerHTML = renderPromoCodes(status);
}

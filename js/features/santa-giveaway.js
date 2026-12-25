(function () {
    'use strict';

    const ENTRANTS = `Selinayeeey Adr131719 Ravozir Scuba_Otter LEISHEOMOUSE GHOST616213 altshrey15 IAmPz6q JustYaaro grizzly_luck hats5152 zazazoen Thekitten385 rihabali17100 Tapwater6r3 jakebenjiboyy Jaieson1454 Artifishing luckykat007 Fortniteboy16_KJ ianvb777 harcisasvagyok erizorobotyt BOOM156099 percy3729 velociblue13 derf2k15 brian105175 ERR0R_Gl1tchTV Polskaexe_v3 susiboy522 shadow62514 Dash_ball1 Captine_G nourad3a NOS_NSX gfe3346y Milo_TheFemboyy jlvhdhhohoh benhockey2017 king_ofwash swimkid4603 tunafish_x Queen_girl3625 mrunknown9952 Fabio38470 Imrannnq Artx_17635 professor_proish prithulplayzx22 yatingit AstagVab NicolaiThesad UTACOYG007 abcd1004 martin34353 DaviSB1511 hiztmg bogdanbakyg Tempete_lucky DRI7T_YT KINGRANWALAGE1234 Weah_fanboy Distructionlord1 pnn6426 kksharkboy13 Rei_Atael unfav_king mynameissb001 nowyouseeme_04 DavidekCZBalcarek AeroWander01 boboiboy123154 311008dm LOTOSttt hammyinho1 saad3c 1hhigo ZDMD Sel3ele maxiellover rodri0170495 stewawai disrepanci EnwillJaf Eyx_095 RubreakOff jaxeat7 vaxmpirea radientety Proplayer1236_172829 mauricio_the10 kebab_dolboeb1 chicken74115 stitchmaster626p Nonosssdu41 nle_x01 cr8vvn Kingblash22 Tora20129 Pickyfied Cyrus_5402 th_lol666 PKA569 Player_GodSeeker fleshcopy ktoquestion xbox5157 77ujjm halahalafjfjfj Cilber_gamer RobloxGetGermany Red_velvet396 MashroomSimp kimi747888 Spaktonik messycesi Growagardenexpert319 SW_OnlyLouis S1MPLE_KEREN Rayyyyy50101 LMPcarrlos162 Enrgy_bro sayansafwan3 OrestesV10 tijsgo10 kingandrei824 ehdswvixoej WikiOfficial84 stvj24537 seecrossfood Riot_games2024 4lc_Maximo WasureHito m4k5_mk davidexe5 krishan_201343 Georgeqiaoz Drs_Recruta DlegoK TopGun1128 Veroz97 tyoyliz Muscleman6pack2 drincrediblex republic_ethan2792g Glebstaf ethan2792g Alanland1235 EnteMitEgo kill4444 lotex379 8864787X Qualle42_max ocelottrent CalCiumM4A1 respaldojulio Coopdawg1776 minwoo6112 Ely_beland Timks56304 qwq_123454518 Nuni123362 gagagatotopropr daoha582 LazerSpyder Lapp220_6 mester801 adoltgoku Kennychoi2025 RzcCoreyTTV fidio321 loho348 ivekz777 Saifersneik nightdoge5819 WyattW1414 walmartbag38880 chen2095 crazylol448 Rain_Leaf2021 WKWthecoolboy RogerHSD1310 seojunhan2014 drithi_2008 lolimenda`.trim().split(/\s+/);

    function openLetter() {
        if (document.getElementById('santa-giveaway-dialog')) return;

        const dialog = document.createElement('dialog');
        dialog.id = 'santa-giveaway-dialog';
        dialog.className = 'santa-giveaway-dialog';
        dialog.setAttribute('aria-labelledby', 'santa-giveaway-title');
        dialog.setAttribute('aria-describedby', 'santa-giveaway-copy');
        dialog.innerHTML = `
            <article class="santa-letter">
                <header class="santa-letter-header">
                    <div class="santa-letter-heading">
                        <span class="santa-letter-overline">Giveaway closed</span>
                        <h2 id="santa-giveaway-title">Christmas letter winner</h2>
                        <p>The holiday entries have ended.</p>
                    </div>
                    <img class="santa-letter-image" src="images/events/christmas-2025.webp" alt="Santa beside his bright red sleigh">
                    <button class="santa-letter-close" type="button" aria-label="Close winner announcement">×</button>
                </header>
                <div class="santa-letter-body">
                    <p class="santa-letter-address">The winner is</p>
                    <p id="santa-giveaway-copy" class="santa-winner-name">hiztmg</p>
                    <p class="santa-winner-copy">Prize: <strong>10 Money Printers</strong></p>
                    <p class="santa-winner-copy">Congratulations! Please DM <strong>DavyDevv</strong> on Discord to claim the prize.</p>
                    <details class="santa-giveaway-entries">
                        <summary>${ENTRANTS.length} players entered</summary>
                        <ul>
                            ${ENTRANTS.map(username => `<li${username === 'hiztmg' ? ' class="santa-winner-entry"' : ''}>${username}</li>`).join('')}
                        </ul>
                    </details>
                    <div class="santa-letter-actions">
                        <button class="santa-letter-dismiss" type="button">Close</button>
                    </div>
                </div>
            </article>`;

        document.body.appendChild(dialog);
        dialog.showModal();
        dialog.querySelector('.santa-letter-dismiss').addEventListener('click', () => dialog.close());
        dialog.querySelector('.santa-letter-close').addEventListener('click', () => dialog.close());
        dialog.addEventListener('close', () => {
            dialog.remove();
            showNotice();
        }, { once: true });
    }

    function showNotice() {
        if (document.getElementById('santa-giveaway-notice')) return;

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
                    <span class="santa-notice-overline">Giveaway / Closed</span>
                    <span class="santa-notice-title">Christmas letter winner</span>
                    <span class="santa-notice-detail">hiztmg — tap to view</span>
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
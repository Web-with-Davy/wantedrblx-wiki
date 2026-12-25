function initGarage(onOpen) {
    const garageIntro = document.getElementById("garage-intro");
    const loadSfx = document.getElementById("sfx-load");
    const path = window.location.pathname.replace(/^\/+|\/+$/g, '');
    const hash = window.location.hash.replace(/^#/, '');

    const policyPages = ['privacy', 'about', 'contact', 'disclaimer'];
    if (policyPages.includes(path) || policyPages.includes(hash)) {
        if (garageIntro) garageIntro.remove();
        if (onOpen) onOpen(true);
        return;
    }

    if (localStorage.getItem("skipGarageIntro") !== "false") {
        if (garageIntro) garageIntro.remove();
        if (onOpen) onOpen(true);
        return;
    }

    const openSequence = () => {
        if (loadSfx) {
            loadSfx.volume = 0.5;
            loadSfx.play().catch(() => { });
        }

        if (garageIntro) garageIntro.classList.add("open");
        if (onOpen) onOpen(false);

        if (!garageIntro) return;

        let removed = false;
        const removeIntro = () => {
            if (removed) return;
            removed = true;
            garageIntro.remove();
        };

        if (typeof garageIntro.animate === 'function' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            garageIntro.style.pointerEvents = 'none';
            garageIntro.animate(
                [{ opacity: 1 }, { opacity: 0 }],
                { duration: 900, easing: 'ease-out', fill: 'forwards' }
            ).finished.then(removeIntro, removeIntro);
            window.setTimeout(removeIntro, 1600);
            return;
        }

        removeIntro();
    };

    setTimeout(openSequence, 500);
}

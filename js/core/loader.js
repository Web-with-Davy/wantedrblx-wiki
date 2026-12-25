function loadScripts(paths) {
  const version = window.__WANTED_VERSION || document.querySelector('meta[name="app-version"]')?.content;
  const allDataBundled = window.__WANTED_DATA_BUNDLED === true;
  const bundledCategories = new Set(window.__WANTED_DATA_BUNDLE_CATEGORIES || []);
  const filteredPaths = paths.filter(path => {
    if (!path.startsWith('js/data/')) return true;
    if (allDataBundled) return false;
    const category = path.split('/')[2];
    return !bundledCategories.has(category);
  });

  if (filteredPaths.length === 0) return Promise.resolve();

  return Promise.all(
    filteredPaths.map(
      (rawSrc) =>
        new Promise((resolve) => {
          let src = new URL(rawSrc.replace(/^\/+/, ''), document.baseURI).href;
          if (version) {
            const hasQuery = src.includes('?');
            if (/[?&]v=/.test(src)) {
              src = src.replace(/([?&]v=)[^&]*/, `$1${encodeURIComponent(version)}`);
            } else {
              src = `${src}${hasQuery ? '&' : '?'}v=${encodeURIComponent(version)}`;
            }
          }

          const s = document.createElement("script");
          s.src = src;
          s.async = false;
          s.onload = () => resolve();
          s.onerror = () => {
            console.warn("Skipping missing script:", src);
            resolve();
          };
          document.head.appendChild(s);
        })
    )
  );
}

window.__WANTED_LOADERS = window.__WANTED_LOADERS || [];

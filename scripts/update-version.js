#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');
const versionJsonPath = path.join(projectRoot, 'version.json');
const indexHtmlPath = path.join(projectRoot, 'index.html');

function generateVersion() {
  const now = new Date();
  const pad = n => String(n).padStart(2, '0');
  const y = now.getFullYear();
  const m = pad(now.getMonth() + 1);
  const d = pad(now.getDate());
  const h = pad(now.getHours());
  const min = pad(now.getMinutes());
  const s = pad(now.getSeconds());
  return `${y}${m}${d}-${h}${min}${s}`;
}

function getRequestedVersion() {
  const arg = process.argv.slice(2).find(a => a.startsWith('--version='));
  if (arg) {
    return arg.split('=')[1].trim();
  }
  return generateVersion();
}

function updateVersion() {
  const version = getRequestedVersion();
  const now = new Date();

  // 1. Write version.json
  const versionData = {
    version,
    builtAt: now.toISOString(),
    timestamp: now.getTime()
  };
  fs.writeFileSync(versionJsonPath, JSON.stringify(versionData, null, 2) + '\n', 'utf8');
  console.log(`Updated version.json -> ${version}`);

  // 2. Update every generated HTML page, not just index.html
  const findHtmlFiles = (directory) => {
    const entries = fs.readdirSync(directory, { withFileTypes: true });
    const files = [];
    for (const entry of entries) {
      if (entry.name === '.git' || entry.name === 'node_modules' || entry.name === '.agents' || entry.name === '.impeccable') continue;
      const fullPath = path.join(directory, entry.name);
      if (entry.isDirectory()) files.push(...findHtmlFiles(fullPath));
      else if (entry.isFile() && entry.name.endsWith('.html')) files.push(fullPath);
    }
    return files;
  };

  const htmlFiles = findHtmlFiles(projectRoot);
  for (const htmlPath of htmlFiles) {
    let html = fs.readFileSync(htmlPath, 'utf8');

    if (html.includes('meta name="app-version"')) {
      html = html.replace(
        /<meta name="app-version" content="[^"]*">/,
        `<meta name="app-version" content="${version}">`
      );
    } else {
      html = html.replace(
        /(<meta name="viewport"[^>]*>)/i,
        `$1\n    <meta name="app-version" content="${version}">`
      );
    }

    if (html.includes('window.__WANTED_VERSION')) {
      html = html.replace(
        /window\.__WANTED_VERSION\s*=\s*['"][^'"]*['"]/,
        `window.__WANTED_VERSION = '${version}'`
      );
    } else {
      html = html.replace(
        /(<meta name="app-version"[^>]*>)/i,
        `$1\n    <script>window.__WANTED_VERSION = '${version}';</script>`
      );
    }

    html = html.replace(
      /(<link\s+[^>]*?href=["'])(css\/[^"'>?]+)(?:\?v=[^"'>]*)?(["'][^>]*>)/gi,
      `$1$2?v=${version}$3`
    );

    html = html.replace(
      /(<script\s+[^>]*?src=["'])(js\/[^"'>?]+)(?:\?v=[^"'>]*)?(["'][^>]*><\/script>)/gi,
      `$1$2?v=${version}$3`
    );

    fs.writeFileSync(htmlPath, html, 'utf8');
    console.log(`Updated ${htmlPath} asset tags with ?v=${version}`);
  }

  return version;
}

if (require.main === module) {
  updateVersion();
}

module.exports = { updateVersion };

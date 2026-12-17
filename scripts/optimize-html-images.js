#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
let changedFiles = 0;
let changedImages = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile() && entry.name.endsWith('.html')) optimize(full);
  }
}

function optimize(file) {
  const source = fs.readFileSync(file, 'utf8');
  let count = 0;
  const output = source.replace(/<img\b[^>]*>/gi, tag => {
    if (/\bloading\s*=/.test(tag) || /\bsrc\s*=\s*["'][^"']*logo/i.test(tag)) return tag;
    count++;
    let updated = tag.replace(/>$/, ' loading="lazy" decoding="async">');
    return updated;
  });
  if (count) {
    fs.writeFileSync(file, output, 'utf8');
    changedFiles++;
    changedImages += count;
  }
}

walk(root);
console.log(`Optimized ${changedImages} images across ${changedFiles} HTML files.`);

#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const dataDir = path.join(root, 'js', 'data');
const errors = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.name)) {
        errors.push(`Invalid folder name: ${path.relative(root, full)} (use lowercase kebab-case)`);
      }
      walk(full);
    } else if (entry.isFile() && entry.name.endsWith('.js')) {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*\.js$/.test(entry.name)) {
        errors.push(`Invalid file name: ${path.relative(root, full)} (use lowercase kebab-case)`);
      }
    }
  }
}

walk(dataDir);

if (errors.length) {
  console.error(`Data folder validation failed (${errors.length} issue${errors.length === 1 ? '' : 's'}):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log('Data folder validation passed: lowercase kebab-case folders and filenames.');

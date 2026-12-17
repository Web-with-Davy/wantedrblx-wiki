#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const root = path.resolve(__dirname, '..');
for (const rel of ['js/data/npcs/rod.js', 'js/data/npcs/sir-b.js']) {
  const source = execFileSync('git', ['show', `HEAD:${rel}`], { cwd: root, encoding: 'utf8' });
  fs.writeFileSync(path.join(root, rel), source, 'utf8');
}
console.log('Restored bracketed NPC dialogue keys from repository source.');

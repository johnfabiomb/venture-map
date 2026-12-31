#!/usr/bin/env node
// Writes the package.json version into the built offline worker (docs/sw.js), so every production deploy ships a
// changed worker file: browsers install it and start a fresh shell cache (see VERSION in src/sw.js).
// Run by `npm run deploy` right after the production build. Fails loudly when the marker is missing, so a
// renamed constant can never silently freeze the cache again.
const fs = require('fs');
const path = require('path');

const version = require('../package.json').version;
const file = path.join(__dirname, '../docs/sw.js');
const marker = "const VERSION = 'dev';";
const src = fs.readFileSync(file, 'utf8');
if (!src.includes(marker)) {
  console.error(`stamp-sw: "${marker}" not found in ${file}`);
  process.exit(1);
}
fs.writeFileSync(file, src.replace(marker, `const VERSION = '${version}';`));
console.log(`stamp-sw: docs/sw.js is version ${version}`);

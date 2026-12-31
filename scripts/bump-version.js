#!/usr/bin/env node
// Raises the patch number of "version" in package.json by one (1.2.3 becomes 1.2.4) before a deploy.
// Run only by `npm run deploy` (package.json), right after check-shared-styles.js.
// Reads package.json and asks git (git status) whether that file is already modified; writes package.json.
// If it is already modified (a hand-made bump, or this script ran earlier in the same work session),
// it leaves the version alone, so two deploys without a commit between them share one version number.
// Needs git on the PATH and the repo to be a git checkout, otherwise execSync throws and the deploy stops.
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const pkgPath = path.resolve(__dirname, '../package.json');
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));

// Check if package.json has uncommitted changes
const dirty = execSync('git status --porcelain package.json', { cwd: path.dirname(pkgPath) })
  .toString()
  .trim();

if (dirty) {
  console.log(`Version unchanged (package.json already modified): ${pkg.version}`);
} else {
  const parts = pkg.version.split('.').map(Number);
  parts[2] += 1;
  pkg.version = parts.join('.');
  fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
  console.log(`Version bumped to ${pkg.version}`);
}

#!/usr/bin/env node
// =============================================================
// build.js — lightweight build script (no bundler needed for demo).
// In a real app replace this with webpack, esbuild, tsc, etc.
// =============================================================

'use strict';

const fs   = require('fs');
const path = require('path');

const ROOT    = path.resolve(__dirname, '..');
const DIST    = path.join(ROOT, 'dist');
const SRC     = path.join(ROOT, 'src');
const PKG     = require(path.join(ROOT, 'package.json'));

const BUILD_TIME = new Date().toISOString();

console.log('🔨 Build started...');

// 1. Clean and recreate dist/
if (fs.existsSync(DIST)) {
  fs.rmSync(DIST, { recursive: true, force: true });
}
fs.mkdirSync(DIST, { recursive: true });

// 2. Copy src/ → dist/
function copyDir(srcDir, destDir) {
  fs.mkdirSync(destDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath  = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

copyDir(SRC, path.join(DIST, 'src'));

// 3. Write build-info.json into dist/
const buildInfo = {
  name:       PKG.name,
  version:    PKG.version,
  buildTime:  BUILD_TIME,
  nodeVersion: process.version,
  env:        process.env.NODE_ENV || 'production',
};

fs.writeFileSync(
  path.join(DIST, 'build-info.json'),
  JSON.stringify(buildInfo, null, 2),
);

// 4. Copy package.json (without devDependencies) into dist/
const prodPkg = {
  name:         PKG.name,
  version:      PKG.version,
  main:         'src/index.js',
  engines:      PKG.engines,
  scripts:      { start: 'node src/index.js' },
  dependencies: PKG.dependencies,
};

fs.writeFileSync(
  path.join(DIST, 'package.json'),
  JSON.stringify(prodPkg, null, 2),
);

console.log(`✅ Build complete → ${path.relative(ROOT, DIST)}/`);
console.log(`   Version   : ${PKG.version}`);
console.log(`   Timestamp : ${BUILD_TIME}`);

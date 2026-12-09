#!/usr/bin/env node
/**
 * Verify that dist/index.js contains plain require() calls for optional dependencies,
 * not bundler shims like __require() that Metro cannot resolve.
 */
const fs = require('fs');
const path = require('path');

const distPath = path.join(__dirname, '..', 'dist', 'index.js');

if (!fs.existsSync(distPath)) {
  console.error('Error: dist/index.js does not exist. Run npm run build first.');
  process.exit(1);
}

const content = fs.readFileSync(distPath, 'utf-8');

// Check for bundler shims (bad)
if (content.includes('__require') || content.includes('__toESM') || content.includes('__commonJS')) {
  console.error('❌ dist/index.js contains bundler shims (__require, __toESM, __commonJS)');
  console.error('   Metro bundler cannot resolve these. Use CJS-only build.');
  process.exit(1);
}

// Check for plain require() calls for optional dependencies (good)
const hasExpoLocationRequire = content.includes('require("expo-location")') || content.includes("require('expo-location')");
const hasGeolocationRequire = content.includes('require("@react-native-community/geolocation")') || content.includes("require('@react-native-community/geolocation')");

if (!hasExpoLocationRequire) {
  console.error('❌ dist/index.js does not contain require("expo-location")');
  process.exit(1);
}

if (!hasGeolocationRequire) {
  console.error('❌ dist/index.js does not contain require("@react-native-community/geolocation")');
  process.exit(1);
}

// Check that requires are inside try/catch blocks
const lines = content.split('\n');
let inTryCatch = false;
let foundExpoInTry = false;
let foundGeoInTry = false;

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  
  if (line.includes('try {') || line.includes('try{')) {
    inTryCatch = true;
  }
  
  if (inTryCatch) {
    if (line.includes('require("expo-location")') || line.includes("require('expo-location')")) {
      foundExpoInTry = true;
    }
    if (line.includes('require("@react-native-community/geolocation")') || line.includes("require('@react-native-community/geolocation')")) {
      foundGeoInTry = true;
    }
  }
  
  if (line.includes('} catch')) {
    inTryCatch = false;
  }
}

if (!foundExpoInTry) {
  console.error('❌ require("expo-location") is not inside a try/catch block');
  process.exit(1);
}

if (!foundGeoInTry) {
  console.error('❌ require("@react-native-community/geolocation") is not inside a try/catch block');
  process.exit(1);
}

console.log('✓ dist/index.js has plain require() calls for optional dependencies');
console.log('✓ Both require() calls are inside try/catch blocks');
console.log('✓ No bundler shims found (__require, __toESM, __commonJS)');
console.log('✓ Metro bundler can resolve these requires');

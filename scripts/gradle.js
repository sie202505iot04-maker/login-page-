#!/usr/bin/env node
/**
 * Cross-platform Gradle wrapper runner: `node scripts/gradle.js assembleDebug`
 * Uses gradlew.bat on Windows and ./gradlew on macOS/Linux.
 */
const { spawnSync } = require('child_process');
const path = require('path');

const androidDir = path.join(__dirname, '..', 'android');
const isWin = process.platform === 'win32';
const cmd = isWin ? 'gradlew.bat' : './gradlew';
const result = spawnSync(cmd, process.argv.slice(2), {
  cwd: androidDir,
  stdio: 'inherit',
  shell: isWin,
});
process.exit(result.status ?? 1);

#!/usr/bin/env node
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import { validateReleaseManifest } from '../../../ui/server/services/releaseService.js';
import { compatibilityFeeds } from '../../../ui/shared/releaseArtifacts.js';

export function verifyReleaseAssets(directory) {
  const manifest = JSON.parse(readFileSync(join(directory, 'release.json'), 'utf8'));
  const prefix = `MeAgent-${manifest.version}`;
  assert.match(manifest.version, /^\d+\.\d+\.\d+$/);
  const expected = [
    [`${prefix}-mac-arm64.zip`, 'latest-arm64-mac.yml', 'darwin', 'arm64'],
    [`${prefix}-win-arm64-setup.exe`, 'latest-arm64.yml', 'win32', 'arm64'],
    [`${prefix}-win-x64-setup.exe`, 'latest-x64.yml', 'win32', 'x64'],
  ];
  const payloadNames = [...expected.map(([name]) => name), `${prefix}-mac-arm64.dmg`];
  const requiredNames = [...payloadNames, ...expected.map(([, feed]) => feed)];
  const release = validateReleaseManifest(manifest);
  assert.equal(release.downloads.length, 3);
  assert.equal(manifest.artifactSchemaVersion, 1);
  assert.equal(typeof manifest.differentialUpdates, 'boolean');
  for (const [name] of expected) {
    requiredNames.push(`${name}.blockmap`);
    const bytes = readFileSync(join(directory, `${name}.blockmap`));
    assert.ok(bytes.length > 0 && bytes.length <= 8 * 1024 * 1024, `Invalid blockmap size: ${name}`);
    const map = JSON.parse(gunzipSync(bytes, { maxOutputLength: 32 * 1024 * 1024 }).toString());
    assert.equal(map.version, '2', `Unsupported blockmap: ${name}`);
    assert.equal(map.files?.length, 1, `Invalid blockmap files: ${name}`);
    const file = map.files[0];
    assert.equal(file.offset, 0, `Invalid blockmap offset: ${name}`);
    assert.ok(file.checksums?.length > 0 && file.checksums.length === file.sizes?.length, `Invalid blockmap blocks: ${name}`);
    assert.ok(file.sizes.every(n => Number.isSafeInteger(n) && n > 0), `Invalid block sizes: ${name}`);
    assert.ok(file.checksums.every(hash => typeof hash === 'string' && hash.length > 0), `Invalid block hashes: ${name}`);
    assert.equal(file.sizes.reduce((a, b) => a + b, 0), statSync(join(directory, name)).size, `Blockmap payload size differs: ${name}`);
  }
  const checksums = readFileSync(join(directory, 'SHA256SUMS.txt'), 'utf8');
  assert.equal(new Set(manifest.assets.map(a => a.name)).size, manifest.assets.length, 'Duplicate manifest asset');
  assert.deepEqual(manifest.assets.map(a => a.name).sort(), requiredNames.sort(), 'Unexpected release files');
  for (const asset of manifest.assets) {
    assert.match(asset.name, /^[\w-][\w.-]*$/);
    const bytes = readFileSync(join(directory, asset.name));
    assert.equal(bytes.length, asset.size, `Incorrect size: ${asset.name}`);
    assert.equal(createHash('sha256').update(bytes).digest('hex'), asset.sha256, `Incorrect SHA256: ${asset.name}`);
    assert.equal(createHash('sha512').update(bytes).digest('base64'), asset.sha512, `Incorrect SHA512: ${asset.name}`);
  }
  assert.deepEqual(readdirSync(directory).sort(), [...manifest.assets.map(a => a.name), 'release.json', 'SHA256SUMS.txt'].sort(), 'Unexpected release files');
  const feeds = compatibilityFeeds(manifest);
  assert.equal(feeds.length, expected.length);
  for (const feed of feeds) {
    assert.equal(readFileSync(join(directory, feed.name), 'utf8'), feed.text, `Invalid update feed: ${feed.name}`);
  }
  for (const name of requiredNames) {
    const asset = manifest.assets.find(a => a.name === name);
    assert.ok(asset.size > 0, `Empty release asset: ${name}`);
    assert.ok(checksums.split('\n').includes(`${asset.sha256}  ${name}`), `Missing checksum: ${name}`);
  }
  return { payloads: payloadNames.length, feeds: expected.length };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const result = verifyReleaseAssets(resolve(process.argv[2] || 'release-assets'));
  console.log(`Verified ${result.payloads} payloads and ${result.feeds} architecture-specific update feeds`);
}

import { readFileSync, existsSync } from 'node:fs';
import { resolve, relative, isAbsolute } from 'node:path';

const root = resolve(process.cwd());
const file = resolve(root, 'qa-platform/registry.json');
const registry = JSON.parse(readFileSync(file, 'utf8'));
if (registry.schemaVersion !== 1 || !Array.isArray(registry.apps)) {
  throw new Error('Unsupported QA registry schema.');
}
const slugs = new Set();
const packages = new Set();
for (const app of registry.apps) {
  if (!/^[a-z0-9][a-z0-9_-]{1,62}$/.test(app.slug || '')) throw new Error('Invalid app slug.');
  if (slugs.has(app.slug)) throw new Error('Duplicate app slug: ' + app.slug);
  slugs.add(app.slug);
  if (!app.displayName || !app.repository || !app.appPath || !app.platform || !app.suite) {
    throw new Error('Missing required app metadata: ' + app.slug);
  }
  if (!['android', 'ios', 'web', 'cross_platform'].includes(app.platform)) {
    throw new Error('Unsupported platform for ' + app.slug);
  }
  if (app.platform === 'android' && !app.packageId) throw new Error('Android packageId is required: ' + app.slug);
  if (app.packageId) {
    if (packages.has(app.packageId)) throw new Error('Duplicate packageId: ' + app.packageId);
    packages.add(app.packageId);
  }
  const appPath = resolve(root, app.appPath);
  const rel = relative(root, appPath);
  if (!rel || rel.startsWith('..') || isAbsolute(rel)) throw new Error('App path must remain inside repository: ' + app.slug);
  if (app.repository === process.env.GITHUB_REPOSITORY && !existsSync(appPath)) {
    throw new Error('Configured app path does not exist: ' + app.appPath);
  }
  if (!Array.isArray(app.deviceProfiles) || app.deviceProfiles.length === 0) {
    throw new Error('At least one device profile is required: ' + app.slug);
  }
  if (new Set(app.deviceProfiles).size !== app.deviceProfiles.length) {
    throw new Error('Duplicate device profile in app: ' + app.slug);
  }
}
console.log(`QA registry PASS: ${registry.apps.length} app(s), ${slugs.size} unique slug(s).`);

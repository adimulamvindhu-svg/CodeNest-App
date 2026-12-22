import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { createHash } from 'node:crypto';

const root = 'dist';
function files(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const path = join(dir, e.name);
    return e.isDirectory() ? files(path) : [path];
  });
}
const paths = files(root).filter(p => !p.endsWith('sw.js')).sort();
const hash = createHash('sha256');
for (const path of paths) { hash.update(path); hash.update(readFileSync(path)); }
const cache = `codenest-${hash.digest('hex').slice(0, 12)}`;
const urls = paths.map(p => '/' + relative(root, p).split(sep).join('/'));
writeFileSync(join(root, 'sw.js'), `const CACHE = ${JSON.stringify(cache)};
const ASSETS = ${JSON.stringify(urls)};
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('codenest-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    event.respondWith(fetch(req).catch(() => caches.open(CACHE).then(c => c.match('/index.html'))));
    return;
  }
  if (ASSETS.includes(new URL(req.url).pathname)) {
    event.respondWith(caches.open(CACHE).then(c => c.match(req).then(hit => hit || fetch(req))));
  }
});
`);

import { mkdirSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';

// Generate dependency-free PNG icons at build time.
const table = Array.from({ length: 256 }, (_, n) => {
  for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1;
  return n >>> 0;
});
function chunk(type, data) {
  const name = Buffer.from(type), body = Buffer.concat([name, data]);
  let crc = 0xffffffff;
  for (const b of body) crc = table[(crc ^ b) & 255] ^ (crc >>> 8);
  const size = Buffer.alloc(4), sum = Buffer.alloc(4);
  size.writeUInt32BE(data.length); sum.writeUInt32BE((crc ^ 0xffffffff) >>> 0);
  return Buffer.concat([size, body, sum]);
}
function distance(x, y, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay;
  const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(x - ax - t * dx, y - ay - t * dy);
}
export function makeIcon(size) {
  const pixels = Buffer.alloc((size * 4 + 1) * size);
  const strokes = [[.38,.36,.25,.5],[.25,.5,.38,.64],[.62,.36,.75,.5],[.75,.5,.62,.64],[.55,.32,.45,.68]];
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const nx = (x + .5) / size, ny = (y + .5) / size;
    const glow = Math.max(0, 1 - Math.hypot(nx - .25, ny - .2));
    let d = Infinity;
    for (const [a,b,c,e] of strokes) d = Math.min(d, distance(nx, ny, a,b,c,e));
    const ink = Math.max(0, Math.min(1, (.025 - d) * size + .5));
    const bg = [10 + 30 * glow, 15 + 18 * glow, 34 + 65 * glow];
    const fg = [150 + 70 * nx, 175 + 45 * ny, 255];
    const i = y * (size * 4 + 1) + 1 + x * 4;
    for (let c = 0; c < 3; c++) pixels[i + c] = Math.round(bg[c] * (1 - ink) + fg[c] * ink);
    pixels[i + 3] = 255;
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(size, 0); header.writeUInt32BE(size, 4); header[8] = 8; header[9] = 6;
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]), chunk('IHDR', header), chunk('IDAT', deflateSync(pixels)), chunk('IEND', Buffer.alloc(0))]);
}
if (process.argv[1] && new URL(import.meta.url).pathname.endsWith('/make-icons.mjs') && process.argv[1].endsWith('make-icons.mjs')) {
  mkdirSync('public/icons', { recursive: true });
  for (const size of [180, 192, 512]) writeFileSync(`public/icons/icon-${size}.png`, makeIcon(size));
}

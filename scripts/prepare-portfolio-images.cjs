/* Download only existing portfolio URLs during the build, not on visitor requests.
 * The pinned Next 13 optimizer supports Sharp and its bundled WebP fallback.
 * Revisit this internal adapter when upgrading Next. */
const fs = require('node:fs/promises');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { optimizeImage, detectContentType } = require('next/dist/server/image-optimizer');
const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'public/portfolio-media');
const manifestPath = path.join(root, 'lib/portfolio-media.json');
const hash = input => createHash('sha256').update(input).digest('hex').slice(0, 24);
const maxBytes = 16 * 1024 * 1024;

async function readImage(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(12000), redirect: 'follow', headers: { Accept: 'image/*' } });
  if (!response.ok || !response.body) throw new Error('HTTP ' + response.status);
  if (Number(response.headers.get('content-length')) > maxBytes) throw new Error('Image exceeds size limit');
  const reader = response.body.getReader();
  const chunks = [];
  let length = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > maxBytes) throw new Error('Image exceeds size limit');
      chunks.push(Buffer.from(value));
    }
  } finally { await reader.cancel().catch(() => {}); }
  const buffer = Buffer.concat(chunks);
  if (!['image/jpeg', 'image/png', 'image/webp', 'image/avif'].includes(detectContentType(buffer))) throw new Error('Not a supported raster image');
  return buffer;
}

async function main() {
  await fs.mkdir(outDir, { recursive: true });
  const source = await fs.readFile(path.join(root, 'lib/services.ts'), 'utf8');
  const portfolio = source.slice(source.indexOf('export const portfolioItems'));
  const urls = [...new Set(portfolio.match(/https:\/\/[^"'\s]+/g) || [])];
  const manifest = {};
  let cursor = 0;
  let inputBytes = 0;
  let outputBytes = 0;
  // Limit parallel processing to control memory use on small build machines.
  async function worker() {
    while (cursor < urls.length) {
      const url = urls[cursor++];
      try {
        const buffer = await readImage(url);
        const result = await optimizeImage({ buffer, contentType: 'image/webp', quality: 72, width: 800 });
        if (!result || detectContentType(result) !== 'image/webp') throw new Error('WebP conversion failed');
        const filename = hash(result) + '.webp';
        await fs.writeFile(path.join(outDir, filename), result);
        manifest[url] = '/portfolio-media/' + filename;
        inputBytes += buffer.length;
        outputBytes += result.length;
      } catch (error) {
        console.warn('[portfolio] Remote fallback:', url, error.message);
      }
    }
  }
  await Promise.all(Array.from({ length: 3 }, worker));
  await fs.writeFile(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
  console.log('[portfolio] Optimized ' + Object.keys(manifest).length + '/' + urls.length + ' images; ' + Math.round(inputBytes / 1024) + ' KB source → ' + Math.round(outputBytes / 1024) + ' KB WebP');
}
main().catch(error => { console.error('[portfolio] Preparation failed:', error); process.exitCode = 1; });

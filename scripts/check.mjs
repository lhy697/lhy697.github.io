import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, extname } from 'node:path';

const root = 'dist';
const base = (process.env.SITE_BASE ?? '').replace(/\/$/, '');
const pages = readdirSync(root, { recursive: true }).filter((file) => extname(file) === '.html');
const expected = [
  'index.html', 'about/index.html', 'contact/index.html', 'research/index.html', 'en/index.html',
  'projects/index.html', 'projects/mini-gpt/index.html', 'projects/sglang/index.html', 'projects/openkylin/index.html',
  'notes/index.html', 'notes/serving-metrics/index.html', 'search/index.html',
  '404.html', 'pagefind/pagefind.js', 'robots.txt', 'sitemap-index.xml',
];
for (const file of expected) assert(existsSync(join(root, file)), `Missing ${file}`);
for (const path of ['blog', 'rss.xml', 'projects/forgemind', 'projects/smartchange', 'projects/drying-model']) {
  assert(!existsSync(join(root, path)), `Removed content still exists at ${path}`);
}
assert(!readFileSync(join(root, 'about/index.html'), 'utf8').includes('生活一角'), 'Removed About section is still visible');
for (const page of pages) {
  const html = readFileSync(join(root, page), 'utf8');
  assert.equal(Array.from(html.matchAll(/<h1(?:\s|>)/g)).length, 1, `${page} needs one h1`);
  for (const [, url] of html.matchAll(/\b(?:href|src)="(\/(?!\/)[^"?#]*)"/g)) {
    assert(url.startsWith(`${base}/`), `${page} has an incorrect base path: ${url}`);
    const target = join(root, decodeURIComponent(url.slice(base.length)));
    assert(existsSync(target.endsWith('/') ? join(target, 'index.html') : target), `${page} has a broken URL: ${url}`);
  }
}
assert(readFileSync(join(root, 'notes/serving-metrics/index.html'), 'utf8').includes('class="katex"'), 'Missing rendered math');
assert(readFileSync(join(root, 'notes/driver-observation/index.html'), 'utf8').includes('astro-code'), 'Missing code highlighting');
assert(readFileSync(join(root, 'search/index.html'), 'utf8').includes(`data-base="${base}/"`), 'Search must respect the hosting base path');
console.log(`Verified ${pages.length} HTML pages, local links, search assets, formulas and code highlighting.`);

import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const file = resolve('TOFFIPACKS-OPEN-ME.html');
const html = await readFile(file, 'utf8');
const styleMatch = html.match(/<style>([\s\S]*?)<\/style>/);
const scriptMatch = html.match(/<script type="module">([\s\S]*?)<\/script>/);

if (!styleMatch) throw new Error('Bundled stylesheet was not found in the standalone HTML.');
if (!scriptMatch) throw new Error('Bundled application script was not found in the standalone HTML.');
if (/<(?:script|link)\b[^>]*(?:src|href)="[^"]*assets\//.test(html)) {
  throw new Error('Standalone HTML still references an external build asset.');
}
if (html.includes('toffipacks-logo.webp')) {
  throw new Error('Standalone HTML still references an external logo asset.');
}

new Function(scriptMatch[1]);

const cspMatch = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]*)"/);
if (!cspMatch) throw new Error('Standalone HTML has no Content-Security-Policy.');
if (cspMatch[1].includes('&#39;')) throw new Error('Standalone CSP contains HTML-escaped quotes.');
if (/unsafe-inline|unsafe-eval/.test(cspMatch[1])) throw new Error('Standalone CSP must not allow unsafe-inline or unsafe-eval.');
const scriptHash = createHash('sha256').update(scriptMatch[1], 'utf8').digest('base64');
if (!cspMatch[1].includes(`'sha256-${scriptHash}'`)) throw new Error('Standalone CSP does not match the bundled script.');

for (const removed of ['id="calculator"', 'id="fit"', 'hero-calculator', 'fit-form', 'Калькулятор тиражу', 'Підбір за габаритами', 'Швидкий розрахунок']) {
  if (html.includes(removed)) throw new Error(`Removed section is still present: ${removed}`);
}

for (const marker of [
  'TOFFIPACKS',
  'toffipacks-orders-v3',
  'toffipacks-cart-v1',
  'data-open-product',
  'data-product-to-cart',
  'contacts-section',
  'tel:+380688181499',
  'mailto:toffipacks26@gmail.com',
  'https://www.instagram.com/toffipacks/',
  'https://www.threads.com/@toffipacks',
  'account-page',
  'product-dialog',
  'admin-page',
  'Кошик',
]) {
  if (!html.includes(marker)) throw new Error(`Missing marker: ${marker}`);
}

console.log(`Standalone bundle check passed: ${file}`);

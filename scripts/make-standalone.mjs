import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const distRoot = join(projectRoot, 'dist');
const outputPaths = [join(projectRoot, 'TOFFIPACKS-OPEN-ME.html')];

let html = await readFile(join(distRoot, 'index.html'), 'utf8');
const stylesheetTag = html.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/);
const scriptTag = html.match(/<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/);

if (!stylesheetTag || !scriptTag) {
  throw new Error('Built CSS or JavaScript entry was not found in dist/index.html.');
}

const assetPath = (value) => join(distRoot, value.replace(/^\.\//, '').replace(/^\//, ''));
const css = await readFile(assetPath(stylesheetTag[1]), 'utf8');
const javascript = await readFile(assetPath(scriptTag[1]), 'utf8');
const favicon = await readFile(join(distRoot, 'favicon.svg'));
const logo = await readFile(join(distRoot, 'toffipacks-logo.webp'));
const faviconData = `data:image/svg+xml;base64,${favicon.toString('base64')}`;
const logoData = `data:image/webp;base64,${logo.toString('base64')}`;
const bundledStylesheet = `<style>${css}</style>`;
const bundledJavascript = javascript
  .replaceAll('./toffipacks-logo.webp', logoData)
  .replaceAll('/toffipacks-logo.webp', logoData)
  .replace(/<\/script/gi, '<\\/script');
const bundledScript = `<script type="module">${bundledJavascript}</script>`;

// Автономний файл містить inline-скрипт і стилі: дозволяємо рівно їх через sha256, без 'unsafe-inline'.
const sha256 = (value) => `'sha256-${createHash('sha256').update(value, 'utf8').digest('base64')}'`;
const builtPolicy = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]*)"\s*\/?>/);
if (!builtPolicy) throw new Error('Content-Security-Policy meta was not found in dist/index.html.');
const builtPolicyText = builtPolicy[1].replaceAll('&#39;', "'").replaceAll('&quot;', '"');
const connectSource = builtPolicyText.match(/connect-src ([^;]*)/)?.[1] ?? "'none'";
const standalonePolicy = [
  "default-src 'none'",
  `script-src ${sha256(bundledJavascript)}`,
  `style-src ${sha256(css)} https://fonts.googleapis.com`,
  'font-src https://fonts.gstatic.com',
  'img-src data:',
  `connect-src ${connectSource.replace("'self'", '').trim() || "'none'"}`,
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ');

html = html
  .replace(builtPolicy[0], () => `<meta http-equiv="Content-Security-Policy" content="${standalonePolicy}" />`)
  .replace(stylesheetTag[0], () => bundledStylesheet)
  .replace(scriptTag[0], () => bundledScript)
  .replace(/href="\.\/favicon\.svg"/, () => `href="${faviconData}"`)
  .replaceAll('https://yakostyan.github.io/box-lab/toffipacks-logo.webp', logoData)
  .replace(/\s*<link rel="manifest"[^>]*>/, '')
  .replace(
    '<title>',
    '<!-- Відкрийте цей файл подвійним кліком: інсталяція не потрібна. --><title>',
  );

for (const outputPath of outputPaths) {
  await writeFile(outputPath, html, 'utf8');
  console.log(`Standalone file created: ${outputPath}`);
}

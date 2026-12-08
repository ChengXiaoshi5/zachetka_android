import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const target = resolve(root, 'www/vendor/framework7');
await mkdir(target, { recursive: true });
for (const name of ['framework7-bundle.min.js', 'framework7-bundle.min.css']) {
  await copyFile(resolve(root, 'node_modules/framework7', name), resolve(target, name));
}

const file = resolve(root, 'www/index.html');
let html = await readFile(file, 'utf8');
html = html.replace('https://cdn.jsdelivr.net/npm/framework7@8.3.4/framework7-bundle.min.css', 'vendor/framework7/framework7-bundle.min.css');
html = html.replace('https://cdn.jsdelivr.net/npm/framework7@8.3.4/framework7-bundle.min.js', 'vendor/framework7/framework7-bundle.min.js');
await writeFile(file, html);

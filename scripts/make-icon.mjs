// Renders build/icon.png (1024x1024) with Playwright: two linked tables in the app's colours.
import {chromium} from 'playwright';
import {fileURLToPath} from 'node:url';
import {dirname, join} from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const row = (y) => `<rect x="0" y="${y}" width="300" height="70" fill="#b4e1e3"/><rect x="34" y="${y + 29}" width="${150 + (y % 3) * 30}" height="14" rx="3" fill="#2b5c60" opacity=".55"/>`;
const table = (x, y, rows) => `<g transform="translate(${x} ${y})">
  <rect x="-6" y="-6" width="312" height="${92 + rows * 70 + 12}" rx="10" fill="#000" opacity=".18"/>
  <rect x="0" y="0" width="300" height="92" fill="#f8b526"/>
  <rect x="34" y="36" width="170" height="22" rx="4" fill="#2b1a05"/>
  ${Array.from({length: rows}, (_, i) => row(92 + i * 70)).join('')}
  <rect x="0" y="0" width="300" height="${92 + rows * 70}" fill="none" stroke="#2b1a05" stroke-width="6"/>
</g>`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
  <rect x="40" y="40" width="944" height="944" rx="190" fill="#1d170e"/>
  <path d="M412 330 H 512 V 650 H 612" fill="none" stroke="#f1e9dc" stroke-width="16"/>
  <circle cx="412" cy="330" r="0"/>
  ${table(112, 190, 3)}
  ${table(612, 510, 3)}
</svg>`;
const b = await chromium.launch(process.env.PW_CHROME ? {executablePath: process.env.PW_CHROME} : {});
const p = await b.newPage({viewport: {width: 1024, height: 1024}});
await p.setContent(`<html><body style="margin:0;background:transparent">${svg}</body></html>`);
await p.screenshot({path: join(root, 'build', 'icon.png'), omitBackground: true});
await b.close();
console.log('icon written');

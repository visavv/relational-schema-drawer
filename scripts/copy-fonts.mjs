// Copies the Oswald and Cabin woff2 files (SIL OFL 1.1) from @fontsource into web/fonts.
import {copyFileSync, mkdirSync, existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname, join} from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'web', 'fonts');
mkdirSync(out, {recursive: true});
const files = [
  ['oswald', 'oswald-latin-600-normal.woff2'],
  ['oswald', 'oswald-latin-700-normal.woff2'],
  ['cabin', 'cabin-latin-400-normal.woff2'],
  ['cabin', 'cabin-latin-400-italic.woff2'],
  ['cabin', 'cabin-latin-600-normal.woff2']
];
for (const [pkg, f] of files) {
  const from = join(root, 'node_modules', '@fontsource', pkg, 'files', f);
  if (!existsSync(from)) throw new Error('missing ' + from);
  copyFileSync(from, join(out, f));
  console.log('copied', f);
}

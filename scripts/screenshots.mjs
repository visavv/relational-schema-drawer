// Renders the README screenshots into docs/ with Playwright (npm run screenshots).
import {chromium} from 'playwright';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {dirname, join} from 'node:path';
import {mkdirSync} from 'node:fs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const url = pathToFileURL(join(root, 'web', 'index.html')).href;
const out = join(root, 'docs');
mkdirSync(out, {recursive: true});

const START = `~ Order (_OrderNo_, Date, CustomerName, Products)
Customer (_CustomerNo_, Name, Email)
Order (_OrderNo_, Date, *CustomerNo*)
OrderLine (_*OrderNo*_, _*ProductNo*_, Quantity)
Product (_ProductNo_, Name, Price)`;

const b = await chromium.launch(process.env.PW_CHROME ? {executablePath: process.env.PW_CHROME} : {});

async function shot(name, {width = 1440, height = 900, dark = false, mobile = false} = {}, act = async () => {}) {
  const ctx = await b.newContext({viewport: {width, height}, deviceScaleFactor: mobile ? 2 : 1, colorScheme: dark ? 'dark' : 'light', isMobile: mobile, hasTouch: mobile});
  const p = await ctx.newPage();
  await p.goto(url);
  await p.waitForTimeout(600);
  await act(p);
  await p.waitForTimeout(400);
  await p.screenshot({path: join(out, name + '.png')});
  await ctx.close();
  console.log('shot', name);
}

const fit = async (p) => { await p.click('#bFit'); await p.waitForTimeout(300); };

await shot('diagram', {}, fit);
await shot('diagram-dark', {dark: true}, fit);
await shot('edit-table', {}, async (p) => {
  await fit(p);
  await p.locator('#content .tb').nth(1).click();
  await p.click('#tabEdit');
});
await shot('starting-point', {}, async (p) => {
  await p.fill('#src', START);
  await p.waitForTimeout(300);
  await p.click('#bArr');
  await fit(p);
});
await shot('concepts', {}, async (p) => {
  await p.selectOption('#ex', 'shopc');
  await fit(p);
});
await shot('phone', {width: 390, height: 844, mobile: true}, fit);
await b.close();

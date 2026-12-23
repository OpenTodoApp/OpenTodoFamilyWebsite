// Takes the pictures of the app for this site, src/assets/shots/<name>-<light|dark>.png, from OpenTodo Family's demo with
// its made-up home; the Italian ones, for /it/, are <name>-it-<light|dark>.png. In OpenTodo Family: cd web && npm ci && npm run dev:demo. Then, here:
//   [SHOT_LANG=it] node scripts/app-shots.mjs [http://localhost:5173] [name …]
// The clock stands still on a Tuesday morning, so the same pictures come out each time.
import { chromium } from '@playwright/test';
import fs from 'node:fs';

const [base = 'http://localhost:5173', ...only] = process.argv.slice(2);
// What the pictures tap, in the words of each language.
const words = {
  en: { showNow: 'Show it now', notNow: 'Not now', turns: 'Vacuum the hall', recipe: 'Vegetable curry', home: 'Your home', locale: 'en-GB' },
  it: { showNow: 'Mostra ora', notNow: 'Non ora', turns: 'Aspirapolvere in corridoio', recipe: 'Curry di verdure', home: 'La tua casa', locale: 'it-IT' },
};
const lang = process.env.SHOT_LANG ?? 'en';
const w = words[lang];
const suffix = lang === 'en' ? '' : `-${lang}`;
const out = new URL('../src/assets/shots/', import.meta.url).pathname;
fs.mkdirSync(out, { recursive: true });

const phone = { width: 390, height: 844 };
const tablet = { width: 1280, height: 800 };
const open = (name) => async (page) => page.getByText(name, { exact: true }).first().click();
/** [name, screen, size, shared, what to do before the picture] */
const shots = [
  ['tablet-today', 'today', tablet, 1],
  ['tablet-rest', 'settings', tablet, 1, async (p) => p.getByRole('button', { name: w.showNow }).click()],
  ['tablet-one', 'today', tablet, 1, async (p) => p.getByRole('button', { name: /^Bo/ }).first().click()],
  ['phone-today', 'today', phone, 0, async (p) => p.getByRole('button', { name: w.notNow }).click()],
  ['phone-days', 'today/days', phone, 0],
  ['phone-shopping', 'lists', phone, 0],
  ['phone-cleaning', 'cleaning', phone, 0],
  ['phone-turns', 'today/days', phone, 0, open(w.turns)],
  ['phone-meals', 'meals', phone, 0],
  ['phone-recipe', 'meals/recipes', phone, 0, open(w.recipe)],
  ['phone-home', 'home', phone, 0],
  ['phone-look', 'settings', phone, 0, async (p) => p.getByText(w.home, { exact: true }).evaluate((e) => scrollTo(0, e.getBoundingClientRect().top + scrollY - 40))],
].filter(([name]) => !only.length || only.includes(name));

const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
const jobs = shots.flatMap((s) => ['light', 'dark'].map((scheme) => [s, scheme]));
const failed = [];
await Promise.all(Array.from({ length: 3 }, async () => {
  for (let job; (job = jobs.shift()); ) {
    const [[name, screen, viewport, shared, act], colorScheme] = job;
    const context = await browser.newContext({ viewport, colorScheme, deviceScaleFactor: 2, locale: w.locale, timezoneId: 'Europe/Rome', reducedMotion: 'reduce' });
    const page = await context.newPage();
    try {
      await page.clock.setFixedTime(new Date('2027-01-19T08:30:00+01:00'));
      await page.goto(`${base}/?sample=generations&lang=${lang}&shared=${shared}#/${screen}`, { waitUntil: 'networkidle' });
      // The demo's own notice is not part of the app.
      await page.addStyleTag({ content: 'aside:has(button) { display: none !important; } ::-webkit-scrollbar { display: none; }' });
      if (act) await act(page);
      // An Undo that appeared, and the focus ring of what was tapped, are not the subject.
      await page.addStyleTag({ content: '[role=status] { visibility: hidden; } :focus-visible { outline: none !important; }' });
      await page.waitForTimeout(600);
      await page.screenshot({ path: `${out}${name}${suffix}-${colorScheme}.png` });
    } catch (e) {
      failed.push(`${name} ${colorScheme}: ${e.message.split('\n')[0]}`);
    }
    await context.close();
  }
}));
await browser.close();
if (failed.length) { console.error(failed.join('\n')); process.exit(1); }

import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Every page, at 360 and 1280 px, in light and dark: no serious or critical axe violation (WCAG 2.2 AA),
// no horizontal scroll, no error in the console (which includes anything the CSP refuses).
const pages = ['/', '/features/', '/run/', '/docs/', '/docs/install/', '/docs/platforms/', '/docs/coolify/', '/docs/using/', '/docs/in-opentodo/', '/docs/mealie/', '/docs/server/', '/docs/troubleshooting/', '/support/', '/privacy/', '/impressum/', '/404.html', '/it/', '/it/features/', '/it/run/', '/it/support/', '/it/privacy/', '/it/impressum/'];
for (const scheme of ['light', 'dark'] as const) {
  for (const width of [360, 1280]) {
    test.describe(`${scheme} ${width}px`, () => {
      test.use({ colorScheme: scheme, viewport: { width, height: 800 } });
      for (const path of pages) {
        test(path, async ({ page }) => {
          const errors: string[] = [];
          page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
          page.on('pageerror', (e) => errors.push(e.message));
          // The analytics script is answered here: a check is not a visit, and needs no network.
          await page.route('https://analytics.pixari.dev/**', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
          await page.goto(path);
          await page.emulateMedia({ reducedMotion: 'reduce' });
          const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
          const bad = axe.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
          expect(bad.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
          const scroll = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
          expect(scroll, 'horizontal scroll').toBeLessThanOrEqual(0);
          expect(errors).toEqual([]);
        });
      }
    });
  }
}

test('the menu opens without JavaScript', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } });
  const page = await ctx.newPage();
  await page.route('https://analytics.pixari.dev/**', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
  await page.goto('/');
  await page.locator('.nav-menu summary').click();
  await expect(page.locator('.menu-panel a', { hasText: 'Run it' })).toBeVisible();
  await ctx.close();
});

test('the Impressum is in the footer, and shows its address without JavaScript', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } });
  const page = await ctx.newPage();
  await page.route('https://analytics.pixari.dev/**', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
  for (const [from, to] of [['/docs/', '/impressum/'], ['/it/', '/it/impressum/']]) {
    await page.goto(from);
    await page.locator('footer').getByRole('link', { name: 'Impressum', exact: true }).click();
    await expect(page).toHaveURL((url) => url.pathname === to);
    await expect(page.locator('main')).toContainText('53757 Sankt Augustin');
    await expect(page.locator('main').getByRole('link', { name: 'info@open-todo.app' })).toHaveAttribute('href', 'mailto:info@open-todo.app');
  }
  // The privacy policy names the same person (GDPR, article 13).
  for (const [path, to] of [['/privacy/', '/impressum/'], ['/it/privacy/', '/it/impressum/']]) {
    await page.goto(path);
    await expect(page.locator('main')).toContainText('53757 Sankt Augustin');
    await expect(page.locator(`main a[href="${to}"]`)).toBeVisible();
  }
  await ctx.close();
});

test('from a page to its Italian version and back, and the guides say they are in English', async ({ page }) => {
  await page.route('https://analytics.pixari.dev/**', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
  await page.goto('/run/');
  await expect(page.locator('link[hreflang="it"]')).toHaveAttribute('href', 'https://family.open-todo.app/it/run/');
  await page.getByRole('link', { name: 'Italiano' }).click();
  await expect(page).toHaveURL(/\/it\/run\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'it');
  await expect(page.locator('.nav-desktop a[href="/docs/"]')).toHaveAttribute('hreflang', 'en');
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(/\/run\/$/);
  await page.goto('/docs/install/');
  await expect(page.getByRole('link', { name: 'Italiano' })).toHaveAttribute('href', '/it/');
});

test('the common events are counted, never what is copied', async ({ page }) => {
  // Links are not followed: a demo or another website is not opened by a check.
  await page.addInitScript(() => {
    const w = window as unknown as { sent: unknown[]; umami: unknown };
    w.sent = [];
    w.umami = { track: (...event: unknown[]) => w.sent.push(event) };
    document.addEventListener('click', (e) => e.preventDefault());
  });
  await page.route('https://analytics.pixari.dev/**', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
  await page.goto('/run/');
  for (const href of ['https://demo-read.open-todo.app', 'https://open-todo.app/', 'https://buymeacoffee.com/pixari', 'https://github.com/OpenTodoApp/OpenTodo', '/privacy/']) {
    await page.evaluate((to) => {
      const a = Object.assign(document.createElement('a'), { href: to });
      document.body.append(a);
      a.click();
    }, href);
  }
  await page.evaluate(() => {
    getSelection()!.selectAllChildren(document.querySelector('pre')!);
    document.dispatchEvent(new ClipboardEvent('copy'));
  });
  expect(await page.evaluate(() => (window as unknown as { sent: unknown[] }).sent)).toEqual([
    ['cta-demo', { app: 'read' }],
    ['app-switch', { to: 'opentodo' }],
    ['cta-coffee', {}],
    ['cta-github', { path: '/OpenTodoApp/OpenTodo' }],
    ['install-copy', {}],
  ]);
});

import { SITE_KEY } from './crm-stub/config';
import { expect, test } from './fixtures';

const pages = [
  ['/', 'Canadian SIM card and phone plans for newcomers, ready before you arrive.'],
  ['/plans', 'Plans'],
  ['/plans/test-plan', 'Plan details'],
  ['/order', 'Order a plan'],
  ['/track', 'Track your order'],
  ['/privacy', 'Privacy Policy'],
  ['/terms', 'Terms of Service'],
  ['/studio', 'Canadian Plans Studio'],
  ['/studio/structure', 'Canadian Plans Studio'],
];
for (const [path, heading] of pages) {
  if (!path || !heading) throw new Error('Missing route fixture');
  test(`renders ${path} without exposing server credentials`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.route('https://analytics.example.test/script.js', (route) =>
      route.fulfill({
        contentType: 'application/javascript',
        body: 'document.documentElement.dataset.umamiLoaded = "true";',
      }),
    );
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', { name: heading, exact: true })).toBeVisible();
    // The site key the running storefront holds (see playwright.config.ts).
    expect(await response?.text()).not.toContain(SITE_KEY);
    expect(await page.content()).not.toContain(SITE_KEY);
    expect(errors).toEqual([]);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    ).toBe(true);
    if (path.startsWith('/studio')) {
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
      await expect(page.locator('script#cp-umami-script')).toHaveCount(0);
      await expect(page.getByText('Sanity project connection is pending T9.')).toBeVisible();
    }
  });
}

test('keyboard skip link and navigation work', async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem(
      'canadian-plans.cookie-choices.v1',
      JSON.stringify({ version: 1, analytics: false, marketing: false }),
    ),
  );
  await page.route('https://analytics.example.test/script.js', (route) =>
    route.fulfill({ body: '' }),
  );
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to main content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  if (test.info().project.name === 'mobile') {
    await page.getByRole('button', { name: 'Open menu', exact: true }).click();
    await page.getByRole('dialog').getByRole('link', { name: 'Mobile Plans', exact: true }).click();
  } else {
    await page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('link', { name: 'Mobile Plans', exact: true })
      .focus();
    await page.keyboard.press('Enter');
  }
  await expect(page).toHaveURL(/\/mobile-plans$/);
});

/**
 * Stands in for Umami's tracker with its real install guard: the API is only
 * created when `window.umami` is falsy, exactly as the published script does.
 */
const trackerStub = `
document.documentElement.dataset.umamiLoaded = "true";
window.umami || (window.umami = { track: function () {
  window.__umamiCalls = (window.__umamiCalls || 0) + 1;
} });`;

test('Umami loads only with complete public configuration', async ({ page }) => {
  let loads = 0;
  await page.route('https://analytics.example.test/script.js', (route) => {
    loads += 1;
    return route.fulfill({ contentType: 'application/javascript', body: trackerStub });
  });
  await page.goto('/');
  // Owner decision (30 November 2026): Umami runs before any cookie choice.
  await expect(page.locator('.cp-cookie-banner')).toBeVisible();
  if (process.env['TEST_UMAMI_ENABLED'] === '1') {
    await expect(page.locator('html')).toHaveAttribute('data-umami-loaded', 'true');
    await expect(page.locator('script#cp-umami-script')).toHaveAttribute(
      'data-website-id',
      'test-website',
    );
    await expect(page.locator('script#cp-umami-script')).toHaveAttribute(
      'data-auto-track',
      'false',
    );
    // The <script> id must not shadow the tracker's global (it did as id="umami").
    expect(
      await page.evaluate(() => typeof Reflect.get(Reflect.get(window, 'umami') ?? {}, 'track')),
    ).toBe('function');
    await expect.poll(() => page.evaluate(() => Reflect.get(window, '__umamiCalls') ?? 0)).toBe(1);
    expect(loads).toBe(1);
    // Accepting keeps the same tracker and does not count the page twice.
    await page.getByRole('button', { name: 'Accept all', exact: true }).click();
    await expect(page.locator('script#cp-umami-script')).toHaveCount(1);
    expect(await page.evaluate(() => Reflect.get(window, '__umamiCalls'))).toBe(1);
    expect(loads).toBe(1);
  } else {
    await page.getByRole('button', { name: 'Accept all', exact: true }).click();
    await expect(page.locator('script#cp-umami-script')).toHaveCount(0);
    expect(loads).toBe(0);
  }
});

test('rejecting non-essential cookies stops Umami', async ({ page }) => {
  test.skip(process.env['TEST_UMAMI_ENABLED'] !== '1', 'Umami is not configured in this build.');
  await page.route('https://analytics.example.test/script.js', (route) =>
    route.fulfill({ contentType: 'application/javascript', body: trackerStub }),
  );
  await page.goto('/');
  await expect.poll(() => page.evaluate(() => Reflect.get(window, '__umamiCalls') ?? 0)).toBe(1);
  await page.getByRole('button', { name: 'Reject non-essential', exact: true }).click();
  // next/script leaves an already-loaded <script> in the document; what matters
  // is that nothing more is tracked (auto-track is off, so only our code sends).
  await page.waitForTimeout(1000);
  expect(await page.evaluate(() => Reflect.get(window, '__umamiCalls'))).toBe(1);
  await page.goto('/plans');
  await expect(page.locator('script#cp-umami-script')).toHaveCount(0);
  expect(await page.evaluate(() => Reflect.get(window, '__umamiCalls') ?? 0)).toBe(0);
});

import { test, expect } from '@playwright/test';

const BASE_URL = process.env.BASE_URL || 'http://localhost:5173';

test.describe('Phase 2E - Project cards and filtering', () => {
  test('project card tilt responds to pointer and resets on leave (desktop)', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL + '/#projects');
    await page.waitForLoadState('networkidle');

    const card = page.locator('#projects article').first();
    await expect(card).toBeVisible();
    const during = await card.evaluate((el) => {
      const r = el.getBoundingClientRect();
      el.dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'mouse', bubbles: true }));
      el.dispatchEvent(new PointerEvent('pointermove', { pointerType: 'mouse', bubbles: true, clientX: r.left + r.width * 0.8, clientY: r.top + r.height * 0.2 }));
      return new Promise<string>((resolve) => requestAnimationFrame(() => resolve((el as HTMLElement).style.transform)));
    });
    expect(during).toContain('perspective');
    const after = await card.evaluate((el) => {
      el.dispatchEvent(new PointerEvent('pointerleave', { pointerType: 'mouse', bubbles: true }));
      return (el as HTMLElement).style.transform;
    });
    expect(after).toBe('');
  });

  test('touch/coarse pointer fallback disables tilt', async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
    const page = await context.newPage();
    await page.goto(BASE_URL + '/#projects');
    await page.waitForLoadState('networkidle');
    const card = page.locator('#projects article').first();
    await expect(card).toBeVisible();
    const transform = await card.evaluate((el) => (el as HTMLElement).style.transform);
    expect(transform === '' || transform === 'none').toBeTruthy();
    await context.close();
  });

  test('reduced motion disables tilt transform', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL + '/#projects');
    await page.waitForLoadState('networkidle');
    const card = page.locator('#projects article').first();
    const box = await card.boundingBox();
    if (!box) throw new Error('no box');
    await page.mouse.move(box.x + box.width * 0.8, box.y + box.height * 0.8);
    await page.waitForTimeout(150);
    const transform = await card.evaluate((el) => (el as HTMLElement).style.transform);
    expect(transform === '' || transform === 'none').toBeTruthy();
  });

  test('animated filtering updates results and clear filters restores all', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL + '/#projects');
    await page.waitForLoadState('networkidle');

    await page.locator('#projects input[aria-label="Search projects"]').fill('loan');
    await page.waitForTimeout(300);
    const filtered = await page.locator('#projects article').count();
    expect(filtered).toBeGreaterThan(0);
    expect(filtered).toBeLessThan(10);

    await page.getByRole('button', { name: 'Clear filters' }).first().click();
    await page.waitForTimeout(300);
    const all = await page.locator('#projects article').count();
    expect(all).toBe(10);
  });
});

test.describe('Phase 2E - routing and content', () => {
  test('route transition preserves navigation and browser history', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL);
    await page.waitForLoadState('networkidle');

    await page.locator('a:has-text("View details")').first().click();
    await page.waitForLoadState('networkidle');
    await expect(page.locator('[data-testid="project-detail-page"]')).toBeVisible({ timeout: 15000 });
    await page.goBack();
    await page.waitForLoadState('networkidle');
    expect(page.url()).toContain(BASE_URL);
    await expect(page.locator('#projects')).toBeVisible();
  });

  test('route focus moves to main content after navigation', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL);
    await page.waitForLoadState('networkidle');
    await page.locator('a:has-text("View details")').first().click();
    await page.waitForLoadState('networkidle');
    await expect(page.locator('[data-testid="project-detail-page"]')).toBeVisible({ timeout: 15000 });
    const focusedId = await page.evaluate(() => document.activeElement?.id);
    expect(focusedId).toBe('main-content');
  });

  test('architecture diagram renders for verified project with textual flow', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL + '/projects/loan-default-prediction');
    await page.waitForLoadState('networkidle');
    await expect(page.getByRole('heading', { name: 'Evidence-based system overview' })).toBeVisible();
    await expect(page.getByText('Documented flow (text equivalent)')).toBeVisible();
    await expect(page.getByText('FastAPI backend', { exact: false }).first()).toBeVisible();
  });

  test('timeline and certifications remain visible', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL);
    await page.waitForLoadState('networkidle');
    await page.locator('#experience').scrollIntoViewIfNeeded();
    await expect(page.locator('#experience')).toBeVisible();
    await expect(page.locator('#experience').getByText(/Experience/i).first()).toBeVisible();
    await page.locator('#certifications').scrollIntoViewIfNeeded();
    await expect(page.locator('#certifications')).toBeVisible();
    await expect(page.locator('#certifications a[href]').first()).toBeVisible();
  });
});

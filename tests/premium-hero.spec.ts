import { test, expect } from '@playwright/test';

const BASE_URL = process.env.BASE_URL || 'http://localhost:5173';

test.describe('Premium Hero - statistics and content', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
    await page.waitForLoadState('networkidle');
  });

  test('renders developer statistics with canonical values', async ({ page }) => {
    const stats = page.locator('[aria-label="Developer statistics"]');
    await expect(stats).toBeVisible();
    await expect(stats.getByText('Projects', { exact: true })).toBeVisible();
    await expect(stats.getByText('Technical Skills', { exact: true })).toBeVisible();
    await expect(stats.getByText('Skill-Project Connections', { exact: true })).toBeVisible();
    await expect(stats.getByText('Academic CGPA', { exact: true })).toBeVisible();
    // values (visible or sr-only final values exist within stats)
    await expect(stats.locator('span.sr-only:text-is("10")')).toBeAttached();
    await expect(stats.locator('span.sr-only:text-is("18")')).toBeAttached();
    await expect(stats.locator('span.sr-only:text-is("31")')).toBeAttached();
    await expect(stats.locator('span.sr-only:text-is("8.26")')).toBeAttached();
  });

  test('hero shows core content and actions', async ({ page }) => {
    const hero = page.locator('#home');
    await expect(hero.getByText("Hi, I'm")).toBeVisible();
    await expect(hero.getByRole('heading', { level: 1, name: /Harini Dasari/ })).toBeVisible();
    await expect(hero.getByText('Python & Full-Stack Developer')).toBeVisible();
    await expect(hero.getByText('AI/ML Enthusiast')).toBeVisible();
    await expect(hero.getByText('Hyderabad, Telangana, India')).toBeVisible();
    await expect(hero.getByRole('link', { name: /Explore Projects/i })).toBeVisible();
    await expect(hero.getByRole('link', { name: /Download Resume/i })).toBeVisible();
  });

  test('resume and social links are intact', async ({ page }) => {
    const resume = page.locator('a[href="/resume/Harini_Dasari_Resume.pdf"]').first();
    await expect(resume).toBeVisible();
    await expect(page.locator('a[href="https://github.com/Harini17072004"]').first()).toBeVisible();
    await expect(page.locator('a[href="https://code.swecha.org/Dasari_Harini"]').first()).toBeVisible();
    await expect(page.locator('a[href="https://www.linkedin.com/in/harini-dasari2004"]').first()).toBeVisible();
    await expect(page.locator('a[href="mailto:dasariharini04@gmail.com"]').first()).toBeVisible();
  });

  test('technology card navigates to skill-filtered projects', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL);
    const fastapi = page.locator('a[aria-label*="FastAPI: 5 project"]').first();
    await fastapi.click();
    await page.waitForLoadState('networkidle');
    expect(page.url()).toContain('skill=fastapi');
    expect(page.url()).toContain('#projects');
  });
});

test.describe('Premium Hero - responsive and accessibility', () => {
  test('mobile layout has no horizontal overflow and shows tech grid', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(BASE_URL);
    await page.waitForLoadState('networkidle');
    const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
    expect(bodyWidth).toBeLessThanOrEqual(410);
    await expect(page.locator('[aria-label="Technology skills - tap to view related projects"]')).toBeVisible();
    await expect(page.locator('[aria-label="Developer statistics"]')).toBeVisible();
  });

  test('desktop hero has no horizontal overflow', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(BASE_URL);
    await page.waitForLoadState('networkidle');
    const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
    expect(bodyWidth).toBeLessThanOrEqual(1460);
  });

  test('pause/resume control is operable by keyboard', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL);
    await page.waitForLoadState('networkidle');
    const pause = page.getByRole('button', { name: 'Pause animation' });
    await pause.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('button', { name: 'Resume animation' })).toBeVisible();
  });

  test('reduced motion shows final stat values immediately', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(BASE_URL);
    await page.waitForLoadState('networkidle');
    const stats = page.locator('[aria-label="Developer statistics"]');
    await expect(stats.locator('span.sr-only:text-is("10")')).toBeAttached();
    await expect(stats.locator('span.sr-only:text-is("31")')).toBeAttached();
    await expect(stats.locator('span.sr-only:text-is("8.26")')).toBeAttached();
    // visible number is also present (aria-hidden text node)
    await expect(stats.locator('span[aria-hidden="true"]', { hasText: '8.26' }).first()).toBeAttached();
  });
});

import { test, expect } from '@playwright/test';

const BASE_URL = process.env.BASE_URL || 'http://localhost:5173';

test.describe('Phase 2D - Technology Sphere (interactive + accessible)', () => {
  test('desktop shows interactive 3D sphere and accessible skill list', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL);
    await page.waitForLoadState('networkidle');

    await expect(page.locator('[aria-label*="Interactive technology skills sphere"]')).toBeVisible();
    const accessibleList = page.locator('[aria-label="Technology skills - accessible list"]');
    await expect(accessibleList).toBeVisible();
    await expect(accessibleList.locator('a[href*="skill=python"]').first()).toBeVisible();
  });

  test('sphere controls (pause/reset) are keyboard operable', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL);
    await page.waitForLoadState('networkidle');

    const sphere = page.locator('[aria-label*="Interactive technology skills sphere"]');
    await sphere.focus();
    await expect(page.locator('button[aria-label="Pause animation"]')).toBeVisible();
    await page.locator('button[aria-label="Pause animation"]').focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('button[aria-label="Resume animation"]')).toBeVisible();
    await page.locator('button[aria-label="Resume animation"]').focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('button[aria-label="Pause animation"]')).toBeVisible();
    await page.locator('button[aria-label="Reset orientation"]').click({ force: true });
  });

  test('keyboard controls: arrow keys rotate, space toggles pause', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL);
    await page.waitForLoadState('networkidle');

    const sphere = page.locator('[aria-label*="Interactive technology skills sphere"]');
    await sphere.focus();
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('Space');
    await expect(page.locator('button[aria-label="Resume animation"]')).toBeVisible();
    await page.keyboard.press('Space');
    await expect(page.locator('button[aria-label="Pause animation"]')).toBeVisible();
  });

  test('reduced motion shows static accessible grid (no 3D sphere)', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL);
    await page.waitForLoadState('networkidle');

    await expect(page.locator('[aria-label="Technology skills visualization - static view"]')).toBeVisible();
    await expect(page.locator('[aria-label*="Interactive technology skills sphere"]')).toHaveCount(0);
  });

  test('mobile shows static fallback grid', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(BASE_URL);
    await page.waitForLoadState('networkidle');

    const grid = page.locator('[aria-label="Technology skills - tap to view related projects"]');
    await expect(grid).toBeVisible();
    await expect(grid.locator('a[href*="skill=python"]')).toBeVisible();
  });

  test('hidden tab / offscreen does not break hero', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(BASE_URL);
    await page.waitForLoadState('networkidle');

    await page.evaluate(() => {
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await page.locator('#contact').scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    await page.locator('#home').scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    await expect(page.locator('[aria-label*="Interactive technology skills sphere"]')).toBeVisible();
  });
});

test.describe('Phase 2D - Skill Project Network', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(BASE_URL + '/#skills');
    await page.waitForLoadState('networkidle');
  });

  test('renders network with canonical counts and controls', async ({ page }) => {
    const network = page.getByTestId('skill-project-network');
    await expect(network).toBeVisible();
    await expect(network.getByRole('button', { name: 'Network', exact: true })).toBeVisible();
    await expect(network.getByRole('button', { name: 'List', exact: true })).toBeVisible();
    await expect(network.getByRole('button', { name: 'Reset selection' })).toBeVisible();
    await expect(network.getByText('Skills (18)')).toBeVisible();
    await expect(network.getByText('Projects (10)')).toBeVisible();
  });

  test('selecting Python shows 7 connected projects and view-all link', async ({ page }) => {
    const network = page.getByTestId('skill-project-network');
    await network.locator('[role="button"][aria-label*="Python (7)"]').first().click();
    // URL selection drives state; page navigates to /?skill=python#skills
    await page.waitForLoadState('networkidle');
    const network2 = page.getByTestId('skill-project-network');
    await expect(network2.getByText('Selected skill')).toBeVisible();
    await expect(network2.getByRole('heading', { name: 'Python' })).toBeVisible();
    await expect(network2.getByText(/7 connected projects/i)).toBeVisible();
    await expect(network2.getByRole('link', { name: 'View All Related Projects' })).toHaveAttribute('href', /skill=python#projects/);
  });

  test('React shows 5 and FastAPI shows 5 connected projects', async ({ page }) => {
    const network = page.getByTestId('skill-project-network');
    await network.locator('[role="button"][aria-label*="React (5)"]').first().click();
    await page.waitForLoadState('networkidle');
    await expect(page.getByTestId('skill-project-network').getByText(/5 connected projects/i)).toBeVisible();

    await page.getByTestId('skill-project-network').locator('[role="button"][aria-label*="FastAPI (5)"]').first().click();
    await page.waitForLoadState('networkidle');
    await expect(page.getByTestId('skill-project-network').getByText(/5 connected projects/i)).toBeVisible();
  });

  test('skill with no mapped projects shows honest empty state', async ({ page }) => {
    const network = page.getByTestId('skill-project-network');
    await network.locator('[role="button"][aria-label*="SQL (0)"]').first().click();
    await page.waitForLoadState('networkidle');
    const network2 = page.getByTestId('skill-project-network');
    await expect(network2.getByText(/No mapped projects yet/i)).toBeVisible();
  });

  test('project selection shows details panel and associated skills', async ({ page }) => {
    const network = page.getByTestId('skill-project-network');
    await network.locator('[role="button"][aria-label*="Loan Default Prediction"]').first().click();
    const network2 = page.getByTestId('skill-project-network');
    await expect(network2.getByText('Selected project')).toBeVisible();
    await expect(network2.getByText(/Associated skills/i)).toBeVisible();
    await expect(network2.getByRole('link', { name: 'View project' })).toHaveAttribute('href', '/projects/loan-default-prediction');
    // associated skills should include Python
    await expect(network2.getByRole('button', { name: /Python/i }).first()).toBeVisible();
  });

  test('network/list toggle works and list view supports keyboard selection', async ({ page }) => {
    const network = page.getByTestId('skill-project-network');
    await network.getByRole('button', { name: 'List', exact: true }).click();
    await expect(network.getByRole('list', { name: 'Skills list' })).toBeVisible();
    const pythonBtn = network.getByRole('button', { name: /Python\s+7 projects/i }).first();
    await pythonBtn.focus();
    await page.keyboard.press('Enter');
    await page.waitForLoadState('networkidle');
    await expect(page.getByTestId('skill-project-network').getByText(/7 connected projects/i)).toBeVisible();
  });

  test('reset selection clears selection state', async ({ page }) => {
    const network = page.getByTestId('skill-project-network');
    // select a project (local selection)
    await network.locator('[role="button"][aria-label*="Loan Default Prediction"]').first().click();
    await expect(network.getByText('Selected project')).toBeVisible();
    await network.getByRole('button', { name: 'Reset selection' }).click();
    await expect(network.getByText(/No selection/i)).toBeVisible();
  });

  test('mobile has no horizontal page overflow and list view usable at 320px', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await page.goto(BASE_URL + '/#skills');
    await page.waitForLoadState('networkidle');

    const hasOverflow = await page.evaluate(() => {
      const el = document.documentElement;
      return el.scrollWidth > el.clientWidth + 2;
    });
    expect(hasOverflow).toBe(false);

    const network = page.getByTestId('skill-project-network');
    await expect(network).toBeVisible();
    await network.getByRole('button', { name: 'List', exact: true }).click();
    await expect(network.getByRole('list', { name: 'Skills list' })).toBeVisible();
  });
});

import { test, expect } from '@playwright/test';

test.describe('Landing page', () => {
  test('page loads and shows hero', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle('OCPP DebugKit');
    await expect(page.locator('h1')).toHaveText('OCPP DebugKit');
  });

  test('hero has both product CTAs', async ({ page }) => {
    await page.goto('/');
    const inspector = page.getByRole('link', { name: 'Try the Inspector' });
    await expect(inspector).toBeVisible();
    await expect(inspector).toHaveAttribute('href', '/inspector');

    const download = page.getByRole('link', { name: 'Download Studio' });
    await expect(download).toBeVisible();
    await expect(download).toHaveAttribute('href', '/docs/studio/install');
  });

  test('covers both products', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Two tools, one trace format' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Toolkit', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Studio', exact: true })).toBeVisible();
  });

  test('capabilities section is present', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'What it does' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Inspect', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Detect', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Report', exact: true })).toBeVisible();
  });

  test("what it's not section is present", async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText("What it's not")).toBeVisible();
    await expect(page.getByText('Not a CSMS')).toBeVisible();
    await expect(page.getByText('Not a simulator')).toBeVisible();
    await expect(page.getByText('Not a compliance tool')).toBeVisible();
  });

  test('footer has links', async ({ page }) => {
    await page.goto('/');
    const footer = page.locator('footer');
    await expect(footer.getByRole('link', { name: 'Toolkit' })).toBeVisible();
    await expect(footer.getByRole('link', { name: 'Studio' })).toBeVisible();
    await expect(footer.getByRole('link', { name: 'npm' })).toBeVisible();
    await expect(footer.getByRole('link', { name: 'Docs' })).toBeVisible();
    await expect(footer.getByText('Apache 2.0 License')).toBeVisible();
  });
});

test.describe('Navigation', () => {
  test('can navigate from landing to inspector', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Try the Inspector' }).click();
    await expect(page).toHaveURL('/inspector');
    await expect(page.getByText('Inspector').first()).toBeVisible();
  });

  test('can navigate to docs', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Docs' }).first().click();
    await expect(page).toHaveURL('/docs');
    await expect(page.getByRole('heading', { name: 'Documentation' })).toBeVisible();
  });
});

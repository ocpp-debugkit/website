import { test, expect } from '@playwright/test';

test.describe('Studio docs', () => {
  test('overview page renders', async ({ page }) => {
    await page.goto('/docs/studio');
    await expect(page.locator('h1')).toHaveText('OCPP DebugKit Studio');
    await expect(page.getByRole('heading', { name: 'What it does' })).toBeVisible();
  });

  test('install page shows the macOS one-liner', async ({ page }) => {
    await page.goto('/docs/studio/install');
    await expect(page.locator('h1')).toHaveText('Download & Install Studio');
    // The copy-paste install command must be present.
    await expect(page.getByText('curl -fsSL')).toBeVisible();
  });
});

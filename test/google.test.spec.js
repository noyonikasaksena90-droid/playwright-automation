const { test, expect } = require('@playwright/test');

test('Validate Google title', async ({ page }) => {
  await page.goto('https://www.google.com');
  await expect(page).toHaveTitle(/Google/);
});

test('Search Myntra in Google', async ({ page }) => {
  await page.goto('https://www.google.com');
  await page.locator('textarea[name="q"]').fill('Myntra');
  await page.keyboard.press('Enter');
});



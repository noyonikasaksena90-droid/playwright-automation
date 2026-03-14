test('Search automation tools in Google', async ({ page }) => {

  await page.goto('https://www.google.com');

  await page.locator('textarea[name="q"]').fill('automation tools');

  await page.keyboard.press('Enter');

  await expect(page.locator('#search')).toBeVisible();

});
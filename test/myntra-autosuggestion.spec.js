const { test } = require('@playwright/test');
const { myntraConfig } = require('../config/myntra.config');
const { MyntraHomePage } = require('../pages/myntra-home.page');

test.describe('Myntra search autosuggestion', () => {
  test('shows autosuggestions for a partial search keyword', async ({ page }) => {
    const myntraHomePage = new MyntraHomePage(page);

    await test.step('Open Myntra home page', async () => {
      await myntraHomePage.open(myntraConfig.baseUrl);
      await page.waitForLoadState('networkidle');
    });

    await test.step('Type a partial keyword in the search box', async () => {
      await myntraHomePage.typeSearchTerm(myntraConfig.suggestionSearchTerm);
      await page.waitForTimeout(1500);
    });

    await test.step('Verify autosuggestions are displayed', async () => {
      await myntraHomePage.expectAutoSuggestions(
        myntraConfig.suggestionSearchTerm
      );
    });
  });
});

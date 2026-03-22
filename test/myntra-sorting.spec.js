const { test, expect } = require('@playwright/test');
const { myntraConfig } = require('../config/myntra.config');
const { MyntraHomePage } = require('../pages/myntra-home.page');
const { MyntraResultsPage } = require('../pages/myntra-results.page');

test.describe('Myntra sorting options', () => {
  test('shows sorting options for kurta sets search results', async ({ page }) => {
    const myntraHomePage = new MyntraHomePage(page);
    const myntraResultsPage = new MyntraResultsPage(page);
    const expectedSortOptions = [
      'Recommended',
      "What's New",
      'Popularity',
      'Better Discount',
      'Price: High to Low',
      'Price: Low to High',
      'Customer Rating',
    ];

    await test.step('Open Myntra home page', async () => {
      await myntraHomePage.open(myntraConfig.baseUrl);
      await page.waitForLoadState('networkidle');
    });

    await test.step('Search for kurta sets', async () => {
      await myntraHomePage.searchForProduct(myntraConfig.sortSearchTerm);
      await page.waitForLoadState('domcontentloaded');
      await page.waitForTimeout(2000);
      await expect(page).toHaveURL(/kurta-sets/i);
      await myntraResultsPage.expectResultsHeading('Kurta Sets');
      await myntraResultsPage.expectResults();
    });

    await test.step('Open the sort dropdown and verify available options', async () => {
      await myntraResultsPage.openSortOptions();
      await page.waitForTimeout(1000);
      await myntraResultsPage.expectSortOptions(expectedSortOptions);
    });
  });
});

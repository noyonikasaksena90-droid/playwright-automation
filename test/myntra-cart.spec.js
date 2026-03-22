const { test, expect } = require('@playwright/test');
const { myntraConfig } = require('../config/myntra.config');
const { MyntraHomePage } = require('../pages/myntra-home.page');
const { MyntraResultsPage } = require('../pages/myntra-results.page');
const { MyntraProductPage } = require('../pages/myntra-product.page');

async function dismissNotificationsIfPresent(page) {
  const laterButton = page.getByRole('button', { name: 'Later' });

  if (await laterButton.isVisible().catch(() => false)) {
    await laterButton.click();
  }
}

test.describe('Myntra shopping flow', () => {
  test('searches for a shirt and adds a product to cart', async ({ page }) => {
    test.setTimeout(60000);

    const myntraHomePage = new MyntraHomePage(page);
    const myntraResultsPage = new MyntraResultsPage(page);

    await test.step('Open Myntra home page', async () => {
      await myntraHomePage.open(myntraConfig.baseUrl);
    });

    await test.step('Search for shirts', async () => {
      await myntraHomePage.searchForProduct(myntraConfig.searchTerm);
      await expect(page).toHaveURL(new RegExp(myntraConfig.searchTerm, 'i'));
      await myntraResultsPage.expectResults();
      await dismissNotificationsIfPresent(page);
    });

    const productPage = await test.step('Open the first product from results', async () => {
      return await myntraResultsPage.openFirstProduct();
    });

    const myntraProductPage = new MyntraProductPage(productPage);

    await test.step('Select a size and add the product to the bag', async () => {
      await dismissNotificationsIfPresent(productPage);
      await myntraProductPage.selectFirstAvailableSize();
      await myntraProductPage.addToBag();
    });

    await test.step('Open the bag and verify the cart page', async () => {
      await myntraProductPage.goToBag();
      await myntraProductPage.expectCartPage();
      await expect(productPage).toHaveURL(/checkout\/cart/);
    });
  });
});

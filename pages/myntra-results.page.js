const { expect } = require('@playwright/test');

class MyntraResultsPage {
  constructor(page) {
    this.page = page;
    this.productTiles = page.locator('li.product-base');
    this.sortDropdown = page.locator('div.sort-sortBy');
    this.sortOptions = page.locator('ul.sort-list li');
    this.resultsHeading = page.locator('h1.title-title');
  }

  async expectResults() {
    await expect(this.productTiles.first()).toBeVisible({ timeout: 20000 });
  }

  async expectResultsHeading(searchTerm) {
    await expect(this.resultsHeading).toContainText(searchTerm, { timeout: 20000 });
  }

  async openSortOptions() {
    await expect(this.sortDropdown).toBeVisible({ timeout: 20000 });
    await this.sortDropdown.hover();
    await expect(this.sortOptions.first()).toBeVisible({ timeout: 20000 });
  }

  async expectSortOptions(expectedOptions) {
    const actualOptions = await this.sortOptions.allTextContents();

    for (const expectedOption of expectedOptions) {
      expect(
        actualOptions.some((optionText) =>
          optionText.toLowerCase().includes(expectedOption.toLowerCase())
        )
      ).toBeTruthy();
    }
  }

  async openFirstProduct() {
    const firstProductLink = this.productTiles.first().locator('a').first();
    const [productPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      firstProductLink.click(),
    ]);

    await productPage.waitForLoadState('domcontentloaded');
    return productPage;
  }
}

module.exports = { MyntraResultsPage };

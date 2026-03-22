const { expect } = require('@playwright/test');

class MyntraProductPage {
  constructor(page) {
    this.page = page;
    this.sizeButtons = page.locator('.size-buttons-size-buttons button');
    this.addToBagButton = page.getByText('ADD TO BAG', { exact: true });
    this.bagLink = page.locator('a[href="/checkout/cart"]').last();
    this.placeOrderButton = page.getByText(/place order/i);
  }

  async selectFirstAvailableSize() {
    const sizeCount = await this.sizeButtons.count();

    for (let index = 0; index < sizeCount; index += 1) {
      const sizeButton = this.sizeButtons.nth(index);
      const isDisabled = await sizeButton.getAttribute('disabled');
      const className = (await sizeButton.getAttribute('class')) || '';

      if (!isDisabled && !className.includes('disabled')) {
        await sizeButton.click();
        return;
      }
    }

    throw new Error('No selectable size was found for the chosen product.');
  }

  async addToBag() {
    await expect(this.addToBagButton).toBeVisible({ timeout: 20000 });
    await this.addToBagButton.click();
  }

  async goToBag() {
    await expect(this.bagLink).toBeVisible({ timeout: 20000 });
    await this.bagLink.click();
  }

  async expectCartPage() {
    await expect(this.placeOrderButton).toBeVisible({ timeout: 20000 });
  }
}

module.exports = { MyntraProductPage };

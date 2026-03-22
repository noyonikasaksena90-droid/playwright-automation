const { expect } = require('@playwright/test');

class MyntraHomePage {
  constructor(page) {
    this.page = page;
    this.searchInput = page.getByPlaceholder('Search for products, brands and more');
    this.autoSuggestions = page.locator(
      'li.desktop-suggestion, ul.desktop-group li, div.desktop-suggestions li'
    );
  }

  async open(baseUrl) {
    try {
      await this.page.goto(baseUrl, { waitUntil: 'domcontentloaded' });
    } catch (error) {
      await this.page.waitForTimeout(2000);
      await this.page.goto(baseUrl, { waitUntil: 'domcontentloaded' });
    }

    await expect(this.searchInput).toBeVisible();
  }

  async searchForProduct(searchTerm) {
    await this.searchInput.fill(searchTerm);
    await this.searchInput.press('Enter');
  }

  async typeSearchTerm(searchTerm) {
    await this.searchInput.fill(searchTerm);
  }

  async expectAutoSuggestions(searchTerm) {
    const normalizedTerm = searchTerm.toLowerCase().replace(/\s+/g, '-');
    const matchingSuggestion = this.autoSuggestions.filter({
      hasText: new RegExp(searchTerm, 'i'),
    });
    const quickLinkSuggestion = this.page
      .locator(`a[href*="/${normalizedTerm}"]`)
      .first();

    if ((await matchingSuggestion.count()) > 0) {
      await expect(matchingSuggestion.first()).toBeVisible({ timeout: 20000 });
      return;
    }

    await expect(quickLinkSuggestion).toBeVisible({ timeout: 20000 });
  }
}

module.exports = { MyntraHomePage };

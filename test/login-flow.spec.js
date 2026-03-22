const { test, expect } = require('@playwright/test');
const { loginConfig } = require('../config/login.config');
const { LoginPage } = require('../pages/login.page');
const { InventoryPage } = require('../pages/inventory.page');

test.describe('Demo login flow', () => {
  test('logs in with configurable demo credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await test.step('Open the login page', async () => {
      await loginPage.open(loginConfig.baseUrl);
    });

    await test.step('Log in with the configured demo account', async () => {
      await loginPage.login(loginConfig.username, loginConfig.password);
    });

    await test.step('Verify the user reaches the inventory page', async () => {
      await expect(page).toHaveURL(
        new RegExp(`${loginConfig.inventoryPath.replace('/', '\\/')}$`)
      );
      await inventoryPage.expectLoaded();
    });
  });

  test('shows a clear error for invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open(loginConfig.baseUrl);
    await loginPage.login('locked_out_demo_user', 'wrong-password');
    await loginPage.expectLoginError(loginConfig.loginErrorText);
    await expect(page).toHaveURL(loginConfig.baseUrl);
  });

  test('can log out after a successful login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.open(loginConfig.baseUrl);
    await loginPage.login(loginConfig.username, loginConfig.password);
    await inventoryPage.expectLoaded();
    await inventoryPage.logout();
    await expect(page).toHaveURL(loginConfig.baseUrl);
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();
  });
});

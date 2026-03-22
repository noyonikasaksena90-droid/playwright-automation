const fs = require('fs');
const path = require('path');

const defaultConfig = {
  baseUrl: process.env.LOGIN_BASE_URL || 'https://www.saucedemo.com/',
  username: process.env.DEMO_USERNAME || 'standard_user',
  password: process.env.DEMO_PASSWORD || 'secret_sauce',
  inventoryPath: process.env.INVENTORY_PATH || '/inventory.html',
  loginErrorText:
    process.env.LOGIN_ERROR_TEXT ||
    'Epic sadface: Username and password do not match any user in this service',
};

const localConfigPath = path.join(__dirname, 'login.local.js');
const localOverrides = fs.existsSync(localConfigPath)
  ? require(localConfigPath)
  : {};

const loginConfig = {
  ...defaultConfig,
  ...localOverrides,
};

module.exports = { loginConfig };

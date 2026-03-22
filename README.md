# Playwright Demo Login Suite

This project now includes a configurable Playwright test suite for a demo login flow using the public Sauce Demo site.

If you are new to JavaScript, npm, Playwright, or Git, start with:

- [BEGINNER_GUIDE.md](/c:/Users/RAJAT/playwright-test/playwright-Project/BEGINNER_GUIDE.md)

## What We Built

We added a small but scalable test framework instead of keeping everything in one spec file:

- `playwright.config.js`
  Sets up Playwright for this subproject, points tests to `./test`, and enables useful debugging artifacts like screenshots, traces, and videos on failure.
- `config/login.config.js`
  Central place for login data. It reads values from environment variables first, then optionally merges a local override file.
- `config/login.local.example.js`
  A template you can copy to `config/login.local.js` when you want to change demo credentials or URL without editing the real test logic.
- `pages/login.page.js`
  A page object for the login screen.
- `pages/inventory.page.js`
  A page object for the post-login inventory screen.
- `test/login-flow.spec.js`
  The main login suite with positive and negative scenarios.

## Why This Structure Matters

This is a very common professional automation pattern:

- Specs describe behavior and assertions.
- Page objects hold selectors and reusable actions.
- Config files store test data and environment-specific values.

That separation keeps tests easier to read, easier to update, and much less fragile when the UI changes.

## Login Flow Covered

The suite currently tests:

1. Successful login with configurable demo credentials.
2. Failed login with invalid credentials.
3. Successful logout after login.

That gives you a realistic mini-suite instead of just one happy-path test.

## Files Walkthrough

### `test/login-flow.spec.js`

This is the behavior layer.

It uses `test.describe(...)` to group related login tests together. Inside each test, we create page object instances:

```js
const loginPage = new LoginPage(page);
const inventoryPage = new InventoryPage(page);
```

Why this helps:

- `page` is the Playwright browser tab fixture.
- `LoginPage` wraps login selectors and actions.
- `InventoryPage` wraps post-login checks and logout behavior.

The suite also uses `test.step(...)` in the main login test. That improves reporting because Playwright shows each step separately in traces and reports.

Example:

```js
await test.step('Log in with the configured demo account', async () => {
  await loginPage.login(loginConfig.username, loginConfig.password);
});
```

This means when a test fails, you can quickly see which phase failed:

- opening the page
- logging in
- verifying landing page

### `pages/login.page.js`

This file is a page object model for the login page.

It stores locators like:

```js
this.usernameInput = page.locator('[data-test="username"]');
```

Why this is useful:

- If the selector changes later, you fix it in one place.
- Your test reads like user behavior instead of raw browser commands.

Methods:

- `open(baseUrl)` navigates to the login page and verifies the inputs are visible.
- `login(username, password)` fills the form and submits it.
- `expectLoginError(message)` verifies the error banner text.

### `pages/inventory.page.js`

This page object represents the page the user lands on after a successful login.

Methods:

- `expectLoaded()` confirms that the page title says `Products`.
- `logout()` opens the burger menu and clicks the logout link.

This gives us a clean abstraction for post-login behavior.

### `config/login.config.js`

This file makes the suite configurable.

It builds the final config in this order:

1. Defaults inside the file.
2. Environment variables if you set them.
3. Optional overrides from `config/login.local.js`.

That means you can keep sensible demo defaults and still override them when needed.

### `playwright.config.js`

This is the local Playwright runner config for this subproject.

Important parts:

- `testDir: './test'`
  Tells Playwright where the specs live.
- `reporter: [['list'], ['html', { open: 'never' }]]`
  Gives you terminal output and an HTML report.
- `trace: 'on-first-retry'`
  Helps debug flaky failures.
- `screenshot: 'only-on-failure'`
  Captures screenshots only when needed.
- `video: 'retain-on-failure'`
  Keeps failure videos for review.

## How Configuration Works

### Option 1: Use the built-in demo defaults

No changes needed. The suite defaults to:

- URL: `https://www.saucedemo.com/`
- Username: `standard_user`
- Password: `secret_sauce`

### Option 2: Create a local override file

Create `config/login.local.js` based on the example file:

```js
module.exports = {
  baseUrl: 'https://www.saucedemo.com/',
  username: 'standard_user',
  password: 'secret_sauce',
  inventoryPath: '/inventory.html',
  loginErrorText:
    'Epic sadface: Username and password do not match any user in this service',
};
```

Why this is nice:

- You keep personal/local values out of source control.
- The actual test code stays unchanged.

`config/login.local.js` is ignored by `.gitignore`.

### Option 3: Override through PowerShell environment variables

For the current terminal session:

```powershell
$env:LOGIN_BASE_URL="https://www.saucedemo.com/"
$env:DEMO_USERNAME="standard_user"
$env:DEMO_PASSWORD="secret_sauce"
$env:INVENTORY_PATH="/inventory.html"
$env:LOGIN_ERROR_TEXT="Epic sadface: Username and password do not match any user in this service"
```

Then run the tests in the same terminal.

This is useful for CI pipelines or switching environments temporarily.

## How To Run

From `playwright-Project`:

Run all tests:

```powershell
npm test
```

Run only the login suite:

```powershell
npm run test:login
```

Run the login suite in headed mode:

```powershell
npm run test:headed
```

Open the HTML report after a run:

```powershell
npm run test:report
```

## What Assertions We Chose And Why

### Successful login

We verify:

- the login page opens correctly
- credentials are submitted
- the browser lands on `/inventory.html`
- the inventory title says `Products`

This is stronger than checking just one element, because it validates both navigation and page content.

### Invalid login

We verify:

- the error message appears
- the browser remains on the login page

This confirms that the application blocks bad credentials correctly.

### Logout

We verify:

- login succeeds first
- logout is available from the menu
- after logout, the login button is visible again

This confirms the full end-to-end auth loop, not just sign-in.

## Playwright Concepts You Practiced

By studying this suite, you are learning several important Playwright ideas:

- `test` and `expect`
  Core testing primitives.
- `page`
  The browser page fixture injected into each test.
- `locator`
  Playwright's recommended way to target elements.
- `test.describe`
  Groups related tests.
- `test.step`
  Makes test reports easier to understand.
- Page Object Model
  Organizes selectors and user actions into reusable classes.
- Config-driven testing
  Keeps data separate from test behavior.

## How To Extend This Next

Once you are comfortable with this suite, good next steps would be:

1. Add a test for locked-out users.
2. Add assertions for cart behavior after login.
3. Add `beforeEach` to open the app before every auth test.
4. Add tags or separate files for smoke vs regression scenarios.
5. Add CI execution in GitHub Actions.

## Quick Mental Model

If you want to remember the architecture simply, think of it like this:

- `playwright.config.js` = how tests run
- `config/*.js` = what data tests use
- `pages/*.js` = how the app is operated
- `test/*.spec.js` = what behavior is verified

That division is one of the most useful habits you can build early in test automation.

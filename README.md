# QA Bootcamp Week 2 – Toolshop Test Automation

A hands-on QA bootcamp project that practises TypeScript, Playwright UI testing, Playwright API testing, and the Toolshop demo application.

The repo contains UI and API tests against [Practice Software Testing – Toolshop](https://practicesoftwaretesting.com), a page object for the shopping cart flow, a draft Gherkin feature, and some TypeScript exercises.

## Project structure

| Path | What it is for |
|------|----------------|
| `tests/` | Playwright UI and API specs |
| `tests/shopping-Cart-Object.ts` | Page object for the Toolshop add/remove cart flow |
| `features/` | Draft Gherkin `.feature` files (no Cucumber runner yet) |
| `src/ts-basics/` | Small TypeScript practice files |
| `src/profile-validator.ts` | TypeScript exercise using optional chaining and nullish coalescing |
| `scripts/check.ts` | Setup check used by `npm run check` |
| `test-results/` | Generated when tests run; stores traces and error files |
| `playwright.config.ts` | Playwright configuration (`baseURL`, browser projects) |

## Prerequisites

Install these before you start:

- [Node.js](https://nodejs.org/) (the current LTS version)
- [Git](https://git-scm.com/)
- [VS Code](https://code.visualstudio.com/)

## Setup

Run these steps in order from a terminal.

1. Clone the repo and open the folder:

   ```bash
   git clone <repo-url>
   cd qa-bootcamp-week2-starter
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Install the Chromium browser for Playwright:

   ```bash
   npx playwright install chromium
   ```

4. Copy `.env.example` to `.env`:

   ```bash
   cp .env.example .env
   ```

   `env_example` already contains the Toolshop website URL (`TOOLSHOP_URL`) and the Toolshop API URL (`TOOLSHOP_API_URL`). Only change them if your trainer gives you different URLs.

5. Check that your setup works:

   ```bash
   npm run check
   ```

   This sends a GET request to the Toolshop API's `/products` endpoint (no login needed). If everything is set up correctly, it prints your Node version, the HTTP status (200), the number of products, and a last line that says `PASS`.

> **Warning:** never commit `.env`. It is where your own settings and, later in the course, your secrets (keys, tokens, passwords) live. It is listed in `.gitignore` so Git ignores it. Do not remove it from there.

## Environment variables

| Variable | Default | Used by |
|----------|---------|---------|
| `TOOLSHOP_URL` | `https://practicesoftwaretesting.com` | Playwright `baseURL` |
| `TOOLSHOP_API_URL` | `https://api.practicesoftwaretesting.com` | `npm run check` |

## Scripts

- `npm run check`: checks your `.env` and that you can reach the Toolshop API.
- `npm test`: runs all Playwright tests in `tests/` (passes even when the folder has no runnable specs).

Type-check the project without emitting files:

```bash
npx tsc --noEmit
```

## Running the tests

Run all tests in the `tests/` directory:

```bash
npx playwright test
```

or:

```bash
npm test
```

Run a single spec file:

```bash
npx playwright test {filename}.spec.ts
```

Run a single test with tracing:

```bash
npx playwright test {filename}.spec.ts --trace on
```

Open the trace report for a test:

```bash
npx playwright show-trace test-results/{name-of-test}-{browser}/trace.zip
```
<<<<<<< Updated upstream
Just check the test results dir for the directory containing your test name and inside we get a test trace.
=======

The `{name-of-test}` comes from the test title and `{browser}` is the Playwright project (Chromium in this repo). For example, a test named `search for pliers` produces:

>>>>>>> Stashed changes
```bash
npx playwright show-trace test-results/{filename-of-your-run-test}/trace.zip
```

## Test coverage

### UI tests

| Spec | What it covers |
|------|----------------|
| `tests/homePageTitle.spec.ts` | Home page heading is `Practice Software Testing - Toolshop` |
| `tests/search.spec.ts` | Searching for a product and checking the results |
| `tests/invalidLogin.spec.ts` | Login with invalid credentials shows an error |
| `tests/addAndRemoveItemsToCart.spec.ts` | Adds a product with `ShoppingCartActions`, checks it is in the cart, then removes it |

### API tests

| Spec | What it covers |
|------|----------------|
| `tests/getProducts.spec.ts` | GET `/products` returns 200 and at least one product |
| `tests/productsApiTest.spec.ts` | Creates a cart, adds a product, verifies it, deletes the cart; also checks 404s for a non-existent cart |

### Practice / draft files

| File | Notes |
|------|-------|
| `tests/drill/flake-test.spec.ts` | Flakiness drill that loads the local `tests/drill/index.html` page |
| `features/add-to-cart.feature` | Draft Gherkin scenario; no Cucumber runner is configured |

## Page object model

`tests/shopping-Cart-Object.ts` contains `ShoppingCartActions`, a page object for the Toolshop cart flow. It uses Playwright role-based locators where possible and derives the site URL from `TOOLSHOP_URL` via the `baseURL` setting in `playwright.config.ts`.

```ts
const cart = new ShoppingCartActions(page, 'Combination Pliers');
await cart.goto();
await cart.addProductTocart();
await cart.moveToCartPage();
await cart.removeFromCart();
```

The default product is `Combination Pliers`; pass a different product name as the second constructor argument to reuse the object.

## TypeScript exercises

The `src/` folder contains practice files from the bootcamp. Run any of them directly with `tsx`:

```bash
npx tsx src/ts-basics/functions.ts
npx tsx src/profile-validator.ts
```

## Notes

- Tests run against a public demo application, so they need an internet connection.
- `.env` is local only and ignored by Git.
- Add new Playwright specs to `tests/`; they are picked up automatically.

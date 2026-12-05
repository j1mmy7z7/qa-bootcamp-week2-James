import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/searchPage';

test('C1 search by name', async ({ page }) => {
  const searchPage = new SearchPage(page);

  await searchPage.goto();
  await searchPage.fillSearchBox();

  const names = await searchPage.getProductNames();

  // Confirm the search returned products
  expect(names.length).toBeGreaterThan(0);

  // The searched product must be among the results. The Toolshop search also
  // returns unrelated products, so we assert at least one match rather than
  // requiring every result to match.
  const matches = names
    .map((n) => n.trim().toLowerCase())
    .filter((n) => n.includes('hammer'));

  expect(matches.length).toBeGreaterThan(0);
});

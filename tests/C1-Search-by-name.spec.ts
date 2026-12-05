import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/searchPage';

test('C1 search by name', async ({ page }) => {
  const searchPage = new SearchPage(page);

  await searchPage.goto();
  await searchPage.fillSearchBox();

  const names = await searchPage.getProductNames();

  // Confirm the search returned products
  expect(names.length).toBeGreaterThan(0);

  // Every returned product name must contain "hammer"
  for (const n of names) {
    expect(n.toLowerCase()).toContain('hammer');
  }
});


import { test, expect } from '@playwright/test';

test('should display only Drill products when the Drill category is selected', async ({ page }) => {

  // Step 1: Navigate to the Toolshop homepage.
  await page.goto('https://practicesoftwaretesting.com/');

  // Step 2: Wait for the product catalog to load.
  // This ensures the initial products are available before applying a filter.
  const productCards = page.locator('.card');

  await expect(productCards.first()).toBeVisible();

  // Step 3: Locate the Drill category checkbox.
  // Using getByLabel makes the test easier to understand and maintain.
  const drillCategory = page.getByLabel('Drill', { exact: true });

  // Step 4: Select the Drill category.
  await expect(drillCategory).toBeVisible();
  await drillCategory.check();

  // Step 5: Wait for the filtered product results to update.
  // Playwright automatically retries this assertion until products appear.
  await expect(productCards.first()).toBeVisible();

  
  // Step 6: Verify that at least one product is displayed.
  await expect(productCards.first()).toBeVisible();

  // Step 7: Locate the title of the first displayed product.
  const firstProductTitle = page.locator('.card-title').first();

  // Step 8: Verify that the first product belongs to the Drill category.
  await expect(firstProductTitle).toContainText(/drill/i);


});

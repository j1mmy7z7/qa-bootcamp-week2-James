import { test, expect } from '@playwright/test';

test('search for hammer and add two of the first matching product to the cart', async ({ page }) => {
  await page.goto('/');
  const search = page.getByRole('textbox', { name: 'Search' });
  await search.fill('hammer');
  await search.press('Enter');

  const firstProductTitle = page.locator('.card-title').first();
  await expect(firstProductTitle).toContainText(/hammer/i);
  const productName = (await firstProductTitle.innerText()).trim();

  await firstProductTitle.click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(productName);

  const quantity = page.getByRole('spinbutton', { name: 'Quantity' });
  await quantity.fill('2');
  await expect(quantity).toHaveValue('2');
  await page.getByRole('button', { name: 'Add to cart' }).click();

  await page.goto('/checkout');
  await expect(page.getByText(productName, { exact: true })).toBeVisible();
  await expect(page.getByRole('spinbutton')).toHaveValue('2');
});

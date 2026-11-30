import { test, expect } from '@playwright/test'

test('search for pliers', async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com/')

  await page.getByRole('textbox', { name: 'Search' }).fill("saw")
  await page.getByRole('button', { name: 'Search' }).click()

  await expect(page.locator('[data-test="search_completed"]')).toBeVisible()
  await expect(page.locator('[data-test="product-name"]').first()).toContainText(/saw/i)
})

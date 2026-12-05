import { test, expect } from '@playwright/test';
import { ShoppingCartActions } from './shopping-Cart-Object';

test('add and remove an item from the cart', async ({ page }) => {
  const shoppingAction = new ShoppingCartActions(page);

  await shoppingAction.goto();

  await shoppingAction.addProductToCart();
  await shoppingAction.moveToCartPage();

  // Verify the product is in the cart
  await expect(shoppingAction.cartRow).toBeVisible();

  await shoppingAction.removeFromCart();

  // Verify the product has been removed
  await expect(shoppingAction.cartRow).not.toBeVisible();
});

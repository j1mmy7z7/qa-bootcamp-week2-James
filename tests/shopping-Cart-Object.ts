import { type Locator, type Page } from '@playwright/test';


export class ShoppingCartActions {
  readonly page: Page;
  readonly productLink: Locator;
  readonly addToCart: Locator;
  readonly cartPage: Locator;
  readonly removeItemButton: Locator;
  readonly cartRow: Locator;

  constructor(page: Page, productName = 'Combination Pliers') {
    this.page = page;
    this.productLink = page.getByRole('heading', { name: productName });
    this.cartPage = page.getByRole('link', { name: 'cart', exact: true });
    this.addToCart = page.getByRole('button', { name: 'Add to cart' });
    this.cartRow = page.getByRole('row', { name: productName });
    // Toolshop's remove icon has no accessible name or test id, so scope the
    // btn-danger anchor to the product row.
    this.removeItemButton = this.cartRow.locator('a.btn-danger');
  }

  async goto() {
    await this.page.goto('/')
  }

  async addProductTocart() {
    await this.productLink.click()
    await this.addToCart.click()
  }

  async moveToCartPage() {
    await this.cartPage.click();
  }

  async removeFromCart() {
    await this.removeItemButton.click();
  }
}


import { type Locator, type Page } from '@playwright/test';

export class SearchPage {
  readonly page: Page;
  readonly search: Locator;
  readonly searchBtn: Locator;
  readonly productNames: Locator;

  constructor(page: Page) {
    this.page = page;
    this.search = page.getByRole('textbox', { name: 'Search' });
    this.searchBtn = page.getByRole('button', { name: 'Search' });
    this.productNames = page.locator('[data-test="product-name"]');
  }

  async goto() {
    await this.page.goto('https://practicesoftwaretesting.com/');
  }

  async fillSearchBox() {
    await this.search.fill('hammer');
    await this.searchBtn.click();
  }

  async getProductNames(): Promise<string[]> {
    return await this.productNames.allTextContents();
  }
}

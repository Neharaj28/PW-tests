import { Page, Locator } from "@playwright/test";

export class ProductsPage {
    readonly page: Page;
  readonly pageTitle: Locator;
  readonly productItems: Locator;
  readonly sortDropdown: Locator;
  readonly cartBadge: Locator;
  readonly cartIcon: Locator;

  constructor(page: Page){
    this.page = page;
    this.pageTitle    = page.locator('.title');
    this.productItems = page.locator('.inventory_item');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.cartBadge    = page.locator('.shopping_cart_badge');
    this.cartIcon     = page.locator('.shopping_cart_link');
  }

  async getTitle(): Promise<string> {
    return await this.pageTitle.innerText();
  }

  async getProductCount(): Promise<number> {
    return await this.productItems.count();
  }

  async addProductToCart(productName: string) {
    const product = this.page.locator('.inventory_item', {
      hasText: productName
    });
    await product.locator('button').click();
  }

  async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo') {
    await this.sortDropdown.selectOption(option);
  }

  async getCartCount(): Promise<number> {
    const count = await this.cartBadge.innerText();
    return parseInt(count);
  }

  async goToCart() {
    await this.cartIcon.click();
  }

}
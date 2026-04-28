import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly removeButton: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItems              = page.locator('.cart_item');
    this.removeButton           = page.locator('[data-test^="remove"]');
    this.checkoutButton         = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
  }

  async getCartItemCount(): Promise<number> {
    return await this.cartItems.count();
  }

  async removeItem(productName: string) {
    const item = this.page.locator('.cart_item', {
      hasText: productName
    });
    await item.locator('button').click();
  }

  async getItemNames(): Promise<string[]> {
    return await this.cartItems.locator('.inventory_item_name').allInnerTexts();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }
}

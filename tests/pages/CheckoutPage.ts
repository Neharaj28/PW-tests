import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly errorMessage: Locator;
  readonly successMessage: Locator;
  readonly orderTotal: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput  = page.locator('[data-test="firstName"]');
    this.lastNameInput   = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton  = page.locator('[data-test="continue"]');
    this.finishButton    = page.locator('[data-test="finish"]');
    this.errorMessage    = page.locator('[data-test="error"]');
    this.successMessage  = page.locator('.complete-header');
    this.orderTotal      = page.locator('.summary_total_label');
  }

  async fillDetails(firstName: string, lastName: string, postalCode: string) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async continue() {
    await this.continueButton.click();
  }

  async finish() {
    await this.finishButton.click();
  }

  async getErrorMessage(): Promise<string> {
    return await this.errorMessage.innerText();
  }

  async getSuccessMessage(): Promise<string> {
    return await this.successMessage.innerText();
  }

  async getOrderTotal(): Promise<string> {
    return await this.orderTotal.innerText();
  }

  async completeCheckout(firstName: string, lastName: string, postalCode: string) {
    await this.fillDetails(firstName, lastName, postalCode);
    await this.continue();
    await this.finish();
  }
}
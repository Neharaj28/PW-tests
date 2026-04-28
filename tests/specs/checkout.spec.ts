import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Cart and Checkout Tests', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await productsPage.addProductToCart('Sauce Labs Backpack');
    await productsPage.goToCart();
  });

  test('cart shows correct item after adding product', async ({ page }) => {
    const cartPage = new CartPage(page);
    const itemNames = await cartPage.getItemNames();
    expect(itemNames).toContain('Sauce Labs Backpack');
  });

  test('cart item count is correct', async ({ page }) => {
    const cartPage = new CartPage(page);
    const count = await cartPage.getCartItemCount();
    expect(count).toBe(1);
  });

  test('remove item from cart', async ({ page }) => {
    const cartPage = new CartPage(page);
    await cartPage.removeItem('Sauce Labs Backpack');
    const count = await cartPage.getCartItemCount();
    expect(count).toBe(0);
  });

  test('complete checkout with valid details', async ({ page }) => {
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await cartPage.proceedToCheckout();
    await checkoutPage.completeCheckout('Neha', 'Nataraj', '84101');

    const success = await checkoutPage.getSuccessMessage();
    expect(success).toContain('Thank you for your order');
  });

  test('checkout fails with missing first name', async ({ page }) => {
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await cartPage.proceedToCheckout();
    await checkoutPage.fillDetails('', 'Nataraj', '84101');
    await checkoutPage.continue();

    const error = await checkoutPage.getErrorMessage();
    expect(error).toContain('First Name is required');
  });

  test('checkout fails with missing postal code', async ({ page }) => {
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await cartPage.proceedToCheckout();
    await checkoutPage.fillDetails('Neha', 'Nataraj', '');
    await checkoutPage.continue();

    const error = await checkoutPage.getErrorMessage();
    expect(error).toContain('Postal Code is required');
  });

});
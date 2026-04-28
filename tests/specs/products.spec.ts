import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';

test.describe('Products Tests', () => {

  // This runs before every single test in this file
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('products page loads with correct title', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const title = await productsPage.getTitle();
    expect(title).toBe('Products');
  });

  test('products page displays 6 products', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const count = await productsPage.getProductCount();
    expect(count).toBe(6);
  });

  test('add single product to cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.addProductToCart('Sauce Labs Backpack');
    const cartCount = await productsPage.getCartCount();
    expect(cartCount).toBe(1);
  });

  test('add multiple products to cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.addProductToCart('Sauce Labs Backpack');
    await productsPage.addProductToCart('Sauce Labs Bike Light');
    const cartCount = await productsPage.getCartCount();
    expect(cartCount).toBe(2);
  });

  test('sort products by price low to high', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.sortBy('lohi');
    // First product should be the cheapest one on SauceDemo
    const firstProduct = page.locator('.inventory_item').first();
    const price = await firstProduct.locator('.inventory_item_price').innerText();
    expect(price).toBe('$7.99');
  });

});
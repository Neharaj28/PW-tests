# Playwright E-commerce Test Suite

Automated UI test suite for a retail e-commerce application built with 
Playwright and TypeScript, following the Page Object Model design pattern.

## Tech Stack
- Playwright
- TypeScript
- Page Object Model (POM)
- GitHub Actions CI/CD

## Test Coverage — 16 test cases across 2 browsers (32 total runs)

### Login Tests (5)
- Valid login
- Wrong password
- Locked out user
- Empty username
- Empty password

### Products Tests (5)
- Page loads correctly
- Displays all 6 products
- Add single product to cart
- Add multiple products to cart
- Sort by price low to high

### Cart and Checkout Tests (6)
- Cart shows correct item
- Cart item count is correct
- Remove item from cart
- Complete checkout with valid details
- Checkout fails with missing first name
- Checkout fails with missing postal code

## How to Run

Install dependencies:
```bash
npm install
npx playwright install
```

Run all tests:
```bash
npx playwright test
```

Run specific file:
```bash
npx playwright test tests/specs/login.spec.ts
```

View HTML report:
```bash
npx playwright show-report
```

## CI/CD
Tests run automatically on every push via GitHub Actions across 
Chrome and Firefox.

## Project Structure
```
tests/
├── pages/              # Page Object Model classes
│   ├── LoginPage.ts
│   ├── ProductsPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
└── specs/              # Test files
    ├── login.spec.ts
    ├── products.spec.ts
    └── checkout.spec.ts
```
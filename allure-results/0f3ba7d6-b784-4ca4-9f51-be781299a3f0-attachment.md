# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UI\test_locators_codegen.spec.js >> Test Best Buy ecommerce
- Location: tests\UI\test_locators_codegen.spec.js:3:1

# Error details

```
TypeError: The "callback" argument must be of type function. Received type number (90000)
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | 
  3  | test('Test Best Buy ecommerce', async ({ page }) => {
> 4  |     setTimeout(90000);
     |     ^ TypeError: The "callback" argument must be of type function. Received type number (90000)
  5  |     await page.goto('https://www.bestbuy.com/top-deals?');
  6  |     await page.waitForLoadState('networkidle');
  7  |     await page.getByRole('link', { name: 'TV & Home Theater TV & Home' }).click();
  8  |     await page.goto('https://www.bestbuy.com/site/all-electronics-on-sale/all-tv-home-theater-on-sale/pcmcat1690836748285.c?id=pcmcat1690836748285');
  9  |     await page.getByRole('link', { name: 'TVs TVs' }).click();
  10 |     await page.getByTestId('plp-add-to-cart-6673078').click();
  11 |     await page.getByRole('link', { name: 'cart, 0 items' }).click();
  12 |     await expect(page.getByText("Roku - 50 Class Select Series 4K QLED Smart RokuTV (2026)")).isVisible();
  13 |     await page.getByTestId('checkout__btn').click();
  14 |     await page.getByRole('button', { name: 'Continue as Guest' }).click();
  15 |     await page.getByRole('textbox', { name: 'Email address' }).click();
  16 |     await page.getByRole('textbox', { name: 'Email address' }).fill('7634223777');
  17 |     await page.locator('div').filter({ hasText: /^Email address$/ }).click();
  18 |     await page.getByRole('textbox', { name: 'Email address' }).fill('test123@bestbuy.com');
  19 |     await page.getByRole('textbox', { name: 'Phone number' }).fill('763-422-3777');
  20 |     await page.getByRole('button', { name: 'Continue' }).click();
  21 |     await page.getByRole('textbox', { name: 'First name' }).fill('Dan');
  22 |     await page.getByRole('textbox', { name: 'Last name' }).fill('John');
  23 |     await page.getByRole('textbox', { name: 'Address' }).fill('7601 Penn Ave S');
  24 |     await page.getByRole('button', { name: 'Penn Ave S Minneapolis, MN 55423' }).click();
  25 |     await page.getByRole('button', { name: 'Continue' }).click();
  26 | });
```
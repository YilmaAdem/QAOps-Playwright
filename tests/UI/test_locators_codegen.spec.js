const { test, expect } = require('@playwright/test');
test.use({ baseURL: 'https://www.bestbuy.com' });

test.beforeEach(async ({ baseURL }) => console.log('baseURL =', baseURL));

test('Best Buy guest checkout - declined payment shows error', async ({ page }) => {
    test.setTimeout(90000);
    await test.step('Open Top Deals', async () => {
        await page.goto('https://www.bestbuy.com/top-deals', { waitUntil: 'domcontentloaded' });
        await expect(page).toHaveURL(/top-deals/);
    });
    /*await test.step('Go to TV & Home Theater deals', async () => {
        // await page.getByRole('link', { name: /TV & Home Theater/i }).first().click({ timeout: 15_000 });
        await Promise.all([page.waitForURL(/all-tv-home-theater-on-sale/,
            { timeout: 30000 }),
        page.getByRole('link', { name: /TV & Home Theater/i }).first().click()
        ]);
    */
    await test.step('Go to TV & Home Theater deals', async () => {
        await Promise.all([
            page.waitForURL(/all-tv-home-theater-on-sale/, {
                timeout: 30000
            }),
            page.getByRole('link', {
                name: /TV & Home Theater/i
            }).first().click()
        ]);

        console.log("Current URL:", page.url());

        const firstProduct = page
            .locator('[data-testid^="plp-add-to-cart-"]')
            .first();

        await expect(firstProduct).toBeVisible({ timeout: 30000 });

        //await page.pause();
        // console.log("Current URL:", page.url());
        //console.log("Page title =", await page.title());
        const valueDealsPanel = page.locator(
            'div[role="tabpanel"][id="Value-Deals-DOLLAR 100 TO 200"]'
        );
        // await expect(valueDealsPanel).toBeVisible();   // no separate toBeAttached needed
        console.log("Count =", await page.locator(
            'div[role="tabpanel"][id="Value-Deals-DOLLAR 100 TO 200"]').count());
    });

    await test.step('Add first available product to cart', async () => {
        const valueDealsPanel = page.locator('div[role="tabpanel"][id="Value-Deals-DOLLAR 100 TO 200"]');

        // Dynamic: first enabled "Add to cart" button, not a hard-coded SKU
        const addToCart = valueDealsPanel
            .locator('[data-testid^="plp-add-to-cart-"]:not([disabled])')
            .first();

        await expect(addToCart).toBeVisible();
        await addToCart.click();
    });

    await test.step('Open cart', async () => {
        const goToCart = page.getByRole('link', { name: /Go to cart/i });
        await expect(goToCart).toBeVisible();          // appears only after add succeeds
        await goToCart.click({ timeout: 15_000 });
        await expect(page).toHaveURL(/\/cart/);
    });

    await test.step('Checkout as guest', async () => {
        await page.getByTestId('checkout__btn').click({ timeout: 15_000 });
        await page.getByRole('button', { name: /Continue as Guest/i }).click({ timeout: 15_000 });
    });

    await test.step('Contact info (invalid phone, then valid)', async () => {
        const email = page.getByRole('textbox', { name: /Email address/i });
        const phone = page.getByRole('textbox', { name: /Phone number/i });
        const continueBtn = page.getByRole('button', { name: /^Continue$/ });

        await expect(email).toBeVisible();
        await email.fill('test432@bestbuy.com');

        await phone.fill('763-422-377');               // invalid on purpose
        await continueBtn.click({ timeout: 15_000 });
        // Add an assertion here for the validation message / that you're still on this step

        await phone.fill('763-422-3777');
        await continueBtn.click({ timeout: 15_000 });
    });

    await test.step('Shipping address', async () => {
        const firstName = page.getByRole('textbox', { name: /First name/i });
        await expect(firstName).toBeVisible();         // wait for the step to render

        await firstName.fill('Dan');
        await page.getByRole('textbox', { name: /Last name/i }).fill('Jon');

        const address = page.getByRole('textbox', { name: /Address/i });
        await address.fill('7601 Penn Ave');

        const suggestion = page.getByRole('button', { name: /Penn Ave S Minneapolis/i });
        await expect(suggestion).toBeVisible();        // autocomplete is async
        await suggestion.click({ timeout: 15_000 });

        await page.getByRole('button', { name: /^Continue$/ }).click();
    });

    await test.step('Payment details', async () => {
        const card = page.getByRole('textbox', { name: /Card number/i });
        await expect(card).toBeVisible();

        await card.fill('4012000077777777');
        await page.getByRole('textbox', { name: /Expiration date/i }).fill('12/30');
        await page.getByRole('textbox', { name: /Security code/i }).fill('511');
    });

    await test.step('Place order and verify error', async () => {
        await page.getByTestId('SideColumn')
            .getByRole('button', { name: /Place order/i })
            .click({ timeout: 15_000 });

        // Payment processing is slower, so allow more time than the default
        await expect(
            page.getByRole('button').filter({ hasText: /Unfortunately, we were unable/i })
        ).toBeVisible({ timeout: 30_000 });
    });
});
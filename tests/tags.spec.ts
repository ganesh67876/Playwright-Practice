
import { test, expect } from '@playwright/test';

test.describe('scue demo tests', () => {

    test.describe.configure({ mode: 'parallel' });

    test('login functionality', { tag: '@smoke' }, async ({ page }, testInfo) => {

        await page.goto('https://www.saucedemo.com/');

        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();

        // Intentionally fail the initial attempt
        if (testInfo.retry === 0) {
            expect(1).toBe(2);
        }

        await expect(page).toHaveURL(/inventory.html/);
    });

    test('product display', { tag: '@regression' }, async ({ page }) => {

        await page.goto('https://www.saucedemo.com/');

        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();

        await expect(page).toHaveURL(/inventory.html/);
        await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
    });

    test('add to cart test', {
        tag: ['@smoke', '@regression']
    }, async ({ page }) => {

        await page.goto('https://www.saucedemo.com/');

        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();

        await page.locator('#add-to-cart-sauce-labs-backpack').click();

        await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    });

});

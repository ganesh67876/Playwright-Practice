import { test, expect } from '@playwright/test';

test('Modify API request', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.route('**/test-api/products', async route => {

        const url = new URL(route.request().url());

        url.searchParams.set('category', 'laptop');

        console.log('Modified URL:', url.toString());

        await route.continue({
            url: url.toString()
        });

    });

    const response = await page.evaluate(async () => {

        const response = await fetch('/test-api/products');

        return {
            status: response.status
        };
    });

    console.log(response);
});

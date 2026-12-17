import { test, expect } from '@playwright/test';

test('Dashboard without login', async ({ page }) => {

    await page.goto('/');

    await expect(page.getByText('Dashboard')).toBeVisible();
    

});
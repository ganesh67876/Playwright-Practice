import {test, expect,Locator} from '@playwright/test';

test("test login page", async({page})=>{
        await page.goto("https://www.saucedemo.com/");

        await page.getByLabel("Username").fill('standard_user');
        await page.getByLabel("password").fill("secret_sauce");
        await page.locator('#login-button').click();


        await page.waitForTimeout(50000);
})
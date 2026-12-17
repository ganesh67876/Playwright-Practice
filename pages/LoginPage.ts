import { Page, Locator } from '@playwright/test';

export class LoginPage {

    private username: Locator;
    private password: Locator;
    private signInButton: Locator;

    constructor(private page: Page) {

        this.username = page.getByRole('textbox', { name: 'Username' });
        this.password = page.getByRole('textbox', { name: 'Password' });
        this.signInButton = page.getByRole('button', { name: 'Sign in' });
    }
}
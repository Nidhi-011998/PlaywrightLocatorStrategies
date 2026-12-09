
import { test, expect } from '@playwright/test';

test.describe('Demo Web Shop - Login Page Locator Strategies', () => {

    // Runs before each test
    test.beforeEach(async ({ page }) => {

        await page.goto('https://demowebshop.tricentis.com/login');

    });

    test('Identify 10 elements using Playwright locator strategies', async ({ page }) => {

        // ------------------------------------------------
        // 1. getByRole() - Main Heading
        // ------------------------------------------------

        const heading = page.getByRole('heading', {
            name: 'Welcome, Please Sign In!'
        });

        await expect(heading).toBeVisible();


        // ------------------------------------------------
        // 2. getByRole() - Register Link
        // ------------------------------------------------

        const registerLink = page.getByRole('link', {
            name: 'Register',
            exact: true
        });

        await expect(registerLink).toBeVisible();


        // ------------------------------------------------
        // 3. getByRole() - Login Navigation Link
        // ------------------------------------------------

        const loginLink = page.getByRole('link', {
            name: 'Log in',
            exact: true
        });

        await expect(loginLink).toBeVisible();


        // ------------------------------------------------
        // 4. getByRole() - Forgot Password Link
        // ------------------------------------------------

        const forgotPasswordLink = page.getByRole('link', {
            name: 'Forgot password?'
        });

        await expect(forgotPasswordLink).toBeVisible();


        // ------------------------------------------------
        // 5. getByLabel() - Email Input
        // ------------------------------------------------

        const emailInput = page.getByLabel(/Email/i);

        await expect(emailInput).toBeVisible();


        // ------------------------------------------------
        // 6. getByLabel() - Password Input
        // ------------------------------------------------

        const passwordInput = page.getByLabel(/Password/i);

        await expect(passwordInput).toBeVisible();


        // ------------------------------------------------
        // 7. getByRole() - Remember Me Checkbox
        // ------------------------------------------------

        const rememberMeCheckbox = page.getByRole('checkbox', {
            name: /Remember me/i
        });

        await expect(rememberMeCheckbox).toBeVisible();


        // ------------------------------------------------
        // 8. getByRole() - Login Button
        // ------------------------------------------------

        const loginButton = page.getByRole('button', {
            name: /Log in/i
        });

        await expect(loginButton).toBeVisible();


        // ------------------------------------------------
        // 9. getByText() - New Customer Section
        // ------------------------------------------------

        const newCustomer = page.getByText('New Customer', {
            exact: true
        });

        await expect(newCustomer).toBeVisible();


        // ------------------------------------------------
        // 10. getByText() - Returning Customer Section
        // ------------------------------------------------

        const returningCustomer = page.getByText('Returning Customer', {
            exact: true
        });

        await expect(returningCustomer).toBeVisible();

    });


    // Second test: Interact with login form
    test('Verify login form fields and checkbox interactions', async ({ page }) => {

        // Locate email field
        const emailInput = page.getByLabel(/Email/i);

        // Enter sample email
        await emailInput.fill('testuser@example.com');

        // Verify entered email
        await expect(emailInput).toHaveValue('testuser@example.com');


        // Locate password field
        const passwordInput = page.getByLabel(/Password/i);

        // Enter sample password
        await passwordInput.fill('TestPassword123');

        // Verify password field is populated
        await expect(passwordInput).toHaveValue('TestPassword123');


        // Locate Remember Me checkbox
        const rememberMeCheckbox = page.getByRole('checkbox', {
            name: /Remember me/i
        });

        // Check checkbox
        await rememberMeCheckbox.check();

        // Verify checkbox is checked
        await expect(rememberMeCheckbox).toBeChecked();

        // Uncheck checkbox
        await rememberMeCheckbox.uncheck();

        // Verify checkbox is unchecked
        await expect(rememberMeCheckbox).not.toBeChecked();

    });

});
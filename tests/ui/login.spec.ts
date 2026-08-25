import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test.describe('Login', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('standard user can log in successfully', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('locked out user sees a clear error', async () => {
    await loginPage.login('locked_out_user', 'secret_sauce');
    await loginPage.expectErrorContains('locked out');
  });

  test('invalid password is rejected', async () => {
    await loginPage.login('standard_user', 'wrong_password');
    await loginPage.expectErrorContains('do not match');
  });

  test('empty credentials show validation error', async () => {
    await loginPage.login('', '');
    await loginPage.expectErrorContains('Username is required');
  });
});

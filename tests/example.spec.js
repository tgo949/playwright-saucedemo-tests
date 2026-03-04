import { test, expect } from '@playwright/test';

const BASE_URL = 'https://www.saucedemo.com';
const VALID_USER = 'standard_user';
const VALID_PASS = 'secret_sauce';

// TC01 - Successful login with valid credentials
test('TC01 - Valid login redirects to product page', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.fill('#user-name', VALID_USER);
  await page.fill('#password', VALID_PASS);
  await page.click('#login-button');
  await expect(page).toHaveURL(`${BASE_URL}/inventory.html`);
  await expect(page.locator('.title')).toHaveText('Products');
});

// TC02 - Login fails with invalid credentials
test('TC02 - Invalid login shows error message', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.fill('#user-name', 'wrong_user');
  await page.fill('#password', 'wrong_pass');
  await page.click('#login-button');
  await expect(page.locator('[data-test="error"]')).toBeVisible();
  await expect(page.locator('[data-test="error"]')).toContainText('Username and password do not match');
});

// TC03 - Locked out user sees appropriate error
test('TC03 - Locked out user cannot login', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.fill('#user-name', 'locked_out_user');
  await page.fill('#password', VALID_PASS);
  await page.click('#login-button');
  await expect(page.locator('[data-test="error"]')).toContainText('Sorry, this user has been locked out');
});

// TC04 - Add item to cart and verify cart count
test('TC04 - Adding product to cart updates cart badge', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.fill('#user-name', VALID_USER);
  await page.fill('#password', VALID_PASS);
  await page.click('#login-button');
  await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});

// TC05 - Logout navigates back to login page
test('TC05 - User can logout successfully', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.fill('#user-name', VALID_USER);
  await page.fill('#password', VALID_PASS);
  await page.click('#login-button');
  await page.click('#react-burger-menu-btn');
  await page.click('#logout_sidebar_link');
  await expect(page).toHaveURL(BASE_URL + '/');
  await expect(page.locator('#login-button')).toBeVisible();
});
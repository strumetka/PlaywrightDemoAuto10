import { test, expect } from '@playwright/test';
import { LoginSauce } from '../page-objects/LoginSauce';

test('login test', async ({ page }) => {
      const loginSauce = new LoginSauce(page);
      await loginSauce.goTo();
      await loginSauce.login('standard_user', 'secret_sauce');
      await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
 
});

test('Add to Card', async ({ page }) => {   
  const loginSauce = new LoginSauce(page);
  await loginSauce.goTo();
  await loginSauce.login('standard_user', 'secret_sauce');
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
  await expect(page.locator('[data-test="shopping-cart-link"]')).toHaveText('1');
  await page.getByRole('button', { name: 'Open Menu' }).click();
  await page.locator('[data-test="logout-sidebar-link"]').click();
});
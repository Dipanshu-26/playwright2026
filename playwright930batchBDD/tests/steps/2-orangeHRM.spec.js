import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
const { Given, When, Then, And } = createBdd();

Given('I navigate to orangeHRM page', async ({page}) => {
  // Step: Given I navigate to orangeHRM page
  // From: tests\features\2-orangeHRM.feature:3:9
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

});

When('I enter valid user id and password', async ({page}) => {
  // Step: When I enter valid user id and password
  // From: tests\features\2-orangeHRM.feature:4:9
    await page.locator('input[name="username"]').fill("Admin")
    await page.locator('input[name="password"]').fill("admin123")
    await page.waitForTimeout(3000)

});

Then('I click on login button', async ({page}) => {
  // Step: And I click on login button
  // From: tests\features\2-orangeHRM.feature:5:9
  await page.locator('button[type="submit"]').click()
});

Then('Dashboard page should be visible', async ({page}) => {
  // Step: Then Dashboard page should be visible
  // From: tests\features\2-orangeHRM.feature:6:9
  let txt = await page.locator('h6.oxd-text').textContent()

    await expect(txt).toBe("Dashboard")

    await page.waitForTimeout(3000)
});


When("I enter user id {string} and password {string}",async({page}, uid,pw) => {
    await page.locator('input[name="username"]').fill(uid)
    await page.locator('input[name="password"]').fill(pw)
    await page.waitForTimeout(3000)
    })
import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
const { Given, When, Then } = createBdd();

Given('I am on the Google search page', async ({page}) => {
  // Step: Given I am on the Google search page
  // From: tests\features\myFirstBDD.feature:3:9
    await page.goto('https://www.google.com/')

});

When('I search for {string}', async ({page}, searchWord) => {
  // Step: When I search for "Playwright"
  // From: tests\features\myFirstBDD.feature:4:9
  await page.locator('[aria-label="Search"]').fill(searchWord)
  //await page.click('input[aria-label="Google Search"]')
  await page.keyboard.press('Enter');
});

Then('I should see results', async ({page}) => {
  // Step: Then I should see results
  // From: tests\features\myFirstBDD.feature:5:9
  let txt = await page.locator('[id="_xeEza__zGN21hvcP4oOrgQM_72"]')
  await expect(txt).toContainText("Playwright")
});

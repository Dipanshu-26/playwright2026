import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
const { Given, When, Then } = createBdd();
import {myClass} from "../pages/4-pomPage"

let hp;

Given('I navigate to {string} url', async ({page}, url) => {
  // Step: Given I navigate to "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login" url
  // From: tests\features\4-pomDataDriven.feature:3:5
  hp = new myClass(page)
  await hp.visitUrl(url)


});

When('I enter valid uid and pw', async ({}) => {
  // Step: When I enter valid uid and pw
  // From: tests\features\4-pomDataDriven.feature:4:5
  await hp.loginPage("Admin","admin123")
});

Then('I verify Dashboard', async ({}) => {
  // Step: And I verify Dashboard
  // From: tests\features\4-pomDataDriven.feature:6:5
  await hp.verifyDashboard()

});

Then('I logout and verify login page', async ({}) => {
  // Step: Then I logout and verify login page
  // From: tests\features\4-pomDataDriven.feature:7:5
  await hp.verifyLogout()
});

//-----------------------------------------------
When("I enter valid {word} and {word} from example data table",async({page},useId,pw)=>{
    await hp.loginPage(useId,pw)
})
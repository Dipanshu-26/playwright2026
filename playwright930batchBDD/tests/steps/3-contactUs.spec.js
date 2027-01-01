import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
const { Given, When, Then } = createBdd();

Given('I navigate to contact us page', async ({ page }) => {
    // Step: Given I navigate to contact us page
    // From: tests\features\3-contactUs.feature:4:9
    await page.goto("https://www.webdriveruniversity.com/Contact-Us/contactus.html")
});

When('I enter the information', async ({ page }) => {
    // Step: When I enter the information
    // From: tests\features\3-contactUs.feature:5:9
    await page.fill('[placeholder="First Name"]', 'Raj')
    await page.fill('[placeholder="Last Name"]', 'kumar')
    await page.fill('[placeholder="Email Address"]', 'raj@gmail.com')
    await page.fill('[placeholder="Comments"]', 'i am learning playwright')
    await page.waitForTimeout(2000)

});

Then('I login click on submit button', async ({ page }) => {
    // Step: Then I login click on submit button
    // From: tests\features\3-contactUs.feature:6:9
    await page.click('[value="SUBMIT"]')
});

Then('I verify for validation message', async ({ page }) => {
    // Step: And I verify for validation message
    // From: tests\features\3-contactUs.feature:7:9
    //await expect(page.locator('h1')).toHaveText('Thank You for your Message!')

});


//scenario SC002:

When("I enter the information from data table", async ({ page }, dataTable) => {
    const data = dataTable.rowsHash()
    console.log(data)
    await page.fill('[placeholder="First Name"]', data.fn)
    await page.fill('[placeholder="Last Name"]', data.ln)
    await page.fill('[placeholder="Email Address"]', data.email)
    await page.fill('[placeholder="Comments"]', data.msg)
    await page.waitForTimeout(2000)

})

//scenario:SC003

When("I enter the information from data table2", async ({ page }, dataTable) => {
    const data = dataTable.rows()
    console.log(data)

    for(let i=0;i<data.length;i++){
    await page.fill('[placeholder="First Name"]', data[i][0])
    await page.fill('[placeholder="Last Name"]', data[i][1])
    await page.fill('[placeholder="Email Address"]', data[i][2])
    await page.fill('[placeholder="Comments"]', data[i][3])
    await page.waitForTimeout(2000)
    }
})


//scenario:SC004

When("I enter the information from examples {word},{word},{word} and {string}",async({page},fn,ln,email,msg)=>{
    await page.fill('[placeholder="First Name"]', fn)
    
    await page.fill('[placeholder="Last Name"]', ln)
    await page.fill('[placeholder="Email Address"]', email)
    await page.waitForTimeout(2000)
    await page.fill('[placeholder="Comments"]',msg)
    await page.waitForTimeout(2000)
})
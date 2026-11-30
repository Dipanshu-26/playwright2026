import {test,expect} from '@playwright/test'

// test("my first tast case",async({page})=>{
//     //AAA
//     await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

//     await page.locator('input[name="username"]').fill('Admin')
//     await page.locator('input[name="password"]').fill('admin123')
//     await page.locator('[type="submit"]').click()

//     let txt = await page.locator('[class="oxd-text oxd-text--h6 oxd-topbar-header-breadcrumb-module"]').textContent()
//     console.log(txt)

//     await expect(txt).toBe('Dashboard')

// })

//npx playwright test tests/1.basic.spec.js --project=chromium --headed


test("verify title and url of web page",async({page})=>{
    //AAA
    //Arangements, Actions, Assertions
    //Arangements
    await page.goto('https://www.demoblaze.com/')
    
    //action
    const pageTitle= await page.title()

    //Assertions
    await expect(pageTitle).toEqual("STORE")

    await expect(page).toHaveTitle("STORE")

    await expect(page).toHaveURL("https://www.demoblaze.com/")
   
})
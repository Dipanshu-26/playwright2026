//POM (Page Object Model) in Playwright is a design pattern used to create an object repository for web elements.
//It helps in maintaining, scaling, and reusing test automation code by separating the test logic from the page structure.
import {test , expect} from "@playwright/test"

import userData from "../payload/dataFor29.json";
import { myClass } from "../pages/pageFor29-30";

test('verify pom page structure in playwright', async ({ page }) => {
    const hp = new myClass(page)
    //console.log(hp.url)
    await page.goto(hp.url)

    await page.locator(hp.loginBtn).click()
    
    // await page.locator(hp.un).fill(userData[0].userName)
    // await page.locator(hp.pw).fill(userData[0].password)
    // await page.locator(hp.loginBtn2).click()
    // await page.waitForTimeout(3000)
    // const usName = await page.locator(hp.userNameTxt).textContent()
    // console.log(`username = ${usName}`)
    // await page.waitForTimeout(3000)
    // await expect(usName).toContain(userData[0].userName)

    await hp.login(userData[0].userName,userData[0].password)
})




//------------------------------------------------------------------------------------------
// test('verify pom page structure in playwright', async ({ page }) => {
//     await page.goto("https://www.demoblaze.com/index.html")

//     await page.locator("#login2").click()
//     await page.locator("#loginusername").fill(userData[0].userName)
//     await page.locator("#loginpassword").fill(userData[0].password)
//     await page.locator('[onclick="logIn()"]').click()
//     await page.waitForTimeout(2000)
//     const usName = await page.locator('#nameofuser').textContent()
//     console.log(`username = ${usName}`)
//     await page.waitForTimeout(2000)
//     await expect(usName).toContain('dipanshu')
// })


// let userData = [
//     {
//         "userName": "dipanshu",
//         "password": "dipanshu@123"
//     },
//     {
//         "userName": "dipanshu",
//         "password": "dipanshu@123"
//     }
// ]
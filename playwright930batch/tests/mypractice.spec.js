// // Built-in locators.
// // -------------------

// // page.getByRole() to locate by explicit and implicit accessibility attributes. 

// // page.getByText() to locate by text content.

// // page.getByLabel() to locate a form control by associated label's text.

// // page.getByPlaceholder() to locate an input by placeholder.

// // page.getByAltText() to locate an element, usually image, by its text alternative.

// // page.getByTitle() to locate an element by its title attribute.

// // page.getByTestId() to locate an element based on its data-testid attribute.

// import {test,expect} from "@playwright/test"


// test.only("verify built in locators in playwright",async({page})=>{
//     await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

//     await page.getByPlaceholder('Username').fill('Admin')
//     await page.getByPlaceholder('Password').fill('admin123')

//     await page.getByRole('button', {type : "submit"} ).click()

//     await expect(page.getByTitle('Help')).toBeVisible()

    
//     await expect(page.getByText('Quick Launch')).toBeVisible()

//     await page.waitForTimeout(3000)

// })

// test("verify built in locators in playwright get by title",async({page})=>{
//     await page.goto('https://playwright.dev/')
//     await page.getByTitle('Switch between dark and light mode (currently dark mode)').click()

//     await page.waitForTimeout(3000)

// })

// test("verify built in locators in playwright get by label",async({page})=>{
//     await page.goto('https://playwright.dev/')
//     await page.getByLabel('Search (Ctrl+K)').click()

//     await page.waitForTimeout(3000)

// })

// //-----------------------------------------------------------------------------------------------------------------------

// test.only('verify assertions in playwright',async({page})=>{
//     await page.goto('https://demo.nopcommerce.com/register')

//     //toHaveURL()
//     await expect(page).toHaveURL('https://demo.nopcommerce.com/register')
// })
//-----------------------------------------------------------------------------------------------------------------------

// const { expect, test } = require('@playwright/test')

// test('handle network call-getComment with page.on method', async ({ page }) => {
//     await page.goto('https://example.cypress.io/commands/network-requests')

//     //to handle network call/intercept call
//     page.on('request', req => {
//         console.log('Get Request-------------')
//         console.log(`Method : ${req.method()}`)
//         console.log(`URL : ${req.url()}`)
//         console.log(`postDta/payload : ${req.postData()}`)
//     })

//     page.on('response', async res => {
//         console.log('Get Response-------------')
//         console.log(`status : ${res.status()}`)
//         try {
//             const contentType = res.headers()['content-type']

//             if (contentType && contentType.includes('application/json')) {
//                 const data = await res.json()
//                 console.log('Resonse Body JSON : ', data)
//             }
//             else {
//                 const data = awaitres.text()
//                 console.log('Response Body Text : ', data)
//             }
//         }
//         catch (err) {
//             console.log('Error found', err)
//         }
//     })

//     await page.click('text=Get Comment')
//     await expect(page.locator('.network-comment')).toContainText('laudantium enim quasi')

// })
//-----------------------------------------------------------------------------------------------------------------------
import { test, expect } from "@playwright/test";
import data from "../payload/goRestData"
import updateData from "../payload/goRestUpdate"

console.log(data)
for(let i=0;i<data.length;i++){
    console.log("---------------------------------------------------------------------------")
test(`API testing E2E request - ${i + 1}`, async ({ request }) => {
    // const postPayload = {"name":"Dipanshu", "gender":"male", "email":`dipanshu${Date.now()}@gmail.com`, "status":"active"}
    // const putPlayload ={"name":"dipanshu chawde ", "email":`dipanshuC${Date.now()}@gmail.com`, "status":"active"}
    const Auth_Headers = {
        "Authorization": "Bearer 2e5d6a76c6c9f78db8669486a0bc356d8c5acaa7a0adac87796e8eaef1619f8e",
        "Content-Type":"application/json"
    }
    //post method-----------------
    let newUserid;
    const createResponse  = await request.post('https://gorest.co.in/public/v2/users',{
        data : data[i],
        headers : Auth_Headers
    })
    const createRes = await createResponse.json()
    await expect(createRes.name).toBe(data[i].name)
    await expect(createResponse.status()).toBe(201)
    await expect(createResponse.statusText()).toBe('Created')
    console.log('Create new user response -----------',createRes)
    newUserid= createRes.id
   console.log(newUserid)
    //put method------------------------
    const putResponse = await request.put(`https://gorest.co.in/public/v2/users/${newUserid}`, {
        data : updateData[i],
        headers : Auth_Headers
    })

    const putRes = await putResponse.json()
    console.log('Update user response -----------',putRes)
    await expect(putRes.name).toBe(updateData[i].name)
    await expect(putResponse.status()).toBe(200)
    await expect(putResponse.statusText()).toBe('OK')

    //list user --------------------------

    const getResponse = await request.get("https://gorest.co.in/public/v2/users",{
        headers : Auth_Headers
    })

    const getRes = await getResponse.json()
    console.log('List user response -----------',getRes)
    
    await expect(getResponse.status()).toBe(200)
    await expect(getResponse.statusText()).toBe('OK')

    //delete user ------------------------------

    const deleteResponse = await request.delete(`https://gorest.co.in/public/v2/users/${newUserid}`, {
        headers : Auth_Headers
    })

    // const deleteRes = await deleteResponse.json()
    console.log('Update user response -----------',deleteResponse)
    
    await expect(deleteResponse.status()).toBe(204)
    await expect(deleteResponse.statusText()).toBe("No Content")

 })
}
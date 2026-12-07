import { test, expect } from "@playwright/test"
const querystring = require("querystring")

test("handel network call -getcomment with page.on mothod", async ({ page }) => {
    await page.goto("https://example.cypress.io/commands/network-requests")
    const mockData = {
        "postId": 1,
        "id": 1,
        "name": "id labore ex et quam laborum",
        "email": "minskole@gmail.com",
        "body": "Minskole school of IT"
    }

    await page.route("**/comments/1",async (route,request)=>{
        console.log("Intercepted request------------------ ")
        console.log(`Interecepted url : ${request.url()}`)
        console.log(`Interecepted method : ${request.method()}`)
        await route.fulfill({
            status : 200,
            contentType : 'application/json',
            body : JSON.stringify(mockData)
        })
    })

    await page.on('response',async res=>{
        console.log("Intercepted response------------------ ")
        console.log(`intercepted url : ${await res.url()}`)
        const resData=await res.json()
        console.log('response Data = ',resData)
        expect(resData.body).toBe(mockData.body)
        expect(resData.email).toBe(mockData.email)
    })


    await page.click('text=Get Comment')
    await page.waitForTimeout(3000)
    await expect(await page.locator(".network-comment")).toContainText('Minskole school of IT')
})
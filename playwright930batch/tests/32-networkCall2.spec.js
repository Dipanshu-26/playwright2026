//https://playwright.dev/docs/api/class-request

import {test , expect} from "@playwright/test"
const querystring = require("querystring")

test("handel network call -getcomment with page.on mothod",async({page})=>{
    await page.goto("https://example.cypress.io/commands/network-requests")
    page.on('request',async req=>{
        console.log('post commect request--------------------')
        console.log(`Method : ${await req.method()}`)
        console.log(`URL : ${await req.url()}`)
        const rawData=req.postData()
        const jsonData=querystring.parse(rawData)
        console.log(jsonData)

    })

    page.on('response',async res=>{
        console.log('post commect response--------------------')
        //console.log(`Method : ${await res.method()}`)
        //console.log(`URL : ${await res.url()}`)
        console.log(`Status code : ${await res.status()}`)
        console.log(`Status code : ${await res.statusText()}`)
        const data=await res.json()
        console.log(data)

    })

    await page.click('text=Post Comment')
    await expect(page.locator('.network-post-comment')).toHaveText('POST successful!')

})

//------------------------------------------------------------------------------------------------------


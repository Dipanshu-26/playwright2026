//https://playwright.dev/docs/api/class-request

import {test , expect} from "@playwright/test"

test("handel network call -getcomment with page.on mothod",async({page})=>{
    await page.goto("https://example.cypress.io/commands/network-requests")

    //to handel network request/intercept call
    page.on('request',req=>{
        console.log("Get Request-----------------")
        console.log(`Method:${req.method()}`)
        console.log(`Method:${req.url()}`)
        console.log(`Method:${req.postData()}`)
        
    })

    page.on('response',async res=>{
    console.log("Get Response-----------------")    
    console.log(res.headers())
    console.log(`status: ${res.status()}`)
    try {
        const contentType=res.headers()['content-type']
        if(contentType && contentType.includes('application/json')){
            const data=await res.json()
            console.log('Response Body JSON :' , data)
            console.log(`response body = ${await data.body}`)
        }
        else {
            const dataText = await res.text()
            console.log('Response Body Text :', dataText)
        }
    }
    catch(error){
            console.log('Error Found',error)
    }
    })


    await page.click('text=Get Comment')
    await expect(await page.locator(".network-comment")).toContainText('laudantium enim quasi est')
})







// Whenever the page sends a request for a network resource the following sequence of events are emitted by Page:

// page.on('request') emitted when the request is issued by the page.
// page.on('response') emitted when/if the response status and headers are received for the request.
// page.on('requestfinished') emitted when the response body is downloaded and the request is complete.
// If request fails at some point, then instead of 'requestfinished' event (and possibly instead of 'response' event), the page.on('requestfailed') event is emitted.
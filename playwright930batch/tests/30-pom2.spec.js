//POM (Page Object Model) in Playwright is a design pattern used to create an object repository for web elements.
//It helps in maintaining, scaling, and reusing test automation code by separating the test logic from the page structure.
import {test , expect} from "@playwright/test"

import userData from "../payload/dataFor29.json";
import { myClass } from "../pages/pageFor29-30";
import products from "../payload/productList.json";
import ud from "../payload/orderPlaceData.json"

test('verify pom page structure in playwright', async ({ page }) => {
    const hp = new myClass(page)
    //console.log(hp.url)
    await hp.visitUrl()

    await page.locator(hp.loginBtn).click()
    
    await hp.login(userData[0].userName,userData[0].password)

    //await hp.addToCart("phone",products.phone)
    await hp.addToCart("monitor",products.monitors)
    console.log(ud)

})

// products={
//     "phone" :["Samsung galaxy s6","Nexus 6","Iphone 6 32gb"],
//     "monitors":["Apple monitor 24"],
//     "laptop":["Sony vaio i5","MacBook air"]
// }
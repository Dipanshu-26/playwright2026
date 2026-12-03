import { expect } from "@playwright/test";

exports.myClass = class myClass {
    constructor(page) {
        this.page = page,
        //login
            this.url = 'https://www.demoblaze.com/index.html',
            this.loginBtn = '#login2',
            this.un = '#loginusername',
            this.pw = '#loginpassword',
            this.loginBtn2 = '[onclick="logIn()"]',
            this.userNameTxt = '#nameofuser',
        //home 
            this.homeBtn='[class="nav-item active"]',
            this.phoneBtn=`[onclick="byCat('phone')"]`,
            this.laptopBtn=`[onclick="byCat('notebook')"]`,
            this.monitorBtn=`[onclick="byCat('monitor')"]`

    }

    async visitUrl(){
        await this.page.goto(this.url)
    }

    //login
    async login(un, pw) {
        await this.page.locator(this.un).fill(un)
        await this.page.locator(this.pw).fill(pw)
        await this.page.locator(this.loginBtn2).click()
        await this.page.waitForTimeout(3000)
        const usName = await this.page.locator(this.userNameTxt).textContent()
        console.log(`username = ${usName}`)
        await this.page.waitForTimeout(3000)
        await expect(usName).toContain(un)


    }

    //add products to cart
    async addToCart(productName,ProductList){
        // console.log(productName)
        // console.log(ProductList)
        for(let product of ProductList){
           await this.page.locator(this.homeBtn).click()
           await this.page.waitForLoadState('load') 
           if(productName=='phone'){
            await this.page.locator(this.phoneBtn).click()
            await this.page.waitForLoadState('load') 
            await this.page.waitForTimeout(2000)
           }
           else if(productName=='monitor'){
            await this.page.locator(this.monitorBtn).click()
            await this.page.waitForLoadState('load') 
            await this.page.waitForTimeout(2000)
           }
           else if(productName=='laptop'){
            await this.page.locator(this.laptopBtn).click()
            await this.page.waitForLoadState('load') 
            await this.page.waitForTimeout(2000)
           }

           await this.page.getByRole('link',{name :product }).click()
           await this.page.getByText('Add to cart').click()

        }
        await this.page.waitForTimeout(3000) 

    }

    //
    async placeOrder(ud){

    }

}
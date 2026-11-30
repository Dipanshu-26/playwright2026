import { expect } from "@playwright/test";

exports.myClass = class myClass {
    constructor(page) {
        this.page = page,
            this.url = 'https://www.demoblaze.com/index.html',
            this.loginBtn = '#login2',
            this.un = '#loginusername',
            this.pw = '#loginpassword',
            this.loginBtn2 = '[onclick="logIn()"]',
            this.userNameTxt = '#nameofuser'
    }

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
}
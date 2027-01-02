import { expect } from "@playwright/test";



exports.myClass = class myClass{
    constructor(page){
        this.page=page,
        this.uid='input[name="username"]',
        this.pw='input[name="password"]',
        this.loginBtn='button[type="submit"]',
        this.dashboardTxt='h6.oxd-text'
        this.logOutDropdn='.oxd-userdropdown-tab'
        this.logoutBtn='[href="/web/index.php/auth/logout"]',
        this.loginTitle='.orangehrm-login-title'
    }

    async visitUrl(url){
        await this.page.goto(url)
    }

    async loginPage(uid,pw){
        await this.page.fill(this.uid,uid)
        await this.page.fill(this.pw,pw)
        await this.page.click(this.loginBtn)
    }

    async verifyDashboard(){
        await expect(this.page.locator(this.dashboardTxt)).toContainText('Dashboard')
            }

   async verifyLogout(){
    await this.page.click(this.logOutDropdn)
    await this.page.click(this.logoutBtn)
    await expect(this.page.locator(this.loginTitle)).toContainText('Login')
   }         
}
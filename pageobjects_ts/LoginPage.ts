//Lecture - 88
import {test, expect, Locator, Page} from '@playwright/test';

export class LoginPage{

    userName : Locator;
    password : Locator;
    signInbutton : Locator;
    page : Page;


constructor(page:Page)
{
    this.page = page;
    this.userName = page.locator('#userEmail');
    this.password = page.locator('#userPassword');
    this.signInbutton = page.locator("[value='Login']");

}

async URL()
{
    await this.page.goto("https://rahulshettyacademy.com/client");
}

async validLogin(username:string,password:string)
{
     await this.userName.fill(username);
     await this.password.type(password);
     await this.signInbutton.click();
     await this.page.waitForLoadState('networkidle');
}
}
module.exports = {LoginPage};
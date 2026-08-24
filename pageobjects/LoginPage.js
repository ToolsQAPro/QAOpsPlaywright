//Lecture - 88

class LoginPage{

constructor(page)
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

async validLogin(username,password)
{
     await this.userName.fill(username);
     await this.password.type(password);
     await this.signInbutton.click();
     await this.page.waitForLoadState('networkidle');
}
}
module.exports = {LoginPage};
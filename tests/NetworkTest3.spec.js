//this  is playwright package that required to import to support
//  test annotation
//Lecture 73

const {test, expect} = require('@playwright/test');
const { request } = require('node:http');
const { type } = require('node:os');

// browser --  is under parameter we say globally declare 
// it is called fixture.
// This => symbol is called annonymous fat
//async is used then in that case when you declare await
//test is an annotation 

test('Browser Context Playwright test', async ({browser})=>
{
    

     const context = await browser.newContext();
     const page = await context.newPage();
     // page.route('**/*.css',route=> route.abort());
     // page.route('**/*.{jpg,png,jpeg}',route=> route.abort());
     const userName = page.locator('input#username');
     const passWord = page.locator("[name='password']");
     const signInBtn = page.locator('input#signInBtn');
     const cardTitles = page.locator(".card-body a");
//on method is a lisener it will invoke when an events ocuur
     await page.on('request',request=> console.log(request.url()));
     page.on('response',Response=> console.log(Response.url(), Response.status()))
     await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
     console.log(await page.title());
    
     // await userName.fill("rahulshettyacademyy");
     // await passWord.fill("Learning@830$3mK2")
     // await signInBtn.click();
     // console.log(await page.locator("[style*='block']").textContent());
     // await expect(page.locator("[style*='block']")).toContainText('Incorrect')
     
     // await userName.fill("");
     await userName.fill("rahulshettyacademy");
     await passWord.fill("Learning@830$3mK2")
     await signInBtn.click();
     // console.log(await cardTitles.first().textContent());
     // console.log(await cardTitles.nth(0).textContent());
   
     const allTitles = await cardTitles.allTextContents();
     console.log(allTitles);
     // await page.pause();

});
//only -- is a helper atrribute which provide by test annotation, 
// test annotation has multiple helper attribute
test('Page Playwright test', async ({page})=>
{

    
     await page.goto("https://google.com")
     console.log(await page.title());
     await expect(page).toHaveTitle("Google");

});

test('UI Controls', async({page})=>
{

     const userName = page.locator('input#username');
     const passWord = page.locator("[name='password']");
     const radioBtn = page.locator('.radiotextsty');
     const OkayBtn = page.locator('#okayBtn');
     const dropDown = page.locator('select.form-control')
     const signInBtn = page.locator('input#signInBtn');
     const checkBox = page.locator("[type='checkbox']");
     const blinkingLink = page.locator("[href*='documents-request']");

     await page.goto("https://rahulshettyacademy.com/loginpagePractise/")

     
     await userName.fill("rahulshettyacademy");
     await passWord.fill("Learning@830$3mK2");
     await radioBtn.nth(1).click();
     await OkayBtn.click();
     console.log(await radioBtn.nth(1).isChecked());
     await expect(radioBtn.nth(1)).toBeChecked();

     // await page.pause();
     await dropDown.selectOption("consult");
     await checkBox.click();
    
     await expect(checkBox).toBeChecked();
     await checkBox.uncheck();
     expect(await checkBox.isChecked()).toBeFalsy();
     // await signInBtn.click();
     // await page.pause();
      await expect(blinkingLink).toHaveAttribute('class','blinkingText');

});


test('Child Windows Handling', async({browser})=>
{

     const context = await browser.newContext();
     const page = await context.newPage();
     const userName = page.locator('input#username');
     
     await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
     const blinkingLink = page.locator("[href*='documents-request']");

     const [newPage]= await Promise.all(
     [
          context.waitForEvent('page'),//
          blinkingLink.click(),
     ])
     
     const paragraphText = await newPage.locator(".red").textContent();
     const arrayText = paragraphText.split("@");
     const domain = arrayText[1].split(" ")[0]
     console.log(paragraphText);
     console.log("******************")
     console.log(domain);
     await userName.fill(domain);
     // await page.pause();
     console.log("=================")
     console.log(await userName.inputValue());
});
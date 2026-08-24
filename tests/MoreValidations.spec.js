//lesson - 52 Base library stuff ; lecture 78
//popup or dialog
const {test,expect} = require('@playwright/test')

// test.describe.configure({mode:'parallel'});
test.describe.configure({mode:'serial'});  // if any dependent test are there in that case we can use serial mode so that can skit others TC
test("@Web Popup Validations",async({page})=>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // await page.goto("http://google.com");
    // await page.goBack();
    // await page.goForward();
    //hiden & show button
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();

    // await page.pause();
    //dialog popup - accept & dismiss
    // page.on('dialog',dialog => dialog.dismiss());
    page.on('dialog',dialog => dialog.accept());
    await page.locator("#confirmbtn").click();
    
    // mouse hover concept
    await page.locator("#mousehover").hover();

    //iframe concept
    const framesPage = page.frameLocator("#courses-iframe");
    await framesPage.locator("li a[href*='lifetime-access']:visible").click();
    const textCheck = await framesPage.locator(".text h2").textContent();
    //trim method
    console.log(textCheck.split(" ")[1]);

})

test("Screenshot & Visual Comparision",async({page})=>
{
    //Visual Comparision is not covered in this test
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#displayed-text").screenshot({path: 'partialScreenshot.png'});
    await page.locator("#hide-textbox").click();
    await page.screenshot({path: 'screenshot.png'});
    await expect(page.locator("#displayed-text")).toBeHidden();


})

test("Visual", async({page})=>
{
    await page.goto("https://naveenautomationlabs.com/"); //https://www.flightaware.com/
    expect(await page.screenshot()).toMatchSnapshot('landing.png');
})
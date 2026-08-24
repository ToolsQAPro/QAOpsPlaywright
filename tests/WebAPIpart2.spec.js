//lesson 65
//independent test case using API via cookies json injected into context browser
//this  is playwright package that required to import to support
//  test annotation


//login UI --> .json
//test browser  --> .json, cart, order, orderDetails, orderHistory
const {test, expect} = require('@playwright/test');
let webContext;

test.beforeAll(async({browser})=> 
{
     const context = await browser.newContext();
     const page = await context.newPage();

     const userName = page.locator('#userEmail');
     const passWord = page.locator('#userPassword');
     const signInBtn = page.locator("[value='Login']");
    
     await page.goto("https://rahulshettyacademy.com/client");
     
     
     await userName.fill("helloindia@gmail.com");
     await passWord.type("Learning@830$3mK2")
     await signInBtn.click();
     
     await page.waitForLoadState('networkidle');
     await context.storageState({path: 'state.json'});
     webContext = await browser.newContext({storageState: 'state.json'}); //injecting saved session into new browser context

})


test('Client App login', async ()=>
{
    await userName.fill("");
     const page = await webContext.newContext();
     await page.goto("https://rahulshettyacademy.com/client");
    const cardTitles = page.locator('div.card-body b');
     const products = page.locator(".card-body");
     const productName = "ZARA COAT 3";
     const cartBtn = page.locator("[routerlink*='cart']");
     // const cartProcuct = page.locator("h3:has-text(productName)");
     const cartItems = page.locator("div li");

     // await cardTitles.first().waitFor();
     const allTitles = await cardTitles.allTextContents();
     console.log(allTitles);


     //ZARA COAT 3

     const count = await products.count();
     for(let i=0; i<count;++i)
     {
          if(await products.nth(i).locator("b").textContent() == productName)
          {
               //add to card
               await products.nth(i).locator("text= Add To Cart").click();
               break;
          }
     }

     


     // await page.pause();

     await cartBtn.click();
     await cartItems.first().waitFor();
     const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
     expect(bool).toBeTruthy();
     await page.locator("text=Checkout").click();
     await page.locator("[placeholder*='Country']").pressSequentially("ind"); //pressSequencially
     const dropDown = page.locator(".ta-results");
     await dropDown.waitFor();
     const optionsCount = await dropDown.locator("button").count();
     for(let i=0;i< optionsCount;++i)
     {
        const text = await dropDown.locator("button").nth(i).textContent();
        if(text.trim() === "India") //text.includes(India)
        { 
          await dropDown.locator("button").nth(i).click();
          break;
        }
     }
     // await page.pause();

    await expect(page.locator(".user__name [type='text']").first()).toHaveText("helloindia@gmail.com");
    await page.locator(".action__submit").click();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId);

    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");
    for(let i=0;i< await rows.count();++i)
    {
          const rowOrderId = await rows.nth(i).locator("th").textContent();
          if(orderId.includes(rowOrderId))
          {
               await rows.nth(i).locator("button").first().click();
               break;
          }
     }

     const orderIdDetails = await page.locator(".col-text").textContent();
     expect(orderId.includes(orderIdDetails)).toBeTruthy();


});

test('@API Test Case 2', async ()=>
{
    await userName.fill("");
     const page = await webContext.newContext();
     await page.goto("https://rahulshettyacademy.com/client");
    const cardTitles = page.locator('div.card-body b');
     const products = page.locator(".card-body");
     const productName = "ZARA COAT 3";
     const cartBtn = page.locator("[routerlink*='cart']");
     // const cartProcuct = page.locator("h3:has-text(productName)");
     const cartItems = page.locator("div li");

     // await cardTitles.first().waitFor();
     const allTitles = await cardTitles.allTextContents();
     console.log(allTitles);
});

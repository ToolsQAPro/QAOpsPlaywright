//this  is playwright package that required to import to support
//  test annotation
const {test, expect} = require('@playwright/test');


test.skip('Client App Otherway login', async ({page})=>
{
    
     const userName = page.locator('#userEmail');
     const passWord = page.locator('#userPassword');
     const signInBtn = page.locator("[value='Login']");
     const cardTitles = page.locator('div.card-body b');
     const products = page.locator(".card-body");
     const productName = "ZARA COAT 3";
     const cartBtn = page.locator("[routerlink*='cart']");
     // const cartProcuct = page.locator("h3:has-text(productName)");
     const cartItems = page.locator("div li");
     await page.goto("https://rahulshettyacademy.com/client");
     
     await page.getByPlaceholder("email@example.com").fill("helloindia@gmail.com");
     await page.getByPlaceholder("enter your passsword").fill("Learning@830$3mK2");
     await page.getByRole('button',{name:"Login"}).click(); //tag name or class name should be button then we can use it
     
     await page.waitForLoadState('networkidle');



     //ZARA COAT 3

     await page.locator(".card-body").filter({hasText:"ZARA COAT 3"})
     .getByRole("button",{name:"Add To Cart"}).click();

     await page.getByRole("listitem").getByRole("button",{name:"Cart"}).click();

     // await page.pause();
     await cartItems.first().waitFor();
   
     await expect(page.getByText("ZARA COAT 3")).toBeVisible();

     await page.getByRole("button",{name:"Checkout"}).click();
     await page.getByPlaceholder("Select Country").pressSequentially("ind"); //pressSequencially
     
     await page.getByRole("button",{name:"India"}).nth(1).click();
     // await page.pause();

    
    await page.getByText("PLACE ORDER").click();
    await expect(page.getByText("Thankyou for the order.")).toBeVisible();


});

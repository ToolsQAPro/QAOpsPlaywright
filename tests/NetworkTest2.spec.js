const { test,expect } = require('@playwright/test');
//Lecture - 71
test("Security test request intercept", async ({ page }) => {


    const cardTitles = page.locator('div.card-body b');
    await page.goto("https://rahulshettyacademy.com/client");

    await page.locator('#userEmail').fill("helloindia@gmail.com");
    await page.locator('#userPassword').type("Learning@830$3mK2")
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await cardTitles.first().waitFor();

    await page.locator("button[routerlink*='myorders']").click();

    //login and reach orders page
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue({
            url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=12acd34567890' //continue method is used to intercept requst calls
        }));
    await page.locator("button:has-text('View')").first().click();
   // await page.pause();
   await expect(page.locator("p").nth(1)).toHaveText("You are not authorize to view this order"); //second index or last()

});
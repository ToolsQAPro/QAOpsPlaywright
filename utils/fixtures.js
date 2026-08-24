//Lecture - 74, 75

const base = require('@playwright/test');
const {APiUtils} = require('./APiUtils.js');
const {request} = require('@playwright/test');

const loginPayLoad = {userEmail: "helloindia@gmail.com", userPassword: "Learning@830$3mK2"};
const orderPayLoad = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};

exports.customtest = base.test.extend({
    authenticatedPage: async ({ browser }, use) => {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto("https://rahulshettyacademy.com/client");
        await page.locator('#userEmail').fill("helloindia@gmail.com");
        await page.locator('#userPassword').type("Learning@830$3mK2")
        await page.locator("[value='Login']").click();
        await page.waitForLoadState('networkidle');

        await use(page);
        //tear down for WEB
        await context.close();

    },

    createOrder : async({},use)=>
    {
    const apiContext = await request.newContext();
    const apiUtils = new APiUtils(apiContext,loginPayLoad);
    const response = await apiUtils.createOrder(orderPayLoad);
    await use(response);
    //tear downn for APIs
    await apiContext.dispose();

    },
//data driven test
    testDataForOrder : {
        productName : 'ADIDAS ORIGINAL'

    }

});





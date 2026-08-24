//this  is playwright package that required to import to support
//  test annotation
const { test, expect } = require('@playwright/test');
const { customtest } = require('../utils/test-base');

const { POManager } = require('../pageobjects/POManager');
const dataset = JSON.parse(JSON.stringify(require("../utils/placeorderTestData.json"))); //converted JSON -> String -> JS object

for (const data of dataset) //data set is an array, And data is a variable
{
     test(`@Web Client App login for ${data.productName}`, async ({ page }) => {
          const poManager = new POManager(page);
     //      // const username = "helloindia@gmail.com";
     //      // const password = "Learning@830$3mK2";
     //      // const productName = "ZARA COAT 3";

          const loginPage = poManager.getLoginPage();
          await loginPage.URL();
          await loginPage.validLogin(data.username, data.password);

          const dashboardPage = poManager.getDashboardPage()
          await dashboardPage.searchProductAddCart(data.productName);
          await dashboardPage.navigateToCart();

          const cartPage = poManager.getCartPage();
          await cartPage.verifyProductIsDisplayed(data.productName);
          await cartPage.Checkout();

          const ordersReviewPage = poManager.getOrdersReviewPage();
          await ordersReviewPage.searchCountryAndSelect("ind", "India");
          await ordersReviewPage.verifyEmailId(data.username);
          const orderId = await ordersReviewPage.submitAndGetOrdeId();
          console.log(orderId);

          await dashboardPage.navigateToOrders();
          const ordersHistoryPage = poManager.getOrdersHistoryPage();
          await ordersHistoryPage.searchOrderAndSelect(orderId);
          expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();


     });

     // customtest('m login', async ({ page, testDataForOrder }) => {
     //      const poManager = new POManager(page);
     //      // const username = "helloindia@gmail.com";
     //      // const password = "Learning@830$3mK2";
     //      // const productName = "ZARA COAT 3";

     //      const loginPage = poManager.getLoginPage();
     //      await loginPage.URL();
     //      await loginPage.validLogin(testDataForOrder.username, testDataForOrder.password);

     //      const dashboardPage = poManager.getDashboardPage()
     //      await dashboardPage.searchProductAddCart(testDataForOrder.productName);
     //      await dashboardPage.navigateToCart();

     //      const cartPage = poManager.getCartPage();
     //      await cartPage.verifyProductIsDisplayed(testDataForOrder.productName);
     //      await cartPage.Checkout();

     // });

}

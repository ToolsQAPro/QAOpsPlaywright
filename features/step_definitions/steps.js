const { When, Then, Given } = require('@cucumber/cucumber')
const { POManager } = require('../../pageobjects/POManager');
const { expect } = require('@playwright/test');
const playwright = require('@playwright/test');

Given('a login  to Ecommerce application with {string} and {string}', { timeout: 100 * 1000 }, async function (username, password) {
  // Write code here that turns the phrase above into concrete actions


  //      // const username = "helloindia@gmail.com";
  //      // const password = "Learning@830$3mK2";
  //      // const productName = "ZARA COAT 3";

  const loginPage = this.poManager.getLoginPage();
  await loginPage.URL();
  await loginPage.validLogin(username, password);

});

When('Add {string} to Cart', async function (productName) {
  // Write code here that turns the phrase above into concrete actions
  this.dashboardPage = this.poManager.getDashboardPage()
  await this.dashboardPage.searchProductAddCart(productName);
  await this.dashboardPage.navigateToCart();
});

Then('Verify {string} is displayed in the Cart', async function (productName) {
  // Write code here that turns the phrase above into concrete actions
  const cartPage = this.poManager.getCartPage();
  await cartPage.verifyProductIsDisplayed(productName);
  await cartPage.Checkout();
});

When('Enter valid details and Place the Order', async function () {
  // Write code here that turns the phrase above into concrete actions
  const ordersReviewPage = this.poManager.getOrdersReviewPage();
  await ordersReviewPage.searchCountryAndSelect("ind", "India");
  // await ordersReviewPage.verifyEmailId(data.username);
  this.orderId = await ordersReviewPage.submitAndGetOrdeId();
  console.log(this.orderId);
});

Then('Verify Order is present in the OrderHistory', async function () {
  // Write code here that turns the phrase above into concrete actions
  this.dashboardPage.navigateToOrders();
  const ordersHistoryPage = this.poManager.getOrdersHistoryPage();
  await ordersHistoryPage.searchOrderAndSelect(this.orderId);
  expect(this.orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
});

Given('a login  to Ecommerce2 application with {string} and {string}', async function (username, password) {
  const userName = this.page.locator('input#username');
  const passWord = this.page.locator("[name='password']");
  const signInBtn = this.page.locator('input#signInBtn');
  const cardTitles = this.page.locator(".card-body a");

  await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/")
  console.log(await this.page.title());

  await userName.fill(username);
  await passWord.fill(password)
  await signInBtn.click();
});

Then('Verify Error message is displayed', async function () {
  console.log(await this.page.locator("[style*='block']").textContent());
  await expect(this.page.locator("[style*='block']")).toContainText('Incorrect');
});



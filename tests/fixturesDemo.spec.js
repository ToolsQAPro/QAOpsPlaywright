//Lecture - 74, 75, 76

const { expect } = require('@playwright/test');
const { customtest} = require('../utils/fixtures.js');


customtest("Fixtures demo",async({ authenticatedPage,createOrder,testDataForOrder })=>
{
//login to application/create order & verify if order is created from History page.
await authenticatedPage.goto('https://rahulshettyacademy.com/client');
await authenticatedPage.locator("button[routerlink*='myorders']").click();
await authenticatedPage.locator("tbody").waitFor();
//order Id
await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();
console.log(testDataForOrder.productName);


});
const playwright = require('@playwright/test');
const { POManager } = require('../../pageobjects/POManager');
const { Before, After, Status, BeforeStep, AfterStep } = require('@cucumber/cucumber');

Before(async function () {

    const browser = await playwright.chromium.launch({ headless: false });

    const context = await browser.newContext();
    this.page = await context.newPage();
    this.poManager = new POManager(this.page);


});


BeforeStep(async function () {


});

AfterStep(async function ({ result }) {

    if (result.status === Status.FAILED) {

        await this.page.screenshot({ path: 'screenshotCucumber.png' });
    }
});

After(async function () {
    console.log("I am last to execute");
});
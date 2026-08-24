//this  is playwright package that required to import to support
//  test annotation
import {test, expect} from '@playwright/test';
import { TIMEOUT } from 'node:dns';
//lesson - 56

test('Playwright Special Locators', async ({page})=>
{
   await page.goto("https://rahulshettyacademy.com/angularpractice/");
   await page.getByLabel("Check me out if you Love IceCreams!").click();
   await page.getByLabel("Employed").check(); //click & check both work in case of checkbox/radio buttons/dropdown selection
   await page.getByLabel("Gender").selectOption("Female");

   await page.getByPlaceholder("Password").fill("abc123");
   await page.getByRole("button", {name: 'submit'}).click();
   await page.getByText("Success! The Form has been submitted successfully!.").isVisible(); //not using assertion

   // 5 seconds default timeout for expect assertions -- {timeout = 10000} --> Step level
   await expect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible({TIMEOUT: 10_000});//here using assertion

   await page.getByRole("link", {name: "Shop"}).click();
   await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();

});

// 30 seconds - test timeout error
test('Playwright Test Level Timeout', async ({page})=>
{
   test.setTimeout(60000); // only for this test applied 60 sec of time to complete the test case run
   const slowExpect = expect.configure({TIMEOUT : 9000});
   page.setDefaultTimeout(9000);
   //waitFor() --> locator to load
   //default test timeout ---> 30 sec
   //default expect or assertion timeout ---> 5 sec
   await page.goto("https://rahulshettyacademy.com/angularpractice/");
   await page.getByLabel("Check me out if you Love IceCreams!").click();
   await page.getByLabel("Employed").check(); //click & check both work in case of checkbox/radio buttons/dropdown selection
   await page.getByLabel("Gender").selectOption("Female");

   await page.getByPlaceholder("Password").fill("abc123");
   await page.getByRole("button", {name: 'submit'}).click();
   await page.getByText("Success! The Form has been submitted successfully!.").isVisible(); //not using assertion

   // 5 seconds default timeout for expect assertions -- {timeout = 10000} --> Step level & test level
   await slowExpect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible();//here using assertion

   //global level --> test level override 
   //step level --> test level override 
   await page.getByRole("link", {name: "Shop"}).click({timeout: 15000});
   await expect(page.locator(".my-4").first()).toHaveText("Shop");
   await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();

   //playwright inspector or codegen/debug tool using for debugging
   //  npx playwright test llc.spec.js --debug 
   // hyphen hyphen debug mode (debug flag)
   //https://trace.playwright.dev/. --> to get detailed steps as like report that is called trace
   // we learnt so far - playwright inspector, traces, reporting, record & play back
});
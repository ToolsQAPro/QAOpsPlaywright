//command - debug npm script into package.json file to debug the API steps, for thet press command+shift+p or shif+command+p

const {test,expect,request} = require('@playwright/test');
const {APiUtils} = require('../utils/APiUtils')
const loginPayLoad = {userEmail: "helloindia@gmail.com", userPassword: "Learning@830$3mK2"};
const orderPayLoad = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};


let response;
test.beforeAll( async()=>
{

    const apiContext = await request.newContext();
    const apiUtils = new APiUtils(apiContext,loginPayLoad);
    response = await apiUtils.createOrder(orderPayLoad);

});

//create order is success
test('@API Place the order', async ({page})=>
{
  
    page.addInitScript(value => {
        window.localStorage.setItem('token',value);
    }, response.token );

    //  const userName = page.locator('#userEmail');
    //  const passWord = page.locator('#userPassword');
    //  const signInBtn = page.locator("[value='Login']");
    //  await userName.fill("");
    //  await userName.fill("helloindia@gmail.com");
    //  await passWord.type("Learning@830$3mK2")
    //  await signInBtn.click();
    //  await page.waitForLoadState('networkidle');

    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");
    for(let i=0;i< await rows.count();++i)
    {
          const rowOrderId = await rows.nth(i).locator("th").textContent();
          if(response.orderId.includes(rowOrderId))
          {
               await rows.nth(i).locator("button").first().click();
               break;
          }
     }

     const orderIdDetails = await page.locator(".col-text").textContent();
    //  await page.pause();
     expect(response.orderId.includes(orderIdDetails)).toBeTruthy();


});

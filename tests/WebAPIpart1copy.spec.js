const {test,expect,request} = require('@playwright/test');
const loginPayLoad = {userEmail: "helloindia@gmail.com", userPassword: "Learning@830$3mK2"};
const orderPayLoad = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]}
let token;
let orderId;

test.beforeAll( async()=>
{

    const apiContext = await request.newContext();
    const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login", 
    {
        data:loginPayLoad
    }) //success status code 200,201,204
    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson = await loginResponse.json();
    token = loginResponseJson.token;
    console.log(token);

    //Test Case : Create & Verify created order in in history/ordered page from API
    const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order", 
        {
            data : orderPayLoad,
            headers : {
                            'Authorization' : token, 
                            'Content-Type'  : 'application/json'
                      },

        }
    )
    const orderResponseJson = await orderResponse.json();
    console.log(orderResponseJson);
    orderId = orderResponseJson.orders[0];

});

test.beforeEach( ()=>
{

});

//create order is success
test('Place the order', async ({page})=>
{

    page.addInitScript(value => {
        window.localStorage.setItem('token',value);
    }, token );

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
          if(orderId.includes(rowOrderId))
          {
               await rows.nth(i).locator("button").first().click();
               break;
          }
     }

     const orderIdDetails = await page.locator(".col-text").textContent();
    //  await page.pause();
     expect(orderId.includes(orderIdDetails)).toBeTruthy();


});

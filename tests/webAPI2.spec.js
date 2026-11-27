//login ui-->.json --> collect storage cookies
//test browser -->.json, cart, order, orderdetails, orderhistory
const { test, expect, request } = require("@playwright/test");
const loginPayLoad = {
  userEmail: process.env.TEST_LOGIN_USERNAME,
  userPassword: process.env.TEST_LOGIN_PASSWORD,
};
const orderPayLoad = {
  orders: [{ country: "India", productOrderedId: "67a8dde5c0d3e6622a297cc8" }],
};
const fakePayLoadOrders = { data: [], message: "No Orders" };

let response;
test.beforeAll(async () => {
  const apiContext = await request.newContext();
  const apiUtils = new APIUtils(apiContext, loginPayLoad);
  response = await apiUtils.createOrder(orderPayLoad);
});

//create order is success
test("@SP Place the order", async ({ page }) => {
  page.addInitScript((value) => {
    window.localStorage.setItem("token", value);
  }, response.token);
  await page.goto("https://rahulshettyacademy.com/client");

  await page.route(
    "https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
    async (route) => {
      const response = await page.request.fetch(route.request());
      let body = JSON.stringify(fakePayLoadOrders);
      route.fulfill({
        response,
        body,
      });
      //intercepting response -APi response-> { playwright fakeresponse}->browser->render data on front end
    },
  );

  await page.locator("button[routerlink*='myorders']").click();
  await page.waitForResponse(
    "https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
  );

  console.log(await page.locator(".mt-4").textContent());
});
/*
Intercpting response--API response --> { playwright fakeresponse}--->browser--> render data on from
await page.route(the requested api, async route=>
{
  const response = await page.request.fetch(route.request()) --> request is to intialise the api helps to connect to uit
  let body =JSON.stringify(fakePayloadOrders);
  route.fulfill(
  {
    response,
    body,
  })
}
*/

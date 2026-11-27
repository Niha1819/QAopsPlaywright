import { test, expect, request } from "@playwright/test";
const { APIUtils } = require("./Utils/APIUtils.js");

let orderId;
let token;
const loginPayload = {
  userEmail: process.env.TEST_LOGIN_USERNAME,
  userPassword: process.env.TEST_LOGIN_PASSWORD,
};
const orderPayload = {
  orders: [
    {
      country: "Indonesia",
      productOrderedId: "6960eac0c941646b7a8b3e68",
    },
  ],
};
test.beforeAll("api testing", async () => {
  const apiContext = await request.newContext();
  const apiUtils = new APIUtils(apiContext, loginPayload);
  apiUtils.createOrder(orderPayload);
});

test("Api test", async ({ page }) => {
  await page.addInitScript((value) => {
    window.localStorage.setItem("token", value);
  }, token);
  const apiUtil = new APIUtils(apiContext);
  await page.goto("https://rahulshettyacademy.com/client");
  await expect(page).toHaveTitle("Let's Shop");
  await page.locator("button[routerlink*='myorders']").click();

  const rows = page.locator("tbody tr");
  await rows.first().waitFor();

  const rowCount = await rows.count();
  for (let i = 0; i < rowCount; i++) {
    const row = rows.nth(i);
    const rowOrderId = await row.locator("th").textContent();

    if (rowOrderId.trim() === orderId) {
      await row.locator("button").first().click();
      break;
    }
  }

  await expect(page.locator(".col-text")).toHaveText(orderId);
});

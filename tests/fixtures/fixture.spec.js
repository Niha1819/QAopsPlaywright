const { APIUtils } = require("../Utils/APIUtils");

// Inside base.test.extend({ ... })

const base = require("@playwright/test");
const loginPayload = {
  userEmail: process.env.TEST_LOGIN_USERNAME,
  userPassword: process.env.TEST_LOGIN_PASSWORD,
};

exports.customtest = base.test.extend({
  authenticatedPage: async ({ page }, use) => {
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill(process.env.TEST_LOGIN_USERNAME);
    await page.locator("#userPassword").fill(process.env.TEST_LOGIN_PASSWORD);
    await page.locator("[value='Login']").click();
    await page.waitForLoadState("networkidle");
    await use(page);
  },
  createOrder: async ({ request }, use) => {
    const apiUtils = new APIUtils(request, loginPayload);
    const orderResponse = await apiUtils.createOrder(orderPayload);
    await use(orderResponse);
  },
});

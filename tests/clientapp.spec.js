const { test, expect } = require("@playwright/test");
const { PomObjectManager } = require("./POM/POManager");

test("client app", async ({ page }) => {
  //Page Objects
  const pomManager = new PomObjectManager(page);
  const username = process.env.TEST_LOGIN_USERNAME;
  const userPassword = process.env.TEST_LOGIN_PASSWORD;
  const loginPage = pomManager.getLoginPage();
  const productName = "Zara Coat 3";
  const dashboard = pomManager.getDashboard();
  const products = page.locator(".card-body");

  //login
  await loginPage.goTo();
  await loginPage.validLogin(username, userPassword);

  //Dashboard
  await expect(products.first()).toBeVisible();
  await dashboard.SearchProductAddCart();
  await dashboard.navigateToCart(productName);
  await expect(
    page.locator("h3").filter({ hasText: productName }),
  ).toBeVisible();
});

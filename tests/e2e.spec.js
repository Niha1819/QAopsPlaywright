import { test, expect } from "@playwright/test";

test("E2E testing for the given website", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  const userName = await page.locator("#userEmail");
  const password = await page.locator("#userPassword");
  const loginBtn = await page.locator("#login");
  //login
  await userName.fill(process.env.TEST_LOGIN_USERNAME);
  await password.fill(process.env.TEST_LOGIN_PASSWORD);
  await loginBtn.click();

  //after login- checking the title
  await expect(page).toHaveTitle("Let's Shop");
  await page.waitForLoadState("networkidle");
  const titles = await page.locator(".card-body b").allTextContents();
  console.log(titles);
  const products = await page.locator(".card-body");

  // Step 6: Locate product names
  //const productCards = page.locator(".card-body b").allTextContents();
  const productName = "ZARA COAT 3";
  const count = await products.count();

  for (let i = 0; i < count; ++i) {
    if ((await products.nth(i).locator("b").textContent()) == productName) {
      await products.nth(i).locator("text=  Add To Cart").click();
      break;
    }
  }
  await page.locator("[routerlink*='/cart']").click();
  await page.locator("text = Checkout").click();
  const countryInput = page.getByPlaceholder("Select Country");
  await countryInput.pressSequentially("Ind");

  await page
    .locator(".ta-results")
    .getByRole("button", { name: country, exact: true })
    .click();

  await expect(countryInput).toHaveValue(country);
});

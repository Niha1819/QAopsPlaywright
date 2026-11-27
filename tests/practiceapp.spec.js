import { test, expect } from "@playwright/test";

test("practice app", async ({ page }) => {
  //Step 1: create a fresh Browser

  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

  // Step 2: Define locators
  const userName = page.locator("#userEmail");
  const password = page.locator("#userPassword");
  const loginBtn = page.locator("#login");

  // Step 3: Enter credentials
  await userName.fill(process.env.TEST_LOGIN_USERNAME);
  await password.fill(process.env.TEST_LOGIN_PASSWORD);

  // Step 4: Click login
  await loginBtn.click();

  // Step 5: Verify title
  await expect(page).toHaveTitle("Let's Shop");

  // Step 6: Locate product names
  const productCards = page.locator(".card-body b");
  await productCards.first().waitFor({ state: "visible" });
  // // // Step 7: Wait for products
  // await expect(productCards.first()).toBeVisible();
  // await page.waitForLoadState("networkidle");--flacky test

  // // Step 8: Get all product names
  const productNames = await productCards.allTextContents();
  console.log("All Products:", productNames);

  // // Step 9: Get first product name
  const firstProduct = await productCards.first().textContent();
  console.log("First Product:", firstProduct);
});

test("UI controller test", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  const userName = page.locator("#username");
  const password = page.locator("#password");
  const signInBtn = page.locator("#signInBtn");
  const cardTitles = page.locator(".card-body a");

  // Step 5: Enter login credentials
  await userName.fill(process.env.TEST_LOGIN_USERNAME);
  await password.fill(process.env.TEST_LOGIN_PASSWORD);
  await page.locator("select.form-control").selectOption("consult");
  await expect(page.locator(".radiotextsty").last()).toBeChecked();
  // Step 6: Click sign int
  await signInBtn.click();
});

test("child window handling", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  //scope of this is not there it will only handle single page
  const documentLink = page.locator('a[href*="documents-request"]');

  const [Page2] = await Promise.all([
    context.waitForEvent("page"),
    documentLink.click(),
  ]);
  const text = await Page2.locator(".red").textContent();
  console.log(text);
});

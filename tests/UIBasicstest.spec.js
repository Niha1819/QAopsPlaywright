const { test, expect } = require("@playwright/test");

test("browser context fixture", async ({ browser }) => {
  // Step 1: Create fresh browser context
  const context = await browser.newContext();

  // Step 2: Create new page
  const page = await context.newPage();

  // Step 3: Navigate to website
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

  // Step 4: Define locators
  const userName = page.locator("#username");
  const password = page.locator("#password");
  const signInBtn = page.locator("#signInBtn");
  const cardTitles = page.locator(".card-body a");

  // Step 5: Enter login credentials
  await userName.fill(process.env.TEST_LOGIN_USERNAME);
  await password.fill(process.env.TEST_LOGIN_PASSWORD);

  // Step 6: Click sign in
  await signInBtn.click();
  const allTitles = await cardTitles.allTextContents();
  console.log(allTitles);
});

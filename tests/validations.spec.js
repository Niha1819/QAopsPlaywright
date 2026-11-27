import { test, expect, request } from "@playwright/test";

test("screeshot visual representation", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  await expect(page.locator("#displayed-text")).toBeVisible();
  await page
    .locator("#displayed-text")
    .screenshot({ path: "partialScreenshot.png" });
  await page.locator("#hide-textbox").click();
  await page.screenshot({ path: "screenshot.png" });
  await expect(page.locator("#displayed-text")).toBeHidden();
});

//Screenshot--store---screenshot
test("visual testing", async ({ page }) => {
  await page.goto("https://flightaware.com/");
  expect(await page.screenshot()).toMatchSnapshot("landingpage.png");
});

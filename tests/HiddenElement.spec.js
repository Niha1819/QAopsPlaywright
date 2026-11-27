import { test, expect } from "@playwright/test";

test("Handling of dialogbox", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

  const textbox = page.locator("#displayed-text");
  await expect(textbox).toBeVisible();
  await page.locator("#hide-textbox").click();
  await expect(textbox).toBeHidden();

  page.once("dialog", (dialog) => dialog.accept());
  await page.locator("#confirmbtn").click();
  await page.locator("#mousehover").hover();
  const framepage = await page.frameLocator("#courses-iframe");
  framepage.locator("li a[href*='lifetime-access':Visible]").click();
  const textCheck = framepage.locator(".text h2").textContent();
  textCheck.split(" ")[1];
});

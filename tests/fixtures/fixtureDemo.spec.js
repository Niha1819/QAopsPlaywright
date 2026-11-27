import { test, expect, request } from "@playwright/test";
const { customtest } = require("./fixture.spec");

customtest("fixtures Demo", async ({ authenticatedPage, createOrder }) => {
  await authenticatedPage.goto("https://rahulshettyacademy.com/client");
  await authenticatedPage.locator("button[routerLink*='myorders']").click();
  await authenticatedPage.locator("tbody").waitfor();
  await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();
  // login to application and verify and create the order
});

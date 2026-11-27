// @ts-check
import { defineConfig, devices } from "@playwright/test";

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = {
  testDir: "./tests",

  testMatch: "**/*.spec.js",
  testIgnore: "**/fixtures/fixture.spec.js",
  timeout: 40 * 1000,
  //retries-most test fail and when we rerun the test it may pass sometime
  //playwright rerun the all the flaky tests by give one property --over all project
  retries: 1,

  // Assertion timeout
  expect: {
    timeout: 40 * 1000,
  },

  // Generate HTML report
  reporter: "html",

  use: {
    // Browser
    browserName: "webkit",
    screenshot: "on",
    trace: "on",

    // Show browser during execution
    headless: false,
  },
};

module.exports = config;

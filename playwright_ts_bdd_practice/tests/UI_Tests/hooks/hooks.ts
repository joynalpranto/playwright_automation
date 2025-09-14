import { chromium, firefox, Browser, Page } from "@playwright/test";
import { createBdd } from "playwright-bdd";

const { Before, After, BeforeAll, AfterAll } = createBdd();

let browser: Browser;
let page: Page;

// 🔹 Runs once before all scenarios
BeforeAll(async () => {
  console.log("=== BeforeAll: Launching browser ===");
  browser = await chromium.launch({ headless: false }); // You can switch to firefox if needed
});

// 🔹 Runs before each scenario
Before(async function () {
  console.log("=== Before: Creating a new page ===");
  const context = await browser.newContext();
  page = await context.newPage();
//   this.page = page; // important: attach to Cucumber World
  await page.goto("https://stage.toffeelive.com/en/");
});

// 🔹 Runs after each scenario
After(async function () {
  console.log("=== After: Closing page ===");
  if (page) await page.close();
});

// 🔹 Runs once after all scenarios
AfterAll(async () => {
  console.log("=== AfterAll: Closing browser ===");
  if (browser) await browser.close();
});
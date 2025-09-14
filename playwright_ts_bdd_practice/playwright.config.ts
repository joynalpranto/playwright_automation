import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';
import dotenv from 'dotenv';
/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
dotenv.config({
  path: process.env.ENV_NAME ? `./env/.env.${process.env.ENV_NAME}` : `./env/.env.stage`
})

const testDir = defineBddConfig({
  features: 'tests/UI_Tests/features/**.feature',
  steps: ['tests/UI_Tests/steps/**.steps.ts',
    'tests/UI_Tests/fixtures/fixtures.ts', 'tests/UI_Tests/hooks/hooks.ts'],
});

export default defineConfig({
  testDir,
  /* Run tests in files in parallel */
  fullyParallel: false,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  timeout: 60000,
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'Google Chrome',
      use: { ...devices['Desktop Chrome'],
       
        channel: 'chrome',
         launchOptions: {
      ignoreDefaultArgs: ['--disable-component-update'],headless:false },},},

    //   name: 'Mozzila Firefox',
    //   use: { ...devices['Desktop Firefox'] ,
    //     channel:'firefox',
    //      launchOptions: {
    //   ignoreDefaultArgs: ['--disable-component-update'], headless: false,
    // },
    //   },
    // },
  //    {
  //     name: 'firefox-system',
  //     use: {
  //       ...devices['Desktop Firefox'],
  //       headless: false,
  //       browserName: 'firefox',
  //       launchOptions: {
  //         executablePath: 'C:\\Program Files\\Mozilla Firefox\\firefox.exe', // system-installed Firefox
  //         args: ['--disable-component-update'],
  //       },
  //     },
  //   },
   ],
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  // ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});

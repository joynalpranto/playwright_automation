import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import {test} from '../fixtures/fixtures.ts';
import { log } from 'console';


const { Given, When, Then } = createBdd(test);


Given('the user is on the login page', async ({loginPage}) => {

  // await loginPage.goto();
});

When('the user enters valid credentials', async ({loginPage,page}) => {
  //await loginPage.login(process.env.MSISDN || '01629111902', process.env.OTP || '123456');
  // await loginPage.goto();
    await loginPage.login(process.env.MSISDN || '01629111902', process.env.OTP || '123456');
    await loginPage.profileIcon.click();
    await expect(loginPage.signOutText).toHaveText("Sign out from TOFFEE");
    console.log(loginPage.signOutText);

  
});

When('clicks the login button', async ({loginPage}) => {
//  console.log('User clicks the login button');
// await page.getByRole('button',{name:'submit otp'}).click();
});

Then('the user should be redirected to the dashboard', async ({}) => {
console.log('User is redirected to the dashboard');
});
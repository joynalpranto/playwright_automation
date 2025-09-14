import { createBdd } from "playwright-bdd";

const {Given, When, Then}=createBdd();

When('the user clicks on the {string} link', async ({}, arg: string) => {
  // Step: When the user clicks on the "Forgot Password" link
  // From: tests\UI_Tests\features\reset_password.feature:5:5
});

When('the user enters their registered email address', async ({}) => {
  // Step: And the user enters their registered email address
  // From: tests\UI_Tests\features\reset_password.feature:6:5
});

When('the user submits the reset password request', async ({}) => {
  // Step: And the user submits the reset password request
  // From: tests\UI_Tests\features\reset_password.feature:7:5
});

Then('a password reset email should be sent to the user\'s email address', async ({}) => {
  // Step: Then a password reset email should be sent to the user's email address
  // From: tests\UI_Tests\features\reset_password.feature:8:5
});

When('the user opens the password reset email', async ({}) => {
  // Step: When the user opens the password reset email
  // From: tests\UI_Tests\features\reset_password.feature:9:5
});

When('the user clicks on the reset link in the email', async ({}) => {
  // Step: And the user clicks on the reset link in the email
  // From: tests\UI_Tests\features\reset_password.feature:10:5
});

Then('the user should be redirected to the password reset page', async ({}) => {
  // Step: Then the user should be redirected to the password reset page
  // From: tests\UI_Tests\features\reset_password.feature:11:5
});

When('the user enters a new password and confirms it', async ({}) => {
  // Step: When the user enters a new password and confirms it
  // From: tests\UI_Tests\features\reset_password.feature:12:5
});

When('the user submits the new password', async ({}) => {
  // Step: And the user submits the new password
  // From: tests\UI_Tests\features\reset_password.feature:13:5
});

Then('the user\'s password should be successfully updated', async ({}) => {
  // Step: Then the user's password should be successfully updated
  // From: tests\UI_Tests\features\reset_password.feature:14:5
});

Then('the user should be able to log in with the new password', async ({}) => {
  // Step: And the user should be able to log in with the new password
  // From: tests\UI_Tests\features\reset_password.feature:15:5
});
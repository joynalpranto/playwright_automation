// Generated from: tests\UI_Tests\features\reset_password.feature
import { test } from "../../../../tests/UI_Tests/fixtures/fixtures.ts";

test.describe('Reset Password', () => {

  test('Verify reset password functionality', async ({ Given, When, Then, And, loginPage }) => { 
    await Given('the user is on the login page', null, { loginPage }); 
    await When('the user clicks on the "Forgot Password" link'); 
    await And('the user enters their registered email address'); 
    await And('the user submits the reset password request'); 
    await Then('a password reset email should be sent to the user\'s email address'); 
    await When('the user opens the password reset email'); 
    await And('the user clicks on the reset link in the email'); 
    await Then('the user should be redirected to the password reset page'); 
    await When('the user enters a new password and confirms it'); 
    await And('the user submits the new password'); 
    await Then('the user\'s password should be successfully updated'); 
    await And('the user should be able to log in with the new password'); 
  });

});

// == technical section ==

test.beforeAll('BeforeAll Hooks', ({ $runBeforeAllHooks }) => $runBeforeAllHooks(test, {  }, bddFileData));
test.afterAll('AfterAll Hooks', ({ $registerAfterAllHooks }) => $registerAfterAllHooks(test, {  }, bddFileData));
test.beforeEach('BeforeEach Hooks', ({ $runScenarioHooks }) => $runScenarioHooks('before', {  }));
test.afterEach('AfterEach Hooks', ({ $runScenarioHooks }) => $runScenarioHooks('after', {  }));

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\UI_Tests\\features\\reset_password.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":3,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given the user is on the login page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When the user clicks on the \"Forgot Password\" link","stepMatchArguments":[{"group":{"start":23,"value":"\"Forgot Password\"","children":[{"start":24,"value":"Forgot Password","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And the user enters their registered email address","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And the user submits the reset password request","stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then a password reset email should be sent to the user's email address","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When the user opens the password reset email","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"And the user clicks on the reset link in the email","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":11,"keywordType":"Outcome","textWithKeyword":"Then the user should be redirected to the password reset page","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When the user enters a new password and confirms it","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"And the user submits the new password","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Then the user's password should be successfully updated","stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"And the user should be able to log in with the new password","stepMatchArguments":[]}]},
]; // bdd-data-end
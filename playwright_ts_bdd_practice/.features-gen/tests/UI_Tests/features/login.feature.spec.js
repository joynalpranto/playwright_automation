// Generated from: tests\UI_Tests\features\login.feature
import { test } from "../../../../tests/UI_Tests/fixtures/fixtures.ts";

test.describe.only('Verify Login Functionality', () => {

  test.only('Successful login with valid credentials', { tag: ['@only'] }, async ({ Given, When, Then, And, loginPage, page }) => { 
    await Given('the user is on the login page', null, { loginPage }); 
    await When('the user enters valid credentials', null, { loginPage, page }); 
    await And('clicks the login button', null, { loginPage }); 
    await Then('the user should be redirected to the dashboard'); 
  });

  test('Unsuccessful login with invalid credentials', { tag: ['@only'] }, async ({ Given, When, loginPage }) => { 
    await Given('the user is on the login page', null, { loginPage }); 
    await When('the user enters invalid credentials'); 
  });

});

// == technical section ==

test.beforeAll('BeforeAll Hooks', ({ $runBeforeAllHooks }) => $runBeforeAllHooks(test, {  }, bddFileData));
test.afterAll('AfterAll Hooks', ({ $registerAfterAllHooks }) => $registerAfterAllHooks(test, {  }, bddFileData));
test.beforeEach('BeforeEach Hooks', ({ $runScenarioHooks }) => $runScenarioHooks('before', {  }));
test.afterEach('AfterEach Hooks', ({ $runScenarioHooks }) => $runScenarioHooks('after', {  }));

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\UI_Tests\\features\\login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":4,"tags":["@only"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given the user is on the login page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When the user enters valid credentials","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And clicks the login button","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then the user should be redirected to the dashboard","stepMatchArguments":[]}]},
  {"pwTestLine":13,"pickleLine":10,"tags":["@only"],"steps":[{"pwStepLine":14,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given the user is on the login page","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When the user enters invalid credentials","stepMatchArguments":[]}]},
]; // bdd-data-end
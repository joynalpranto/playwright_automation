// Generated from: tests\UI_Tests\features\content_playback.feature
import { test } from "../../../../tests/UI_Tests/fixtures/fixtures.ts";

test.describe('Content Playback Module', () => {

  test('Verify content playback functionality', async ({ Given, When, Then, And, content_playbackPage, loginPage, page }) => { 
    await Given('the user is on the content playback page', null, { loginPage }); 
    await When('the user selects a video to play', null, { content_playbackPage }); 
    await Then('the video should start playing without errors', null, { content_playbackPage, page }); 
    await And('the playback controls should be functional'); 
    await And('the user should be able to pause, play, and seek within the video'); 
    await And('the video should display in full screen mode when selected'); 
  });

});

// == technical section ==

test.beforeAll('BeforeAll Hooks', ({ $runBeforeAllHooks }) => $runBeforeAllHooks(test, {  }, bddFileData));
test.afterAll('AfterAll Hooks', ({ $registerAfterAllHooks }) => $registerAfterAllHooks(test, {  }, bddFileData));
test.beforeEach('BeforeEach Hooks', ({ $runScenarioHooks }) => $runScenarioHooks('before', {  }));
test.afterEach('AfterEach Hooks', ({ $runScenarioHooks }) => $runScenarioHooks('after', {  }));

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\UI_Tests\\features\\content_playback.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":3,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given the user is on the content playback page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When the user selects a video to play","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Outcome","textWithKeyword":"Then the video should start playing without errors","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"And the playback controls should be functional","stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"And the user should be able to pause, play, and seek within the video","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"And the video should display in full screen mode when selected","stepMatchArguments":[]}]},
]; // bdd-data-end
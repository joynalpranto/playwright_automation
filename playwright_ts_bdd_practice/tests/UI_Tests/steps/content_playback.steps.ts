import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import {test} from '../fixtures/fixtures.ts';

const { Given, When, Then } = createBdd(test);

Given('the user is on the content playback page', async ({loginPage}) => {
  console.log('User is on the content playback page');
  await loginPage.goto();
    
});

When('the user selects a video to play', async ({content_playbackPage}) => {
  await content_playbackPage.clickOnContent();
});

Then('the video should start playing without errors', async ({content_playbackPage,page}) => {
 
  await page.waitForTimeout(20000);
  
  await content_playbackPage.isVideoPlaying();
  await expect(content_playbackPage.playButton).toBeVisible();
});

Then('the playback controls should be functional', async ({}) => {
  // Step: And the playback controls should be functional
  // From: tests\UI_Tests\features\content_playback.feature:7:5
});

Then('the user should be able to pause, play, and seek within the video', async ({}) => {
  // Step: And the user should be able to pause, play, and seek within the video
  // From: tests\UI_Tests\features\content_playback.feature:8:5
});

Then('the video should display in full screen mode when selected', async ({}) => {
  // Step: And the video should display in full screen mode when selected
  // From: tests\UI_Tests\features\content_playback.feature:9:5
});

When('the user enters invalid credentials', async ({}) => {
  // Step: When the user enters invalid credentials
  // From: tests\UI_Tests\features\login.feature:11:5
  console.log("Invalid credentials entered");
});
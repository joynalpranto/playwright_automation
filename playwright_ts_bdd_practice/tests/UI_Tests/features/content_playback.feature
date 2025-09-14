Feature: Content Playback Module

Scenario: Verify content playback functionality
    Given the user is on the content playback page
    When the user selects a video to play
    Then the video should start playing without errors
    And the playback controls should be functional
    And the user should be able to pause, play, and seek within the video
    And the video should display in full screen mode when selected
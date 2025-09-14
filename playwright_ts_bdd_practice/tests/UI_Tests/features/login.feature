@only
Feature: Verify Login Functionality
@only
  Scenario: Successful login with valid credentials
    Given the user is on the login page
    When the user enters valid credentials
    And clicks the login button
    Then the user should be redirected to the dashboard

    Scenario: Unsuccessful login with invalid credentials
    Given the user is on the login page 
    When the user enters invalid credentials
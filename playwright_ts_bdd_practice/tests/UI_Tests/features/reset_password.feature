Feature: Reset Password

Scenario: Verify reset password functionality
    Given the user is on the login page
    When the user clicks on the "Forgot Password" link
    And the user enters their registered email address
    And the user submits the reset password request
    Then a password reset email should be sent to the user's email address
    When the user opens the password reset email
    And the user clicks on the reset link in the email
    Then the user should be redirected to the password reset page
    When the user enters a new password and confirms it
    And the user submits the new password
    Then the user's password should be successfully updated
    And the user should be able to log in with the new password
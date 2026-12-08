@login
Feature: Sign in
  As a new customer
  I want to sign in securely
  So that I can start my onboarding

  Background:
    Given I am on the sign-in page

  @smoke
  Scenario: Successful sign-in takes the user to onboarding
    When I sign in with "demo@example.com" and "Passw0rd!"
    Then I should see onboarding step 1 of 3

  Scenario Outline: Sign-in errors are shown for bad credentials
    When I sign in with "<email>" and "<password>"
    Then I should see the sign-in error "<message>"
    And I should stay on the sign-in page

    Examples:
      | email              | password   | message                                   |
      | demo@example.com   | wrongpass1 | Invalid email or password.                |
      | nobody@example.com | Passw0rd!  | Invalid email or password.                |
      |                    |            | Email and password are required.          |
      | locked@example.com | Passw0rd!  | Your account is locked. Contact support.  |

  Scenario: Gmail address is not accepted for sign-in
    When I sign in with "demo@gmail.com" and "Passw0rd!"
    Then I should see the sign-in error "Invalid email or password."
    And I should stay on the sign-in page

  Scenario: Onboarding cannot be opened without signing in
    When I open the onboarding page directly
    Then I should stay on the sign-in page

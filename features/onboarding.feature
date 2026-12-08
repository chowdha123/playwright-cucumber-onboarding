@onboarding
Feature: Self-onboarding
  As a signed-in customer
  I want to complete onboarding step by step
  So that my account is set up correctly

  Background:
    Given I am signed in as "demo@example.com"

  @smoke
  Scenario: Complete onboarding end to end
    When I enter my account details:
      | email                | password    |
      | abid.test@example.com | Onboard123 |
    And I continue
    Then I should see onboarding step 2 of 3
    When I enter my personal details:
      | firstName | lastName  | phone      | state      |
      | Abid      | Chowdhury | 6095551234 | New Jersey |
    And I continue
    Then I should see onboarding step 3 of 3
    And the review page should show:
      | field | value                 |
      | email | abid.test@example.com |
      | name  | Abid Chowdhury        |
      | phone | (609) 555-1234        |
      | state | New Jersey            |
    When I click "Submit"
    Then I should see the message "Welcome, Abid!"

  Scenario Outline: Account step validates each field
    When I enter account email "<email>", password "<password>" and confirmation "<confirm>"
    And I continue
    Then the "<field>" field should show the error "<message>"
    And I should see onboarding step 1 of 3

    Examples:
      | email             | password   | confirm    | field            | message                                                     |
      |                   | Onboard123 | Onboard123 | Work email       | Email is required.                                          |
      | not-an-email      | Onboard123 | Onboard123 | Work email       | Enter a valid email address.                                |
      | new@example.com   | short1     | short1     | Password         | Password must be at least 8 characters and include a number. |
      | new@example.com   | NoNumbers  | NoNumbers  | Password         | Password must be at least 8 characters and include a number. |
      | new@example.com   | Onboard123 | Different1 | Confirm password | Passwords do not match.                                     |

  Scenario Outline: Personal details step validates required fields
    Given I have completed the account step
    When I enter my personal details:
      | firstName   | lastName   | phone   | state   |
      | <firstName> | <lastName> | <phone> | <state> |
    And I continue
    Then the "<field>" field should show the error "<message>"
    And I should see onboarding step 2 of 3

    Examples:
      | firstName | lastName  | phone      | state      | field        | message                       |
      |           | Chowdhury | 6095551234 | New Jersey | First name   | First name is required.       |
      | Abid      |           | 6095551234 | New Jersey | Last name    | Last name is required.        |
      | Abid      | Chowdhury | 12345      | New Jersey | Phone number | Enter a 10-digit phone number. |
      | Abid      | Chowdhury | 6095551234 |            | State        | Select a state.               |

  Scenario: Going back keeps previously entered details
    Given I have completed the account step
    When I enter my personal details:
      | firstName | lastName  | phone      | state        |
      | Abid      | Chowdhury | 6095551234 | Pennsylvania |
    And I continue
    And I click "Edit details"
    Then I should see onboarding step 2 of 3
    And the "First name" field should contain "Abid"
    And the "State" field should contain "PA"

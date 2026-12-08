const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('playwright/test');
const { FIELD_IDS } = require('../../pages/OnboardingPage');

const VALID_ACCOUNT = { email: 'abid.test@example.com', password: 'Onboard123' };

Given('I have completed the account step', async function () {
  await this.onboardingPage.fillAccount(VALID_ACCOUNT);
  await this.onboardingPage.clickContinue();
  await expect(this.onboardingPage.stepIndicator).toHaveText('Step 2 of 3');
});

// Data table with one row: | email | password |
When('I enter my account details:', async function (dataTable) {
  const [row] = dataTable.hashes();
  await this.onboardingPage.fillAccount(row);
});

When('I enter account email {string}, password {string} and confirmation {string}',
  async function (email, password, confirmPassword) {
    await this.onboardingPage.fillAccount({ email, password, confirmPassword });
  });

// Data table with one row: | firstName | lastName | phone | state |
When('I enter my personal details:', async function (dataTable) {
  const [row] = dataTable.hashes();
  await this.onboardingPage.fillDetails(row);
});

When('I continue', async function () {
  await this.onboardingPage.clickContinue();
});

When('I click {string}', async function (buttonName) {
  await this.onboardingPage.clickButton(buttonName);
});

Then('I should see onboarding step {int} of {int}', async function (step, total) {
  await expect(this.onboardingPage.stepIndicator).toHaveText(`Step ${step} of ${total}`);
});

Then('the {string} field should show the error {string}', async function (fieldName, message) {
  const fieldId = FIELD_IDS[fieldName];
  await expect(this.onboardingPage.fieldError(fieldId)).toHaveText(message);
  await expect(this.page.locator(`#${fieldId}`)).toHaveAttribute('aria-invalid', 'true');
});

Then('the {string} field should contain {string}', async function (fieldName, value) {
  await expect(this.page.locator(`#${FIELD_IDS[fieldName]}`)).toHaveValue(value);
});

// Data table: | field | value |
Then('the review page should show:', async function (dataTable) {
  for (const { field, value } of dataTable.hashes()) {
    await expect(this.onboardingPage.reviewValue(field)).toHaveText(value);
  }
});

Then('I should see the message {string}', async function (message) {
  await expect(this.onboardingPage.welcomeMessage).toHaveText(message);
});

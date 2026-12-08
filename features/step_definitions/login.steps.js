const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('playwright/test');

Given('I am on the sign-in page', async function () {
  await this.loginPage.open();
});

Given('I am signed in as {string}', async function (email) {
  await this.loginPage.open();
  await this.loginPage.signIn(email, 'Passw0rd!');
  await expect(this.page).toHaveURL(/onboarding\.html/);
});

When('I sign in with {string} and {string}', async function (email, password) {
  await this.loginPage.signIn(email, password);
});

When('I open the onboarding page directly', async function () {
  await this.page.goto(`${this.baseUrl}/onboarding.html`);
});

Then('I should see the sign-in error {string}', async function (message) {
  await expect(this.loginPage.errorMessage).toHaveText(message);
});

Then('I should stay on the sign-in page', async function () {
  await expect(this.page).toHaveURL(/index\.html/);
  await expect(this.loginPage.signInButton).toBeVisible();
});

// Page object for the 3-step onboarding flow:
// Account -> Personal details -> Review -> Done.
class OnboardingPage {
  constructor(page) {
    this.page = page;
    this.stepIndicator = page.locator('.progress');

    // Step 1: Account
    this.email = page.getByLabel('Work email');
    this.password = page.getByLabel('Password', { exact: true });
    this.confirmPassword = page.getByLabel('Confirm password');

    // Step 2: Personal details
    this.firstName = page.getByLabel('First name');
    this.lastName = page.getByLabel('Last name');
    this.phone = page.getByLabel('Phone number');
    this.state = page.getByLabel('State');

    // Done
    this.welcomeMessage = page.locator('#welcome-message');
  }

  // Each step has its own visible "Continue" button, so scope it to the visible section.
  continueButton() {
    return this.page.locator('section:visible').getByRole('button', { name: 'Continue' });
  }

  async fillAccount({ email, password, confirmPassword }) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.confirmPassword.fill(confirmPassword ?? password);
  }

  async fillDetails({ firstName, lastName, phone, state }) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.phone.fill(phone);
    if (state) await this.state.selectOption({ label: state });
  }

  async clickContinue() {
    await this.continueButton().click();
  }

  async clickButton(name) {
    await this.page.locator('section:visible').getByRole('button', { name }).click();
  }

  // Error messages sit directly under each field, e.g. #email-error.
  fieldError(fieldId) {
    return this.page.locator(`#${fieldId}-error`);
  }

  reviewValue(field) {
    return this.page.locator(`#review-${field}`);
  }
}

// Maps field names used in feature files to element ids in the app.
const FIELD_IDS = {
  'Work email': 'email',
  'Password': 'password',
  'Confirm password': 'confirm-password',
  'First name': 'first-name',
  'Last name': 'last-name',
  'Phone number': 'phone',
  'State': 'state'
};

module.exports = { OnboardingPage, FIELD_IDS };

// Custom World: each scenario gets its own browser context and page,
// so scenarios never share cookies, storage or state.
const { setWorldConstructor, World } = require('@cucumber/cucumber');
const { LoginPage } = require('../../pages/LoginPage');
const { OnboardingPage } = require('../../pages/OnboardingPage');

class OnboardingWorld extends World {
  constructor(options) {
    super(options);
    // Each parallel worker serves the app on its own port (4173, 4174, ...).
    const port = 4173 + Number(process.env.CUCUMBER_WORKER_ID || 0);
    this.baseUrl = process.env.BASE_URL || `http://localhost:${port}`;
  }

  async openPage(browser) {
    this.context = await browser.newContext();
    this.page = await this.context.newPage();
    this.loginPage = new LoginPage(this.page, this.baseUrl);
    this.onboardingPage = new OnboardingPage(this.page);
  }

  async closePage() {
    await this.context?.close();
  }
}

setWorldConstructor(OnboardingWorld);

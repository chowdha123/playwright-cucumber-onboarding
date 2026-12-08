const { BeforeAll, AfterAll, Before, After, Status, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium, firefox, webkit } = require('playwright');
const { startServer } = require('./server');

setDefaultTimeout(30 * 1000);

const BROWSERS = { chromium, firefox, webkit };
let browser;
let server;

BeforeAll(async function () {
  // Serve the demo app locally unless BASE_URL points somewhere else.
  if (!process.env.BASE_URL) server = await startServer(4173 + Number(process.env.CUCUMBER_WORKER_ID || 0));

  const browserName = process.env.BROWSER || 'chromium';
  browser = await BROWSERS[browserName].launch({ headless: process.env.HEADED !== 'true' });
});

Before(async function () {
  await this.openPage(browser);
});

After(async function (scenario) {
  // Attach a screenshot to the report when a scenario fails, to speed up triage.
  if (scenario.result?.status === Status.FAILED && this.page) {
    const screenshot = await this.page.screenshot({ fullPage: true });
    this.attach(screenshot, 'image/png');
  }
  await this.closePage();
});

AfterAll(async function () {
  await browser?.close();
  if (server) await new Promise((resolve) => server.close(resolve));
});

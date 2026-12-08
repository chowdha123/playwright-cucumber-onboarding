# Playwright + Cucumber: Onboarding UI Automation

UI test automation for a multi-step customer onboarding flow, written in **JavaScript** with **Playwright** and **Cucumber (BDD)**.

The repo includes a small demo app (sign-in plus a 3-step onboarding wizard), so the tests run anywhere with no outside website.

## What's covered

| Area | Scenarios |
|---|---|
| Sign-in | Successful sign-in; wrong password; unknown user; empty fields; locked account; blocking direct access to onboarding without signing in |
| Onboarding, end to end | Account → personal details → review → submit → welcome message |
| Field validation | Email required / format; password length and number rule; password confirmation match; first name, last name, 10-digit phone, state |
| Navigation | Back / "Edit details" keeps previously entered values; step indicator ("Step 2 of 3") updates correctly |

17 scenarios, 89 steps. Scenario Outlines with Examples tables drive the validation cases.

## Project structure

```
app/                      Demo app under test (sign-in + onboarding wizard)
features/
  login.feature           Gherkin scenarios for sign-in
  onboarding.feature      Gherkin scenarios for the onboarding flow
  step_definitions/       Step definitions that connect Gherkin steps to Playwright code
  support/
    world.js              Custom World: fresh browser context + page objects per scenario
    hooks.js              Launch browser, start the demo server, screenshot on failure
    server.js             Tiny static server for the demo app
pages/
  LoginPage.js            Page object for sign-in
  OnboardingPage.js       Page object for the onboarding wizard
cucumber.js               Cucumber config (paths, HTML report, parallel workers)
```

## Run it

Requires Node.js 18+.

```bash
npm install
npx playwright install chromium   # one-time browser download
npm test                          # all scenarios, 2 parallel workers
npm run test:smoke                # only @smoke scenarios
npm run test:headed               # watch the browser while tests run
npm run test:firefox              # same tests in Firefox (run: npx playwright install firefox)
```

An HTML report is written to `reports/cucumber-report.html`. Failed scenarios include a full-page screenshot.

To run against a deployed environment instead of the local demo app:

```bash
BASE_URL=https://your-test-env.example.com npm test
```

## Design choices

- **Page Object Model:** locators and actions live in `pages/`, so step definitions read like the business scenario, and a UI change is fixed in one place.
- **Accessible locators:** `getByLabel` and `getByRole` instead of brittle CSS paths. They match how users see the page and survive layout changes.
- **Web-first assertions:** `expect(locator).toHaveText(...)` retries automatically until the UI settles, which avoids hard-coded waits and flaky tests.
- **Isolation:** every scenario gets a new browser context, so no cookies or session data leak between tests, and scenarios can run in parallel.
- **Data-driven validation:** Scenario Outlines cover each validation rule with one row per case, so new cases are a one-line change.
- **Faster triage:** screenshots are attached to failed scenarios in the HTML report, to help tell an application defect from an automation problem.

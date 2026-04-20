# Cerberus World — Playwright Test Framework

Playwright + TypeScript + Cucumber BDD end-to-end test framework for the Cerberus World platform. Uses the Page Object Model (POM) design pattern.

## Framework Structure

```
playwright-tests/
├── features/
│   └── cerberus-platform.feature    # 3 BDD scenarios (one uses data table)
├── step-definitions/
│   └── cerberus-platform.steps.ts   # All step implementations
├── pages/                           # Page Object Model
│   ├── LoginPage.ts                 # /login page
│   ├── CerberusAppsPage.ts          # /cerberus-apps dashboard
│   └── MHSSearchPage.ts             # /search form
├── playwright.config.ts             # Playwright + BDD config
├── cucumber-html-report.ts          # Report generator (multiple-cucumber-html-reporter)
└── package.json
```

## Feature File: `cerberus-platform.feature`

Three scenarios:

| # | Scenario | Data Table? |
|---|---|---|
| 1 | Successful login and navigate to dashboard | **Yes** — username/password data table |
| 2 | Navigate to MHS search from the dashboard | No |
| 3 | Perform a passenger search and view results | **Yes** — search fields data table |

## Setup

### Prerequisites

| Requirement | Version |
|---|---|
| Node.js | 20+ |
| Frontend (Cerberus World) | Running at `http://localhost:3000` |
| Keycloak | Running at `http://localhost:8080` |
| Direct Access Grants | Enabled on `dashboard-client` in Keycloak |

### Install dependencies and browsers

```bash
cd playwright-tests
npm install
npx playwright install chromium
```

## Running Tests

```bash
# Run all tests headlessly (CI mode)
npm test

# Run with browser visible
npm run test:headed

# Step-through debugger
npm run test:debug
```

## Generating Reports

### Cucumber HTML Report (multiple-cucumber-html-reporter)

```bash
npm run report
```

Report opens at: **`reports/cucumber-html-report/index.html`**

Includes project metadata, scenario pass/fail summary, and step detail.

### Playwright Native HTML Report

```bash
npm run report:playwright
```

Opens Playwright's built-in trace-and-screenshot viewer.

## Configuration

`playwright.config.ts`:

| Setting | Value |
|---|---|
| `baseURL` | `http://localhost:3000` |
| `screenshot` | `only-on-failure` |
| `trace` | `retain-on-failure` |
| `timeout` | `30000` ms |
| Browser | Chromium |

## Test Credentials

| Username | Password |
|---|---|
| admin | admin |

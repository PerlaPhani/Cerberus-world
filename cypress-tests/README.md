# Cerberus World — Cypress Test Framework

Cypress + TypeScript + Cucumber BDD end-to-end and API test framework for the Cerberus World platform. Uses the Page Object Model (POM) design pattern.

## Framework Structure

```
cypress-tests/
├── features/
│   ├── cerberus-login.feature      # Login scenarios (data table, @test tag)
│   ├── mhs-search.feature          # MHS search scenario outlines + examples
│   └── api-testing.feature         # MHS health + Keycloak auth API tests
├── step-definitions/
│   ├── cerberus-login.steps.ts     # Login step implementations
│   ├── mhs-search.steps.ts         # MHS search step implementations
│   └── api-testing.steps.ts        # API step implementations
├── pages/                          # Page Object Model
│   ├── LoginPage.ts                # /login page
│   ├── CerberusAppsPage.ts         # /cerberus-apps dashboard
│   ├── MHSSearchPage.ts            # /search form
│   └── MHSSearchResultsPage.ts     # /mhs-searchresults
├── support/
│   └── e2e.ts                      # Global hooks and setup
├── cucumber-html-report.ts         # Report generator (multiple-cucumber-html-reporter)
├── cypress.config.ts               # Cypress + Cucumber BDD config
└── package.json
```

## Feature Files

### `cerberus-login.feature`
Two scenarios:
- **Scenario 1 (@test)** — Successful login using a **data table** (username/password fields)
- **Scenario 2** — Verify all three applications are displayed using a **data table** of app names

### `mhs-search.feature`
Two **Scenario Outlines with Examples**:
- **Outline 1** — Search by departure/arrival port (Dover→Calais, Portsmouth→Cherbourg)
- **Outline 2** — Search by first name and surname (John Smith, Jane Doe)

### `api-testing.feature`
Two API scenarios:
- MHS health endpoint — verifies HTTP 200, `UP` status, `mhs-service` name
- Keycloak authentication — POST token endpoint, validates `access_token` and `Bearer` token type

## Setup

### Prerequisites

| Requirement | Version |
|---|---|
| Node.js | 20+ |
| Frontend (Cerberus World) | Running at `http://localhost:3000` |
| MHS backend | Running at `http://localhost:8081` |
| Keycloak | Running at `http://localhost:8080` |
| Direct Access Grants | Enabled on `dashboard-client` in Keycloak |

### Install dependencies

```bash
cd cypress-tests
npm install
```

## Running Tests

```bash
# Run all tests headlessly (CI mode)
npm test

# Run with browser visible
npm run test:headed

# Open interactive Cypress Test Runner
npm run test:open

# Run ONLY @test tagged scenario (1 scenario from cerberus-login.feature)
npm run test:tag

# Run all features in parallel at feature level (3 threads)
npm run test:parallel
```

## Generating the HTML Report

After a test run, Cucumber JSON output lands in `reports/cucumber-json/`.

```bash
npm run report
```

Report opens at: **`reports/cucumber-html-report/index.html`**

The report is generated with `multiple-cucumber-html-reporter` and includes:
- Project metadata (name, release, framework, execution time)
- Feature-level pass/fail summary
- Step-level detail and screenshots on failure

## Parallel Execution

Uses `cypress-parallel` at **feature level** (not scenario level):

```bash
npm run test:parallel
# Runs cerberus-login.feature, mhs-search.feature, api-testing.feature
# simultaneously across 3 parallel threads
```

## Test Credentials

| Username | Password | Notes |
|---|---|---|
| admin | admin | Keycloak admin user |

## Environment Variables

Configured in `cypress.config.ts` under `env`:

| Key               | Default                  | Description           |
|-------------------|--------------------------|-----------------------|
| `mhsBaseUrl`      | `http://localhost:8081`  | MHS service base URL  |
| `keycloakBaseUrl` | `http://localhost:8080`  | Keycloak base URL     |

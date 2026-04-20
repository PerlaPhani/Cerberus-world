# Cerberus World — Enterprise Platform

## 1. Project Overview

Cerberus is designed to proactively collect intelligence and share it with Border Force, strengthening border security through timely, actionable insights.

Cerberus World is an enterprise-grade, SSO-secured platform that serves as a unified access point for a suite of border force and maritime applications. Users authenticate once via a central Keycloak identity provider and receive role-based access to individual applications without needing to re-enter credentials.

The platform currently hosts three applications:

| Application | Description |
|---|---|
| **Cerberus MHS** | Maritime Holding System — passenger and voyage search |
| **Cerberus Voyage** | Voyage planning and roll-on/roll-off processing |
| **PNR Delete** | Passenger Name Record deletion tool |

---

## 2. Features

### Authentication
- Single combined login page (username + password) backed by Keycloak's Direct Access Grants (ROPC) flow — no external Keycloak page redirect
- Token-based session management with automatic expiry handling
- Sign-out clears the session and returns the user to the login screen

### Application Dashboard (`/cerberus-apps`)
- Role-aware application launcher with card-based navigation
- Displays the authenticated username in the header
- Cerberus MHS opens internally within the SPA; other apps open in a new tab

### MHS Passenger Search (`/search`)
- Multi-criteria search form: Mode, Departure Date, First/Last Name, Voyage Code, Booking Reference, Passport Number, Departure Port, Arrival Port
- Reset clears all fields; Search submits criteria and navigates to results
- All routes are protected — unauthenticated users are redirected to `/login`

### MHS Search Results (`/mhs-searchresults`)
- Displays active search criteria in a summary panel
- Results table with columns: Last Name, First Name, Voyage Code, Booking Reference, Departure Port, Arrival Port, Departure Date, Status
- Back navigation returns to the search form

---
# 2. 🧩 Architecture

## High-Level Flow

User → Keycloak (SSO) → API Gateway → Dashboard → Microservices

## Architecture Layers

-   Identity Layer (Keycloak)
-   Edge Layer (API Gateway / NGINX)
-   Presentation Layer (React Micro-Frontends)
-   Service Layer (Spring Boot Microservices)
-   Data Layer (DB per service)

------------------------------------------------------------------------

# 3. 🔐 Identity & Access Management

## Keycloak Configuration

-   Realm: cerberus-realm
-   Clients:
    -   dashboard-client (public)
    -   mhs-client (confidential)
    -   voyage-client
    -   pnr-client

## Roles

-   MHS_USER
-   VOYAGE_USER
-   PNR_ADMIN

## Token Strategy

-   Access Token: 15 min
-   Refresh Token: 30 min
-   Silent refresh enabled

------------------------------------------------------------------------

# 4. 🌐 Frontend Architecture

## Pattern

Cerberus UI


## Structure

/frontend /dashboard /mhs /voyage /pnr /shared-auth

## Responsibilities

-   Dashboard: entry + role-based routing
-   Apps: independent UI modules

------------------------------------------------------------------------

# 5. ⚙️ Backend Architecture

## Microservices

-   mhs-service
-   voyage-service
-   pnr-service

## Standards

-   REST APIs
-   OpenAPI (Swagger)
-   DTO pattern
-   Global exception handling

## Security

-   Spring Security + JWT validation
-   Stateless APIs

------------------------------------------------------------------------

# 6. 🚪 API Gateway (MANDATORY)

Responsibilities: - Routing - Central auth validation - Rate limiting -
Logging

Tools: - Spring Cloud Gateway / NGINX

------------------------------------------------------------------------

# 7. 🗄️ Data Architecture

-   Database per service 

------------------------------------------------------------------------

# 8. 🧪 Testing Strategy

## Backend

### Unit Tests

-   JUnit + Mockito

### Integration Tests

-   Testcontainers
-   SpringBootTest

### BDD

-   Serenity BDD

Coverage target: **80%+**

------------------------------------------------------------------------

## Frontend

### Framework 1: Cypress + TypeScript + Cucumber

Location: `/cypress-tests`

Structure:
- `/features` — Gherkin feature files (cerberus-login, mhs-search, api-testing)
- `/step-definitions` — Step implementations
- `/pages` — Page Object Model (LoginPage, CerberusAppsPage, MHSSearchPage, MHSSearchResultsPage)
- `/support` — Global hooks

Prerequisites:
- Node.js 20+
- Frontend running at http://localhost:3000
- MHS backend running at http://localhost:8081
- Keycloak running at http://localhost:8080
- Direct Access Grants enabled on `dashboard-client` in Keycloak

Build & Run:
```bash
cd cypress-tests
npm install
npm test                   # headless (CI)
npm run test:headed        # with browser
npm run test:open          # interactive runner
npm run test:tag           # run @test tagged scenario only
npm run test:parallel      # parallel at feature level (3 threads)
npm run report             # generate Cucumber HTML report
```

Report output: `reports/cucumber-html-report/index.html`

------------------------------------------------------------------------

### Framework 2: Playwright + TypeScript + Cucumber

Location: `/playwright-tests`

Structure:
- `/features` — cerberus-platform.feature (3 scenarios, 2 with data tables)
- `/step-definitions` — Step implementations
- `/pages` — Page Object Model (LoginPage, CerberusAppsPage, MHSSearchPage)

Prerequisites:
- Node.js 20+
- Frontend running at http://localhost:3000
- Keycloak running at http://localhost:8080
- Direct Access Grants enabled on `dashboard-client` in Keycloak

Build & Run:
```bash
cd playwright-tests
npm install
npx playwright install chromium    # first time only
npm test                           # headless (CI)
npm run test:headed                # with browser visible
npm run test:debug                 # step-through debugger
npm run report                     # Cucumber HTML report
npm run report:playwright          # Playwright trace viewer
```

Report outputs:
- `reports/cucumber-html-report/index.html` (Cucumber HTML)
- `playwright-report/index.html` (Playwright native with traces)

------------------------------------------------------------------------

### Framework 3: Serenity BDD + JUnit + RestAssured + Spring Boot + Lombok

Location: `/serenity-tests`

Structure:
- `/src/test/resources/features` — mhs-health, mhs-authentication, mhs-passenger-search
- `/src/test/java/com/cerberus/tests/runner` — CerberusTestRunner (CucumberWithSerenity)
- `/src/test/java/com/cerberus/tests/steps` — MHSHealthSteps, AuthenticationSteps, PassengerSearchSteps
- `/src/test/java/com/cerberus/tests/actions` — AuthActions, MHSApiActions (@Step annotated)
- `/src/test/java/com/cerberus/tests/model` — Lombok @Data/@Builder POJOs
- `/src/test/java/com/cerberus/tests/config` — Spring @Value config

Tech stack: Serenity BDD 4.1.20 · JUnit 5 · RestAssured 5.4 · Lombok 1.18 · Spring Boot 3.2

Prerequisites:
- Java 17+
- Maven 3.9+
- MHS backend running at http://localhost:8081
- Keycloak running at http://localhost:8080
- Direct Access Grants enabled on `dashboard-client` in Keycloak

Build & Run:
```bash
cd serenity-tests
mvn clean verify                                          # run all + generate report
mvn verify -Dcucumber.filter.tags="@health"              # run by tag
mvn verify -Denvironments.active=ci                      # CI environment
open target/site/serenity/index.html                     # view living docs report
```

Report output: `target/site/serenity/index.html` (Serenity living documentation)

------------------------------------------------------------------------

# 9. 🔄 CI/CD Pipeline

## Stages

1.  Build
2.  Unit Tests
3.  Integration Tests
4.  Security Scan (SAST)
5.  Docker Build
6.  Deploy

------------------------------------------------------------------------

# 10. Technical Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                      Browser                            │
│   React SPA  (Vite dev :3000 / NGINX prod :80)         │
└───────────────────┬─────────────────────────────────────┘
                    │  ROPC Token Request (login)
                    │  REST API calls with Bearer token
                    ▼
┌───────────────────────────────────────────────────────┐
│              NGINX  (:80)  — API Gateway              │
│  /api/mhs/    → mhs-service      (:8081)              │
│  /api/voyage/ → voyage-service   (:8082)              │
│  /api/pnr/    → pnr-service      (:8083)              │
└───────┬───────────┬───────────────┬───────────────────┘
        │           │               │
        ▼           ▼               ▼
  ┌──────────┐ ┌──────────┐ ┌──────────┐
  │  mhs-    │ │ voyage-  │ │  pnr-    │
  │ service  │ │ service  │ │ service  │
  │ :8081    │ │ :8082    │ │ :8083    │
  └────┬─────┘ └────┬─────┘ └────┬─────┘
       │             │             │
       ▼             ▼             ▼
  ┌──────────┐ ┌──────────┐ ┌──────────┐
  │ mhs_db   │ │voyage_db │ │  pnr_db  │
  │ PG :5432 │ │ PG :5433 │ │ PG :5434 │
  └──────────┘ └──────────┘ └──────────┘

  ┌─────────────────────────┐
  │   Keycloak  (:8080)     │
  │   Realm: cerberus-realm │
  │   Client: dashboard-    │
  │           client        │
  └─────────────────────────┘
```

### Architectural Layers

| Layer | Responsibility |
|---|---|
| **Identity** | Keycloak 26 issues and validates JWT tokens; realm `cerberus-realm` |
| **Edge / Gateway** | NGINX proxies `/api/*` to the correct microservice; handles CORS and forwards the `Authorization` header |
| **Presentation** | React SPA with client-side routing; all pages are protected except `/login` |
| **Service** | Independent Spring Boot microservices; each validates the JWT against Keycloak's JWKS endpoint |
| **Data** | Dedicated PostgreSQL 16 database per service; no shared schema |

---

# 11. Component Communication

### Login Flow
```
LoginPage
  │─── POST /auth/realms/cerberus-realm/protocol/openid-connect/token
  │         (grant_type=password, client_id, username, password)
  │─── Keycloak returns access_token
  └─── App.tsx stores username in state → navigates to /cerberus-apps
```

### Frontend State Management
```
App.tsx  (auth state owner)
  ├── authenticated: boolean
  ├── username: string
  ├── handleLogin(user)  ──► passed to LoginPage as onLogin prop
  └── handleLogout()     ──► passed to CerberusAppsPage as onLogout prop

LoginPage        ← receives { authenticated, onLogin }
CerberusAppsPage ← receives { username, onLogout }
MHSSearchPage    ← navigates to /mhs-searchresults via React Router
MHSSearchResultsPage ← reads search criteria from URL query params
```

### Route Protection
```
ProtectedRoute
  └── if (!authenticated) → <Navigate to="/login" />
      else                → renders children
```
All routes except `/login` are wrapped in `ProtectedRoute`.

### API Call Flow (authenticated)
```
React component
  │─── fetch('/api/mhs/...', { headers: { Authorization: 'Bearer <token>' } })
  │─── NGINX forwards request + Authorization header to mhs-service (:8081)
  │─── Spring Security validates JWT signature via Keycloak JWKS
  └─── Controller returns response
```

### Token Validation (Backend)
Each microservice is configured as an OAuth2 Resource Server:
```yaml
spring.security.oauth2.resourceserver.jwt.issuer-uri:
  http://localhost:8080/auth/realms/cerberus-realm
```
Spring Boot fetches the JWKS from Keycloak automatically and validates every inbound JWT.

---

# 12. Technology Stack

### Frontend

| Technology | Version | Purpose |
|---|---|---|
| React | 19 | UI component framework |
| TypeScript | 6 | Type safety |
| Vite | 8 | Build tool and dev server |
| React Router DOM | 7 | Client-side routing (SPA) |
| Keycloak JS | 26 | Keycloak client adapter (token endpoint) |
| CSS (custom) | — | GDS-inspired design system styles |

**Key frontend files:**

```
frontend/src/
├── App.tsx                        # Root — auth state, route definitions
├── index.css                      # Global styles (GDS design system)
├── keycloak/keycloak.ts           # Keycloak JS instance config
├── components/
│   └── ProtectedRoute.tsx         # Auth guard wrapper
└── pages/
    ├── LoginPage.tsx              # Combined login form (ROPC)
    ├── CerberusAppsPage.tsx       # App launcher dashboard
    ├── MHSSearchPage.tsx          # MHS passenger search form
    └── MHSSearchResultsPage.tsx   # MHS search results table
```

# 13. Backend -Microservices

| Technology | Version | Purpose |
|---|---|---|
| Java | 17 | Runtime |
| Spring Boot | 3.4 | Microservice framework |
| Spring Security | 6 | JWT validation (OAuth2 Resource Server) |
| Spring Web | — | REST controllers |
| Spring JDBC | — | Database access |
| PostgreSQL Driver | — | JDBC driver |
| Lombok | — | Boilerplate reduction |
| SpringDoc OpenAPI | 2.7 | Swagger UI / API docs |
| Maven | — | Multi-module build tool |

**Backend module structure:**
```
backend/
├── pom.xml               # Parent POM (BOM, shared dependencies)
├── mhs-service/          # Maritime Holding System API  (:8081)
├── voyage-service/       # Voyage management API        (:8082)
└── pnr-service/          # PNR deletion API             (:8083)
```

Each service exposes Swagger UI at `/swagger-ui.html` and OpenAPI spec at `/v3/api-docs`.

# 14 Infrastructure

| Component | Technology | Port |
|---|---|---|
| Identity Provider | Keycloak 26 | 8080 |
| API Gateway / Reverse Proxy | NGINX 1.27 | 80 |
| MHS Database | PostgreSQL 16 | 5432 |
| Voyage Database | PostgreSQL 16 | 5433 |
| PNR Database | PostgreSQL 16 | 5434 |

---

## 6. Build Instructions

### Prerequisites

| Tool | Minimum version |
|---|---|
| Node.js | 20 |
| Java JDK | 17 |
| Maven | 3.9 |
| Docker + Docker Compose | 24 |

---

### Step 1 — Start infrastructure (Keycloak + PostgreSQL + NGINX)

```bash
# From project root
docker compose up -d
```

Wait ~30 seconds for Keycloak to finish importing the realm, then verify:

```bash
curl http://localhost:8080/auth/realms/cerberus-realm
# Should return realm metadata JSON
```

---

### Step 2 — Start backend microservices

```bash
cd backend

# Build all modules
mvn clean package -DskipTests

# Start each service in a separate terminal
java -jar mhs-service/target/mhs-service-*.jar
java -jar voyage-service/target/voyage-service-*.jar
java -jar pnr-service/target/pnr-service-*.jar
```

Or run from source during development:

```bash
cd backend/mhs-service && mvn spring-boot:run
```

---

### Step 3 — Start the frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend available at **http://localhost:3000**

---

### Step 4 — Login

Open `http://localhost:3000` and sign in with a Keycloak user.

Default realm users (configured in `keycloak-realm-export.json`):

| Username | Password | Roles |
|---|---|---|
| *(as configured in Keycloak)* | | |

To manage users: `http://localhost:8080` → admin / admin

---

### Production build

```bash
# Frontend static bundle
cd frontend && npm run build
# Output: frontend/dist/

# Backend fat JARs
cd backend && mvn clean package
```

---

# 15. Test Frameworks

The platform has two independent E2E test frameworks, both using **Cucumber BDD** for human-readable scenarios.

### Framework 1 — Playwright + TypeScript + Cucumber

```
playwright-tests/
├── features/
│   └── items-management.feature    # BDD scenarios (Gherkin)
├── step-definitions/
│   └── items-management.steps.ts   # Step implementations
├── pages/
│   ├── LoginPage.ts                # Page Object — login
│   ├── DashboardPage.ts            # Page Object — dashboard
│   ├── ItemListPage.ts             # Page Object — item list
│   └── ItemFormPage.ts             # Page Object — item form
├── playwright.config.ts            # Playwright + BDD config
└── package.json
```

**Pattern:** `playwright-bdd` generates Playwright test files from `.feature` files at runtime (`npx bddgen`), then Playwright executes them.

**Run commands:**

```bash
cd playwright-tests
npm install
npx playwright install chromium

npm test                  # Headless (CI)
npm run test:headed       # With browser visible
npm run test:debug        # Step-through debugger
npm run report            # Cucumber HTML report
npm run report:playwright # Playwright HTML report
```

**Configuration:** `playwright.config.ts`

```typescript
baseURL: 'http://localhost:3000'
screenshot: 'only-on-failure'
trace: 'retain-on-failure'
timeout: 30000
```

---

### Framework 2 — Cypress + TypeScript + Cucumber

```
cypress-tests/
├── features/
│   ├── items-management.feature    # UI management scenarios
│   ├── items-search.feature        # Search + filter scenarios
│   └── api-testing.feature         # REST API test scenarios
├── step-definitions/
│   ├── items-management.steps.ts
│   ├── items-search.steps.ts
│   └── api-testing.steps.ts
├── pages/
│   ├── LoginPage.ts
│   ├── DashboardPage.ts
│   ├── ItemListPage.ts
│   └── ItemFormPage.ts
├── support/
│   └── e2e.ts                      # Global hooks and setup
└── cypress.config.ts
```

**Run commands:**

```bash
cd cypress-tests
npm install

npm test                  # Headless run (CI)
npm run test:headed       # With browser visible
npm run test:open         # Interactive Cypress runner
npm run test:tag          # Run only @test tagged scenarios
npm run test:parallel     # Parallel across 3 threads
npm run report            # Cucumber HTML report
```

**Configuration:** `cypress.config.ts`

```typescript
baseUrl: 'http://localhost:3000'
env.apiUrl: 'http://localhost:3001/api'
specPattern: 'features/**/*.feature'
screenshotOnRunFailure: true
```

---

### BDD Scenario Coverage

| Feature file | Framework | Type | Coverage |
|---|---|---|---|
| `items-management.feature` | Playwright | UI E2E | Login, create item, search items |
| `items-management.feature` | Cypress | UI E2E | Login, create item, search items |
| `items-search.feature` | Cypress | UI E2E | Search by name, filter by category (Scenario Outline) |
| `api-testing.feature` | Cypress | API | POST create item, PUT update item |

---

## 16. Integration Tests

### Backend — Spring Boot Integration Tests

Each microservice uses **Testcontainers** to spin up a real PostgreSQL instance during the test run, ensuring tests exercise actual SQL and schema migrations rather than mocks.

**Dependencies** (via parent POM):
- `spring-boot-starter-test` — JUnit 5, Mockito, AssertJ, MockMvc
- `spring-security-test` — `@WithMockUser`, security context helpers

**Test layers:**

```
Unit tests (JUnit + Mockito)
  └── Service logic, DTO mapping, validation — fast, no I/O

Integration tests (SpringBootTest + Testcontainers)
  └── Full application context with real PostgreSQL container
  └── REST endpoint → service → repository → database round-trip

Security tests (MockMvc + spring-security-test)
  └── Verify 401 on missing token
  └── Verify 403 on insufficient role
  └── Verify 200 on valid JWT with correct role
```

**Run backend tests:**

```bash
cd backend

# All tests (unit + integration)
mvn test

# Single module
mvn test -pl mhs-service

# Skip integration tests (unit only)
mvn test -Dgroups="unit"
```

Coverage target: **80%** line and branch coverage.

---

### Frontend — API Integration via Cypress

The `api-testing.feature` scenarios in the Cypress suite act as API integration tests against the live backend, verifying:

- `POST /api/items` → HTTP 201, valid response body and structure
- `PUT /api/items/:id` → HTTP 200, updated fields reflected in response

These run against the real running services (not mocks) and require both the frontend and backend to be up.

```bash
cd cypress-tests
npm run test:tag    # Run @api tagged scenarios only
```

---

### End-to-End Integration Flow

The full integration is verified by the E2E suite in this sequence:

```
1. Browser loads http://localhost:3000
2. LoginPage POSTs credentials → Keycloak (:8080)
3. Keycloak returns JWT access token
4. App navigates to /cerberus-apps (token stored in state)
5. User clicks Cerberus MHS → /search
6. User fills search form → /mhs-searchresults
7. React Router reads query params → renders results table
8. (Future) MHSSearchPage calls GET /api/mhs/search?... → NGINX → mhs-service → mhs_db
```

Steps 1–7 are covered by the Playwright and Cypress UI test suites. Step 8 is covered by the Cypress API test suite once the MHS search endpoint is implemented.

---

## Project Structure

```
cerberus-u/
├── docker-compose.yml             # Keycloak + PostgreSQL + NGINX
├── keycloak-realm-export.json     # Realm, clients, roles seed data
├── nginx/nginx.conf               # API gateway routing rules
├── frontend/                      # React + TypeScript SPA (:3000)
│   ├── src/
│   │   ├── App.tsx
│   │   ├── index.css
│   │   ├── keycloak/keycloak.ts
│   │   ├── components/ProtectedRoute.tsx
│   │   └── pages/
│   │       ├── LoginPage.tsx
│   │       ├── CerberusAppsPage.tsx
│   │       ├── MHSSearchPage.tsx
│   │       └── MHSSearchResultsPage.tsx
│   ├── index.html
│   └── package.json
├── backend/                       # Spring Boot microservices (Java 17)
│   ├── pom.xml                    # Parent POM
│   ├── mhs-service/               # MHS API (:8081)
│   ├── voyage-service/            # Voyage API (:8082)
│   └── pnr-service/               # PNR API (:8083)
├── playwright-tests/              # Playwright + Cucumber BDD
├── cypress-tests/                 # Cypress + Cucumber BDD
├── docs/                          # Additional architecture docs
├── CLAUDE.md                      # Enterprise architecture specification
└── README.md                      # This file
```

---

## Port Reference

| Service | URL |
|---|---|
| Frontend (dev) | http://localhost:3000 |
| NGINX Gateway (prod) | http://localhost:80 |
| Keycloak Admin | http://localhost:8080 |
| MHS Service | http://localhost:8081 |
| MHS Swagger UI | http://localhost:8081/swagger-ui.html |
| Voyage Service | http://localhost:8082 |
| PNR Service | http://localhost:8083 |
| MHS PostgreSQL | localhost:5432 |
| Voyage PostgreSQL | localhost:5433 |
| PNR PostgreSQL | localhost:5434 |

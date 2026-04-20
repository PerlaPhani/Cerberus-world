# 🏗️ Cerberus Platform -- Enterprise Architecture README

------------------------------------------------------------------------

# 1. 🎯 Vision

Enterprise-grade SSO-enabled platform providing secure, scalable access
to: - Cerberus MHS - Cerberus Voyage - PNR Delete

Designed for **high availability, security, and testability**.

------------------------------------------------------------------------

# 2. 🧩 Architecture (Enterprise View)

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

Micro-frontend (Module Federation recommended)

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

-   Database per service (PostgreSQL recommended)
-   No shared DB
-   Event-driven extension (Kafka optional)

------------------------------------------------------------------------

# 8. 🧪 Testing Strategy (Enterprise Level)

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

## Tools

-   GitHub Actions / Jenkins
-   SonarQube (code quality)

------------------------------------------------------------------------

# 10. 🐳 Containerization

## Docker

-   Each service containerized
-   Keycloak container
-   NGINX reverse proxy

## docker-compose (dev)

-   Spin entire system locally

------------------------------------------------------------------------

# 11. ☸️ Kubernetes (Production)

-   Deploy services as pods
-   Use Ingress controller
-   Horizontal scaling enabled

------------------------------------------------------------------------

# 12. 📊 Observability

-   Logging: ELK stack
-   Metrics: Prometheus + Grafana
-   Tracing: OpenTelemetry

------------------------------------------------------------------------

# 13. 🔐 Security Hardening

-   HTTPS everywhere
-   Secure cookies
-   CSRF protection
-   Rate limiting
-   Secrets via Vault

------------------------------------------------------------------------

# 14. ⚠️ Risks & Mitigation

  Risk             Mitigation
  ---------------- ------------------
  Token expiry     Silent refresh
  Role mismatch    Centralized RBAC
  SSO failure      Health checks
  Scaling issues   Kubernetes HPA

------------------------------------------------------------------------

# 15. 🚀 Future Enhancements

-   Event-driven architecture (Kafka)
-   Multi-tenant support
-   AI-based monitoring
-   Zero Trust Security

------------------------------------------------------------------------

# 16. 📌 Summary

This architecture ensures: - Secure SSO authentication - Scalable
microservices - Strong test automation - Production-ready deployment

------------------------------------------------------------------------

# 17. 📞 Next Steps

1.  Keycloak setup
2.  Backend security implementation
3.  Frontend integration
4.  Test frameworks setup
5.  CI/CD pipeline

------------------------------------------------------------------------

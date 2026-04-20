# Cerberus World — Serenity BDD API Test Framework

Serenity BDD + JUnit + RestAssured + Lombok + Spring Boot API test framework for the Cerberus World platform. Generates rich living-documentation style reports with full step narrative.

## Framework Structure

```
serenity-tests/
├── pom.xml
└── src/
    └── test/
        ├── java/com/cerberus/tests/
        │   ├── runner/
        │   │   └── CerberusTestRunner.java     # JUnit + CucumberWithSerenity runner
        │   ├── steps/
        │   │   ├── MHSHealthSteps.java          # MHS health endpoint step defs
        │   │   ├── AuthenticationSteps.java     # Keycloak auth step defs
        │   │   └── PassengerSearchSteps.java    # MHS passenger search step defs
        │   ├── actions/
        │   │   ├── AuthActions.java             # @Step-annotated Keycloak actions
        │   │   └── MHSApiActions.java           # @Step-annotated MHS API actions
        │   ├── model/
        │   │   ├── AuthRequest.java             # Lombok @Builder auth request
        │   │   ├── AuthResponse.java            # Lombok @Data auth response
        │   │   ├── HealthResponse.java          # Lombok @Data health response
        │   │   └── PassengerSearchRequest.java  # Lombok @Builder search request
        │   └── config/
        │       └── TestConfig.java              # Spring @Value property config
        └── resources/
            ├── features/
            │   ├── mhs-health.feature           # MHS health endpoint tests
            │   ├── mhs-authentication.feature   # Keycloak auth tests
            │   └── mhs-passenger-search.feature # Passenger search API tests
            ├── serenity.conf                    # Serenity environment config
            └── test.properties                  # Test environment properties
```

## Feature Files

### `mhs-health.feature`
- MHS service health returns `UP` with service name `mhs-service`
- Response time is under 2000ms

### `mhs-authentication.feature`
- Valid credentials return HTTP 200 with `access_token` and `Bearer` token type
- Invalid credentials return HTTP 401 with `invalid_grant` error

### `mhs-passenger-search.feature`
- Search by departure port
- Search by first name and surname
- Search with no criteria
- **Scenario Outline** — search by multiple ports (Dover, Portsmouth, Harwich)

## Technology Stack

| Component | Technology | Version |
|---|---|---|
| BDD Runner | Serenity BDD + CucumberWithSerenity | 4.1.20 |
| Test Framework | JUnit (via Serenity JUnit5) | 5.10.1 |
| HTTP Client | Serenity RestAssured | 4.1.20 |
| Assertions | AssertJ | 3.24.2 |
| Boilerplate | Lombok | 1.18.30 |
| Config | Spring Boot | 3.2.0 |
| Build | Maven | 3.9+ |

## Setup

### Prerequisites

| Requirement | Notes |
|---|---|
| Java 17+ | `java -version` |
| Maven 3.9+ | `mvn -version` |
| MHS service | Running at `http://localhost:8081` |
| Keycloak | Running at `http://localhost:8080` |
| Direct Access Grants | Enabled on `dashboard-client` |

### Start infrastructure

```bash
# From the project root
docker compose up -d
```

### Start MHS service

```bash
cd backend/mhs-service
mvn spring-boot:run
```

## Running Tests

```bash
cd serenity-tests

# Run all feature tests and generate Serenity report
mvn clean verify

# Run only health tests by tag
mvn clean verify -Dcucumber.filter.tags="@health"

# Run against a different environment (CI)
mvn clean verify -Denvironments.active=ci
```

## Serenity Reports

After `mvn clean verify`, Serenity generates a rich HTML report:

```
target/site/serenity/index.html
```

The report includes:
- Feature and scenario narrative (living documentation)
- REST request/response payloads per step
- Pass/fail statistics
- Timeline and test coverage views

To view the report in a browser:

```bash
open target/site/serenity/index.html
```

## Architecture — How Tests Work

```
CerberusTestRunner (JUnit + CucumberWithSerenity)
  │
  ├── reads  src/test/resources/features/*.feature
  ├── glues  com.cerberus.tests.steps.*Steps.java
  │
  └── Steps inject @Steps-annotated Actions:
       ├── AuthActions  → SerenityRest.given().post(tokenUrl)
       └── MHSApiActions → SerenityRest.given().get("/api/mhs/...")

Serenity captures every HTTP request/response and writes it to the report.
```

## Configuration

Override any property via Maven system property:

```bash
mvn verify -Dmhs.base.url=http://my-mhs-host:8081
```

Or update `src/test/resources/test.properties` for permanent changes.

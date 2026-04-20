@apiTesting
Feature: MHS API Testing
  As an API consumer
  I want to verify the MHS REST API endpoints
  So that the backend services are functioning correctly

  Scenario: MHS health endpoint returns service status
    Given the MHS service is running at "http://localhost:8081"
    When I send a GET request to "/api/mhs/health"
    Then the response status should be 200
    And the response body should contain "UP"
    And the response should have service name "mhs-service"

  Scenario: Authenticate via Keycloak and receive an access token
    Given the Keycloak server is running at "http://localhost:8080"
    When I send a POST authentication request with:
      | field      | value            |
      | username   | mhs.user         |
      | password   | Password123!     |
      | client_id  | dashboard-client |
      | grant_type | password         |
    Then the response status should be 200
    And the response body should contain "access_token"
    And the token type should be "Bearer"

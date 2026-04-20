Feature: MHS Service Health and Availability
  As a platform operator
  I want to verify the MHS service health endpoints
  So that I can confirm the service is running and accessible

  Scenario: MHS health endpoint returns UP status
    Given the MHS API is available at "http://localhost:8081"
    When I request the health check endpoint
    Then the response status code should be 200
    And the service status should be "UP"
    And the service name should be "mhs-service"

  Scenario: MHS health endpoint responds within acceptable time
    Given the MHS API is available at "http://localhost:8081"
    When I request the health check endpoint
    Then the response status code should be 200
    And the response time should be less than 2000 milliseconds

Feature: Keycloak Authentication for Cerberus World
  As a Cerberus World user
  I want to authenticate via Keycloak
  So that I receive a valid JWT access token to access protected APIs

  Scenario: Successful authentication returns a valid access token
    Given the Keycloak realm "cerberus-realm" is running at "http://localhost:8080"
    When I authenticate with username "admin" and password "admin"
    Then the authentication response status should be 200
    And the response should contain an access token
    And the token type should be "Bearer"
    And the access token should not be empty

  Scenario: Authentication with invalid credentials returns 401
    Given the Keycloak realm "cerberus-realm" is running at "http://localhost:8080"
    When I authenticate with username "invalid" and password "wrongpassword"
    Then the authentication response status should be 401
    And the error should be "invalid_grant"

Feature: MHS Passenger Search API
  As an authenticated border-force officer
  I want to search for passengers via the MHS REST API
  So that I can retrieve passenger and voyage information

  Background:
    Given I am authenticated as "admin" with password "admin"
    And the MHS API base URL is "http://localhost:8081"

  Scenario: Search passengers by departure port returns results structure
    When I search for passengers with departure port "Dover"
    Then the search response status should be 200
    And the response should contain a list of passengers

  Scenario: Search passengers by first name and surname
    When I search for passengers with first name "John" and surname "Smith"
    Then the search response status should be 200
    And the response should contain a list of passengers

  Scenario: Search with no criteria returns all records
    When I search for passengers with no criteria
    Then the search response status should be 200

  Scenario Outline: Search by departure port using multiple ports
    When I search for passengers with departure port "<port>"
    Then the search response status should be 200

    Examples:
      | port        |
      | Dover       |
      | Portsmouth  |
      | Harwich     |

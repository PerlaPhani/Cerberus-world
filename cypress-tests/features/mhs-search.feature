@scenarioOutlineTest
Feature: MHS Passenger Search
  As a border-force officer
  I want to search for passengers using the MHS system
  So that I can retrieve passenger and voyage information

  Scenario Outline: Search passengers by departure and arrival port
    Given I am logged in to Cerberus World as "mhs.user" with password "Password123!"
    When I navigate to the MHS search page
    And I enter "<departurePort>" in the departure port field
    And I enter "<arrivalPort>" in the arrival port field
    And I click the MHS search button
    Then I should be on the MHS search results page
    And the search criteria panel should show departure port as "<departurePort>"

    Examples:
      | departurePort | arrivalPort |
      | Dover         | Calais      |
      | Portsmouth    | Cherbourg   |

  Scenario Outline: Search passengers by first name and surname
    Given I am logged in to Cerberus World as "mhs.user" with password "Password123!"
    When I navigate to the MHS search page
    And I enter first name "<firstName>" and surname "<surname>"
    And I click the MHS search button
    Then I should be on the MHS search results page
    And the results page should be displayed

    Examples:
      | firstName | surname |
      | John      | Smith   |
      | Jane      | Doe     |

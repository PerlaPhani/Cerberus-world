@playwrightDataTable
Feature: Cerberus World Platform
  As a border-force officer
  I want to access the Cerberus World platform
  So that I can search for passengers and manage voyage data

  Scenario: Successful login using data table and navigate to dashboard
    Given I am on the Cerberus World login page
    When I enter the following login credentials:
      | field    | value |
      | username | admin |
      | password | admin |
    And I submit the login form
    Then I should see the Cerberus World applications dashboard
    And the header should contain the title "Cerberus World"

  Scenario: Navigate to MHS search from application dashboard
    Given I am logged in to Cerberus World with username "admin" and password "admin"
    When I click the Open button for "Cerberus MHS"
    Then I should be on the MHS passenger search page
    And the search form should be visible

  Scenario: Perform a passenger search and view results
    Given I am logged in to Cerberus World with username "admin" and password "admin"
    And I am on the MHS search page
    When I fill in the following search fields:
      | field         | value  |
      | departurePort | Dover  |
      | arrivalPort   | Calais |
    And I submit the search form
    Then I should be on the MHS search results page
    And the results page should display search criteria

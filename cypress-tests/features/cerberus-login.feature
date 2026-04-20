Feature: Cerberus World Login
  As a border-force officer
  I want to sign in to Cerberus World
  So that I can access my authorised applications

  @test
  Scenario: Successful login with valid credentials using data table
    Given I am on the Cerberus World login page
    When I enter the following credentials:
      | field    | value |
      | username | mhs.user     |
      | password | Password123! |
    And I click the sign in button
    Then I should be redirected to the cerberus apps page
    And the header should display "Cerberus World"

  Scenario: Verify all applications are displayed on the dashboard
    Given I am logged in to Cerberus World as "mhs.user" with password "Password123!"
    When I am on the cerberus apps page
    Then I should see the following applications:
      | appName         |
      | Cerberus MHS    |
      | Cerberus Voyage |
      | PNR Delete      |
    And I should see a sign out button

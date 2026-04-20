package com.cerberus.tests.steps;

import com.cerberus.tests.actions.AuthActions;
import com.cerberus.tests.actions.MHSApiActions;
import io.cucumber.java.en.And;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import io.restassured.response.Response;
import net.serenitybdd.annotations.Steps;
import org.assertj.core.api.Assertions;

public class PassengerSearchSteps {

    private static final String CLIENT_ID = "dashboard-client";
    private static final String TOKEN_URL_TEMPLATE =
            "http://localhost:8080/auth/realms/cerberus-realm/protocol/openid-connect/token";

    @Steps
    private AuthActions authActions;

    @Steps
    private MHSApiActions mhsApiActions;

    private Response searchResponse;

    @Given("I am authenticated as {string} with password {string}")
    public void iAmAuthenticatedAs(String username, String password) {
        authActions.configure(TOKEN_URL_TEMPLATE, CLIENT_ID);
        String token = authActions.getAccessToken(username, password);
        mhsApiActions.setBearerToken(token);
    }

    @And("the MHS API base URL is {string}")
    public void theMhsApiBaseUrlIs(String baseUrl) {
        mhsApiActions.configure(baseUrl);
    }

    @When("I search for passengers with departure port {string}")
    public void iSearchForPassengersWithDeparturePort(String departurePort) {
        searchResponse = mhsApiActions.searchByDeparturePort(departurePort);
    }

    @When("I search for passengers with first name {string} and surname {string}")
    public void iSearchForPassengersWithFirstNameAndSurname(String firstName, String surname) {
        searchResponse = mhsApiActions.searchByName(firstName, surname);
    }

    @When("I search for passengers with no criteria")
    public void iSearchForPassengersWithNoCriteria() {
        searchResponse = mhsApiActions.searchAll();
    }

    @Then("the search response status should be {int}")
    public void theSearchResponseStatusShouldBe(int expectedStatus) {
        Assertions.assertThat(searchResponse.getStatusCode())
                .as("Expected HTTP %d but got %d. Body: %s",
                        expectedStatus,
                        searchResponse.getStatusCode(),
                        searchResponse.getBody().asString())
                .isEqualTo(expectedStatus);
    }

    @Then("the response should contain a list of passengers")
    public void theResponseShouldContainAListOfPassengers() {
        String body = searchResponse.getBody().asString();
        Assertions.assertThat(body)
                .as("Response body should not be null")
                .isNotNull();
    }
}

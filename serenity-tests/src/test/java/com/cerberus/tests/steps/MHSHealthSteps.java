package com.cerberus.tests.steps;

import com.cerberus.tests.actions.MHSApiActions;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import io.restassured.response.Response;
import net.serenitybdd.annotations.Steps;
import org.assertj.core.api.Assertions;

public class MHSHealthSteps {

    @Steps
    private MHSApiActions mhsApiActions;

    private Response response;

    @Given("the MHS API is available at {string}")
    public void theMhsApiIsAvailableAt(String baseUrl) {
        mhsApiActions.configure(baseUrl);
    }

    @When("I request the health check endpoint")
    public void iRequestTheHealthCheckEndpoint() {
        response = mhsApiActions.checkHealth();
    }

    @Then("the response status code should be {int}")
    public void theResponseStatusCodeShouldBe(int expectedStatus) {
        Assertions.assertThat(response.getStatusCode())
                .as("Expected HTTP status %d but got %d", expectedStatus, response.getStatusCode())
                .isEqualTo(expectedStatus);
    }

    @Then("the service status should be {string}")
    public void theServiceStatusShouldBe(String expectedStatus) {
        String actualStatus = response.jsonPath().getString("status");
        Assertions.assertThat(actualStatus)
                .as("Service status mismatch")
                .isEqualTo(expectedStatus);
    }

    @Then("the service name should be {string}")
    public void theServiceNameShouldBe(String expectedService) {
        String actualService = response.jsonPath().getString("service");
        Assertions.assertThat(actualService)
                .as("Service name mismatch")
                .isEqualTo(expectedService);
    }

    @Then("the response time should be less than {int} milliseconds")
    public void theResponseTimeShouldBeLessThan(int maxMs) {
        long responseTime = response.getTime();
        Assertions.assertThat(responseTime)
                .as("Response time %d ms exceeded threshold of %d ms", responseTime, maxMs)
                .isLessThan(maxMs);
    }
}

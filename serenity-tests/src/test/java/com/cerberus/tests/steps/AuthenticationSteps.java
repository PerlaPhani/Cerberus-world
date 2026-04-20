package com.cerberus.tests.steps;

import com.cerberus.tests.actions.AuthActions;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import io.restassured.response.Response;
import net.serenitybdd.annotations.Steps;
import org.assertj.core.api.Assertions;

public class AuthenticationSteps {

    private static final String CLIENT_ID = "dashboard-client";
    private static final String TOKEN_PATH = "/auth/realms/%s/protocol/openid-connect/token";

    @Steps
    private AuthActions authActions;

    private Response response;

    @Given("the Keycloak realm {string} is running at {string}")
    public void theKeycloakRealmIsRunningAt(String realm, String baseUrl) {
        String tokenUrl = baseUrl + String.format(TOKEN_PATH, realm);
        authActions.configure(tokenUrl, CLIENT_ID);
    }

    @When("I authenticate with username {string} and password {string}")
    public void iAuthenticateWith(String username, String password) {
        response = authActions.authenticate(username, password);
    }

    @Then("the authentication response status should be {int}")
    public void theAuthenticationResponseStatusShouldBe(int status) {
        Assertions.assertThat(response.getStatusCode())
                .as("Authentication response status mismatch")
                .isEqualTo(status);
    }

    @Then("the response should contain an access token")
    public void theResponseShouldContainAnAccessToken() {
        String accessToken = response.jsonPath().getString("access_token");
        Assertions.assertThat(accessToken)
                .as("access_token should not be null or empty")
                .isNotNull()
                .isNotEmpty();
    }

    @Then("the token type should be {string}")
    public void theTokenTypeShouldBe(String expectedType) {
        String tokenType = response.jsonPath().getString("token_type");
        Assertions.assertThat(tokenType)
                .as("Token type mismatch")
                .isEqualToIgnoringCase(expectedType);
    }

    @Then("the access token should not be empty")
    public void theAccessTokenShouldNotBeEmpty() {
        String token = response.jsonPath().getString("access_token");
        Assertions.assertThat(token).isNotBlank();
    }

    @Then("the error should be {string}")
    public void theErrorShouldBe(String expectedError) {
        String error = response.jsonPath().getString("error");
        Assertions.assertThat(error)
                .as("Error code mismatch")
                .isEqualTo(expectedError);
    }
}

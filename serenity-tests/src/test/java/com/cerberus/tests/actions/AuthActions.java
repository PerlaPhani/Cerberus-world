package com.cerberus.tests.actions;

import com.cerberus.tests.model.AuthResponse;
import io.restassured.response.Response;
import lombok.extern.slf4j.Slf4j;
import net.serenitybdd.annotations.Step;
import net.serenitybdd.rest.SerenityRest;

import static io.restassured.http.ContentType.URLENC;

@Slf4j
public class AuthActions {

    private String tokenUrl;
    private String clientId;
    private Response lastResponse;

    public void configure(String tokenUrl, String clientId) {
        this.tokenUrl = tokenUrl;
        this.clientId = clientId;
    }

    @Step("Authenticate as '{0}'")
    public Response authenticate(String username, String password) {
        log.info("Authenticating user '{}' against {}", username, tokenUrl);

        lastResponse = SerenityRest
                .given()
                    .contentType(URLENC)
                    .formParam("grant_type",  "password")
                    .formParam("client_id",   clientId)
                    .formParam("username",    username)
                    .formParam("password",    password)
                .when()
                    .post(tokenUrl)
                .then()
                    .extract().response();

        return lastResponse;
    }

    @Step("Get access token for '{0}'")
    public String getAccessToken(String username, String password) {
        Response response = authenticate(username, password);
        AuthResponse auth = response.as(AuthResponse.class);
        return auth.getAccessToken();
    }

    public Response getLastResponse() {
        return lastResponse;
    }
}

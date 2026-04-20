package com.cerberus.tests.actions;

import com.cerberus.tests.model.PassengerSearchRequest;
import io.restassured.response.Response;
import lombok.Setter;
import lombok.extern.slf4j.Slf4j;
import net.serenitybdd.annotations.Step;
import net.serenitybdd.rest.SerenityRest;

@Slf4j
public class MHSApiActions {

    private String mhsBaseUrl;

    @Setter
    private String bearerToken;

    public void configure(String mhsBaseUrl) {
        this.mhsBaseUrl = mhsBaseUrl;
    }

    @Step("Check MHS service health")
    public Response checkHealth() {
        log.info("Checking MHS health at {}/api/mhs/health", mhsBaseUrl);
        return SerenityRest
                .given()
                    .baseUri(mhsBaseUrl)
                .when()
                    .get("/api/mhs/health")
                .then()
                    .extract().response();
    }

    @Step("Search passengers with departure port '{0}'")
    public Response searchByDeparturePort(String departurePort) {
        return searchPassengers(
                PassengerSearchRequest.builder()
                        .departurePort(departurePort)
                        .build()
        );
    }

    @Step("Search passengers with first name '{0}' and surname '{1}'")
    public Response searchByName(String firstName, String surname) {
        return searchPassengers(
                PassengerSearchRequest.builder()
                        .firstName(firstName)
                        .surname(surname)
                        .build()
        );
    }

    @Step("Search passengers with no criteria")
    public Response searchAll() {
        return searchPassengers(PassengerSearchRequest.builder().build());
    }

    @Step("Search passengers with criteria")
    public Response searchPassengers(PassengerSearchRequest request) {
        log.info("Searching passengers with criteria: {}", request);

        var spec = SerenityRest.given()
                .baseUri(mhsBaseUrl)
                .contentType("application/json");

        if (bearerToken != null && !bearerToken.isBlank()) {
            spec = spec.header("Authorization", "Bearer " + bearerToken);
        }

        return spec
                .queryParamIfPresent("firstName",    java.util.Optional.ofNullable(request.getFirstName()))
                .queryParamIfPresent("surname",       java.util.Optional.ofNullable(request.getSurname()))
                .queryParamIfPresent("departurePort", java.util.Optional.ofNullable(request.getDeparturePort()))
                .queryParamIfPresent("arrivalPort",   java.util.Optional.ofNullable(request.getArrivalPort()))
                .queryParamIfPresent("voyageCode",    java.util.Optional.ofNullable(request.getVoyageCode()))
                .when()
                    .get("/api/mhs/passengers/search")
                .then()
                    .extract().response();
    }
}

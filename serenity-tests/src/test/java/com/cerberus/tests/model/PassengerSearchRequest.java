package com.cerberus.tests.model;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class PassengerSearchRequest {
    private String firstName;
    private String surname;
    private String departurePort;
    private String arrivalPort;
    private String voyageCode;
    private String bookingReference;
    private String passportNumber;
    private String departureDate;
    private String mode;
}

package com.cerberus.pnr.controller;

import com.cerberus.pnr.dto.HealthResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/pnr")
@Tag(name = "Health", description = "Liveness checks for the PNR service")
public class HealthController {

    @GetMapping("/health")
    @Operation(summary = "Health check", description = "Returns 200 OK when the PNR service is up")
    public ResponseEntity<HealthResponse> health() {
        return ResponseEntity.ok(new HealthResponse("UP", "pnr-service"));
    }
}

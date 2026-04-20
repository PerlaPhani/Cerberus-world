package com.cerberus.mhs.controller;

import com.cerberus.mhs.dto.HealthResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/mhs")
@Tag(name = "Health", description = "Liveness checks for the MHS service")
public class HealthController {

    @GetMapping("/health")
    @Operation(summary = "Health check", description = "Returns 200 OK when the MHS service is up")
    public ResponseEntity<HealthResponse> health() {
        return ResponseEntity.ok(new HealthResponse("UP", "mhs-service"));
    }
}

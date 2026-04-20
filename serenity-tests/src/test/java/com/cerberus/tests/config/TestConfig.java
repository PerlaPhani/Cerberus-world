package com.cerberus.tests.config;

import lombok.Getter;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.PropertySource;

@Getter
@Configuration
@PropertySource("classpath:test.properties")
public class TestConfig {

    @Value("${mhs.base.url:http://localhost:8081}")
    private String mhsBaseUrl;

    @Value("${keycloak.base.url:http://localhost:8080}")
    private String keycloakBaseUrl;

    @Value("${keycloak.realm:cerberus-realm}")
    private String keycloakRealm;

    @Value("${keycloak.client.id:dashboard-client}")
    private String keycloakClientId;

    @Value("${test.default.username:admin}")
    private String defaultUsername;

    @Value("${test.default.password:admin}")
    private String defaultPassword;

    public String getKeycloakTokenUrl() {
        return keycloakBaseUrl + "/auth/realms/" + keycloakRealm
                + "/protocol/openid-connect/token";
    }

    public String getMhsSearchUrl() {
        return mhsBaseUrl + "/api/mhs/passengers/search";
    }

    public String getMhsHealthUrl() {
        return mhsBaseUrl + "/api/mhs/health";
    }
}

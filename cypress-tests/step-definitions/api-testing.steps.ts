import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

let lastResponse: Cypress.Response<any>;
const KEYCLOAK_TOKEN_PATH = '/auth/realms/cerberus-realm/protocol/openid-connect/token';

// ── Given ────────────────────────────────────────────────────────────────────

Given('the MHS service is running at {string}', (baseUrl: string) => {
  Cypress.env('mhsBaseUrl', baseUrl);
});

Given('the Keycloak server is running at {string}', (baseUrl: string) => {
  Cypress.env('keycloakBaseUrl', baseUrl);
});

// ── When ─────────────────────────────────────────────────────────────────────

When('I send a GET request to {string}', (path: string) => {
  const baseUrl = Cypress.env('mhsBaseUrl') ?? 'http://localhost:8081';
  cy.request({
    method: 'GET',
    url: `${baseUrl}${path}`,
    failOnStatusCode: false,
  }).then((resp) => {
    lastResponse = resp;
  });
});

When('I send a POST authentication request with:', (dataTable: any) => {
  const data: Record<string, string> = {};
  dataTable.rows().forEach((row: string[]) => {
    data[row[0]] = row[1];
  });

  const keycloakBase = Cypress.env('keycloakBaseUrl') ?? 'http://localhost:8080';
  const body = new URLSearchParams(data).toString();

  cy.request({
    method:  'POST',
    url:     `${keycloakBase}${KEYCLOAK_TOKEN_PATH}`,
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
    failOnStatusCode: false,
  }).then((resp) => {
    lastResponse = resp;
  });
});

// ── Then ─────────────────────────────────────────────────────────────────────

Then('the response status should be {int}', (status: number) => {
  expect(lastResponse.status).to.equal(status);
});

Then('the response body should contain {string}', (text: string) => {
  expect(JSON.stringify(lastResponse.body)).to.include(text);
});

Then('the response should have service name {string}', (service: string) => {
  expect(lastResponse.body).to.have.property('service', service);
});

Then('the token type should be {string}', (tokenType: string) => {
  expect(lastResponse.body).to.have.property('token_type', tokenType);
});

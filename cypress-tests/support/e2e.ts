// Cypress E2E support file

// Custom command: API-based login (faster than UI login for test setup)
Cypress.Commands.add('apiLogin', (username: string, password: string) => {
  cy.request({
    method: 'POST',
    url: `${Cypress.env('apiUrl')}/auth/login`,
    body: { username, password },
  }).then((response) => {
    window.localStorage.setItem('token', response.body.token);
    window.localStorage.setItem('user', JSON.stringify(response.body.user));
  });
});

// Custom command: Reset test data
Cypress.Commands.add('resetTestData', () => {
  cy.request('POST', `${Cypress.env('apiUrl')}/test/reset`);
});

declare global {
  namespace Cypress {
    interface Chainable {
      apiLogin(username: string, password: string): Chainable<void>;
      resetTestData(): Chainable<void>;
    }
  }
}

export {};

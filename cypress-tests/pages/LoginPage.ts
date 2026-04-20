export class LoginPage {
  private selectors = {
    username:  '[data-testid="login-username"]',
    password:  '[data-testid="login-password"]',
    submit:    '[data-testid="login-submit"]',
    error:     '[data-testid="login-error"]',
    form:      '[data-testid="login-form"]',
  };

  visit() {
    cy.visit('/login');
  }

  enterUsername(username: string) {
    cy.get(this.selectors.username).clear().type(username);
  }

  enterPassword(password: string) {
    cy.get(this.selectors.password).clear().type(password);
  }

  clickSignIn() {
    cy.get(this.selectors.submit).click();
  }

  login(username: string, password: string) {
    this.visit();
    this.enterUsername(username);
    this.enterPassword(password);
    this.clickSignIn();
  }

  getError() {
    return cy.get(this.selectors.error);
  }
}

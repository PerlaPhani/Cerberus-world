export class CerberusAppsPage {
  private selectors = {
    page:      '[data-testid="apps-page"]',
    title:     '[data-testid="apps-title"]',
    username:  '[data-testid="apps-username"]',
    signout:   '[data-testid="apps-signout"]',
    cardGrid:  '[data-testid="apps-card-grid"]',
  };

  appCard(appId: string) {
    return cy.get(`[data-testid="app-card-${appId}"]`);
  }

  appName(appId: string) {
    return cy.get(`[data-testid="app-name-${appId}"]`);
  }

  openApp(appId: string) {
    cy.get(`[data-testid="app-open-${appId}"]`).click();
  }

  getTitle() {
    return cy.get(this.selectors.title);
  }

  getUsername() {
    return cy.get(this.selectors.username);
  }

  getSignOutButton() {
    return cy.get(this.selectors.signout);
  }

  getCardGrid() {
    return cy.get(this.selectors.cardGrid);
  }

  getAppCardByName(name: string) {
    return cy.get(this.selectors.cardGrid).contains(name);
  }

  signOut() {
    cy.get(this.selectors.signout).click();
  }
}

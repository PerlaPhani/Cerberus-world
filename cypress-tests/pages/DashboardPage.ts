export class DashboardPage {
  private selectors = {
    welcome: '[data-testid="dashboard-welcome"]',
    role: '[data-testid="dashboard-role"]',
    itemCount: '[data-testid="dashboard-item-count"]',
  };

  getWelcomeMessage() {
    return cy.get(this.selectors.welcome);
  }

  getRole() {
    return cy.get(this.selectors.role);
  }

  getItemCount() {
    return cy.get(this.selectors.itemCount);
  }
}

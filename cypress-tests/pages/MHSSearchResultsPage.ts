export class MHSSearchResultsPage {
  private selectors = {
    page:      '[data-testid="mhs-results-page"]',
    title:     '[data-testid="results-title"]',
    subtitle:  '[data-testid="results-subtitle"]',
    criteria:  '[data-testid="results-criteria"]',
    table:     '[data-testid="results-table"]',
    tbody:     '[data-testid="results-tbody"]',
    backLink:  '[data-testid="results-back-link"]',
  };

  isVisible() {
    cy.get(this.selectors.page).should('be.visible');
  }

  getCriteriaPanel() {
    return cy.get(this.selectors.criteria);
  }

  getCriteria(key: string) {
    return cy.get(`[data-testid="criteria-${key}"]`);
  }

  getResultsTable() {
    return cy.get(this.selectors.table);
  }

  getResultRows() {
    return cy.get(this.selectors.tbody).find('tr');
  }

  clickBackToSearch() {
    cy.get(this.selectors.backLink).click();
  }

  getSubtitle() {
    return cy.get(this.selectors.subtitle);
  }
}

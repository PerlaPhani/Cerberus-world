export class ItemFormPage {
  private selectors = {
    name: '[data-testid="item-name"]',
    description: '[data-testid="item-description"]',
    price: '[data-testid="item-price"]',
    category: '[data-testid="item-category"]',
    submit: '[data-testid="item-submit"]',
    error: '[data-testid="item-form-error"]',
    success: '[data-testid="item-form-success"]',
  };

  fillForm(data: Record<string, string>) {
    if (data.name) {
      cy.get(this.selectors.name).clear().type(data.name);
    }
    if (data.description) {
      cy.get(this.selectors.description).clear().type(data.description);
    }
    if (data.price) {
      cy.get(this.selectors.price).clear().type(data.price);
    }
    if (data.category) {
      cy.get(this.selectors.category).select(data.category);
    }
  }

  submitForm() {
    cy.get(this.selectors.submit).click();
  }

  getError() {
    return cy.get(this.selectors.error);
  }

  getSuccess() {
    return cy.get(this.selectors.success);
  }
}

export class ItemListPage {
  private selectors = {
    list: '[data-testid="item-list"]',
    search: '[data-testid="item-search"]',
    categoryFilter: '[data-testid="item-category-filter"]',
    addButton: '[data-testid="item-add-btn"]',
    itemCount: '[data-testid="item-count"]',
  };

  visit() {
    cy.visit('/items');
  }

  searchItems(term: string) {
    cy.get(this.selectors.search).clear().type(term);
  }

  filterByCategory(category: string) {
    cy.get(this.selectors.categoryFilter).select(category);
  }

  clickAddItem() {
    cy.get(this.selectors.addButton).click();
  }

  getItemRows() {
    return cy.get(this.selectors.list).find('tbody tr');
  }

  getItemCount() {
    return cy.get(this.selectors.itemCount);
  }

  getItemByName(name: string) {
    return cy.get(this.selectors.list).contains('td', name);
  }

  clickEditItem(id: string) {
    cy.get(`[data-testid="item-edit-${id}"]`).click();
  }

  clickDeleteItem(id: string) {
    cy.get(`[data-testid="item-delete-${id}"]`).click();
  }
}

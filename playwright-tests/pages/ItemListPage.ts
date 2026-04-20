import { Page, Locator } from '@playwright/test';

export class ItemListPage {
  private page: Page;
  private searchInput: Locator;
  private categoryFilter: Locator;
  private addButton: Locator;
  private itemList: Locator;
  private itemCount: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.getByTestId('item-search');
    this.categoryFilter = page.getByTestId('item-category-filter');
    this.addButton = page.getByTestId('item-add-btn');
    this.itemList = page.getByTestId('item-list');
    this.itemCount = page.getByTestId('item-count');
  }

  async visit() {
    await this.page.goto('/items');
  }

  async searchItems(term: string) {
    await this.searchInput.clear();
    await this.searchInput.fill(term);
    await this.page.waitForTimeout(500);
  }

  async filterByCategory(category: string) {
    await this.categoryFilter.selectOption(category);
    await this.page.waitForTimeout(500);
  }

  async clickAddItem() {
    await this.addButton.click();
  }

  async getItemRows() {
    return this.itemList.locator('tbody tr');
  }

  async getItemCountText() {
    return this.itemCount.textContent();
  }

  async isItemVisible(name: string) {
    return this.itemList.getByText(name).isVisible();
  }
}

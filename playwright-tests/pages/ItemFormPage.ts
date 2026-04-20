import { Page, Locator } from '@playwright/test';

export class ItemFormPage {
  private page: Page;
  private nameInput: Locator;
  private descriptionInput: Locator;
  private priceInput: Locator;
  private categorySelect: Locator;
  private submitButton: Locator;
  private successMessage: Locator;
  private errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nameInput = page.getByTestId('item-name');
    this.descriptionInput = page.getByTestId('item-description');
    this.priceInput = page.getByTestId('item-price');
    this.categorySelect = page.getByTestId('item-category');
    this.submitButton = page.getByTestId('item-submit');
    this.successMessage = page.getByTestId('item-form-success');
    this.errorMessage = page.getByTestId('item-form-error');
  }

  async fillForm(data: Record<string, string>) {
    if (data.name) {
      await this.nameInput.clear();
      await this.nameInput.fill(data.name);
    }
    if (data.description) {
      await this.descriptionInput.clear();
      await this.descriptionInput.fill(data.description);
    }
    if (data.price) {
      await this.priceInput.clear();
      await this.priceInput.fill(data.price);
    }
    if (data.category) {
      await this.categorySelect.selectOption(data.category);
    }
  }

  async submitForm() {
    await this.submitButton.click();
  }

  async getSuccessText() {
    return this.successMessage.textContent();
  }

  async getErrorText() {
    return this.errorMessage.textContent();
  }
}

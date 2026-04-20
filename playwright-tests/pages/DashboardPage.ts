import { Page, Locator } from '@playwright/test';

export class DashboardPage {
  private page: Page;
  private welcomeMessage: Locator;
  private roleDisplay: Locator;
  private itemCount: Locator;

  constructor(page: Page) {
    this.page = page;
    this.welcomeMessage = page.getByTestId('dashboard-welcome');
    this.roleDisplay = page.getByTestId('dashboard-role');
    this.itemCount = page.getByTestId('dashboard-item-count');
  }

  async getWelcomeText() {
    return this.welcomeMessage.textContent();
  }

  async getRoleText() {
    return this.roleDisplay.textContent();
  }

  async getItemCountText() {
    return this.itemCount.textContent();
  }

  async isVisible() {
    return this.welcomeMessage.isVisible();
  }
}

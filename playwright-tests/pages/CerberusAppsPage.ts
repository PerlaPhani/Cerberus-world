import { Page, Locator } from '@playwright/test';

export class CerberusAppsPage {
  private page: Page;
  readonly title: Locator;
  readonly cardGrid: Locator;
  readonly signOutButton: Locator;

  constructor(page: Page) {
    this.page         = page;
    this.title        = page.getByTestId('apps-title');
    this.cardGrid     = page.getByTestId('apps-card-grid');
    this.signOutButton = page.getByTestId('apps-signout');
  }

  async getTitleText() {
    return this.title.textContent();
  }

  async clickOpenForApp(appId: string) {
    await this.page.getByTestId(`app-open-${appId}`).click();
  }

  async getAppNames(): Promise<string[]> {
    const cards = this.cardGrid.locator('[data-testid^="app-name-"]');
    return cards.allTextContents();
  }

  async isAppVisible(appName: string): Promise<boolean> {
    const locator = this.cardGrid.locator(`text=${appName}`);
    return locator.isVisible();
  }

  async signOut() {
    await this.signOutButton.click();
  }
}

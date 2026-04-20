import { Page, Locator } from '@playwright/test';

export class MHSSearchPage {
  private page: Page;
  readonly form: Locator;
  readonly submitButton: Locator;
  readonly resetButton: Locator;
  readonly title: Locator;

  constructor(page: Page) {
    this.page         = page;
    this.form         = page.getByTestId('mhs-search-form');
    this.submitButton = page.getByTestId('search-submit');
    this.resetButton  = page.getByTestId('search-reset');
    this.title        = page.getByTestId('mhs-title');
  }

  async isVisible(): Promise<boolean> {
    return this.page.getByTestId('mhs-search-page').isVisible();
  }

  async enterFirstName(value: string) {
    await this.page.getByTestId('search-first-name').fill(value);
  }

  async enterSurname(value: string) {
    await this.page.getByTestId('search-surname').fill(value);
  }

  async enterDeparturePort(value: string) {
    await this.page.getByTestId('search-departure-port').fill(value);
  }

  async enterArrivalPort(value: string) {
    await this.page.getByTestId('search-arrival-port').fill(value);
  }

  async enterVoyageCode(value: string) {
    await this.page.getByTestId('search-voyage-code').fill(value);
  }

  async enterBookingRef(value: string) {
    await this.page.getByTestId('search-booking-ref').fill(value);
  }

  async clickSubmit() {
    await this.submitButton.click();
  }

  async clickReset() {
    await this.resetButton.click();
  }
}

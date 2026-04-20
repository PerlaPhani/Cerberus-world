export class MHSSearchPage {
  private selectors = {
    page:          '[data-testid="mhs-search-page"]',
    title:         '[data-testid="mhs-title"]',
    form:          '[data-testid="mhs-search-form"]',
    mode:          '[data-testid="search-mode"]',
    departureDate: '[data-testid="search-departure-date"]',
    firstName:     '[data-testid="search-first-name"]',
    surname:       '[data-testid="search-surname"]',
    voyageCode:    '[data-testid="search-voyage-code"]',
    bookingRef:    '[data-testid="search-booking-ref"]',
    passport:      '[data-testid="search-passport"]',
    departurePort: '[data-testid="search-departure-port"]',
    arrivalPort:   '[data-testid="search-arrival-port"]',
    submit:        '[data-testid="search-submit"]',
    reset:         '[data-testid="search-reset"]',
    backLink:      '[data-testid="mhs-back-link"]',
  };

  isVisible() {
    cy.get(this.selectors.page).should('be.visible');
  }

  enterFirstName(value: string) {
    cy.get(this.selectors.firstName).clear().type(value);
  }

  enterSurname(value: string) {
    cy.get(this.selectors.surname).clear().type(value);
  }

  enterDeparturePort(value: string) {
    cy.get(this.selectors.departurePort).clear().type(value);
  }

  enterArrivalPort(value: string) {
    cy.get(this.selectors.arrivalPort).clear().type(value);
  }

  enterVoyageCode(value: string) {
    cy.get(this.selectors.voyageCode).clear().type(value);
  }

  enterBookingRef(value: string) {
    cy.get(this.selectors.bookingRef).clear().type(value);
  }

  enterPassport(value: string) {
    cy.get(this.selectors.passport).clear().type(value);
  }

  selectMode(value: string) {
    cy.get(this.selectors.mode).select(value);
  }

  clickSearch() {
    cy.get(this.selectors.submit).click();
  }

  clickReset() {
    cy.get(this.selectors.reset).click();
  }

  getTitle() {
    return cy.get(this.selectors.title);
  }
}

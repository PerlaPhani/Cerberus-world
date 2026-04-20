import { When, Then } from '@badeball/cypress-cucumber-preprocessor';
import { MHSSearchPage } from '../pages/MHSSearchPage';
import { MHSSearchResultsPage } from '../pages/MHSSearchResultsPage';

const searchPage  = new MHSSearchPage();
const resultsPage = new MHSSearchResultsPage();

// ── When ─────────────────────────────────────────────────────────────────────

When('I navigate to the MHS search page', () => {
  cy.get('[data-testid="app-open-mhs"]').click();
  cy.url().should('include', '/search');
  searchPage.isVisible();
});

When('I enter {string} in the departure port field', (port: string) => {
  searchPage.enterDeparturePort(port);
});

When('I enter {string} in the arrival port field', (port: string) => {
  searchPage.enterArrivalPort(port);
});

When('I enter first name {string} and surname {string}',
  (firstName: string, surname: string) => {
    searchPage.enterFirstName(firstName);
    searchPage.enterSurname(surname);
  }
);

When('I click the MHS search button', () => {
  searchPage.clickSearch();
});

// ── Then ─────────────────────────────────────────────────────────────────────

Then('I should be on the MHS search results page', () => {
  cy.url().should('include', '/mhs-searchresults');
  resultsPage.isVisible();
});

Then('the search criteria panel should show departure port as {string}', (port: string) => {
  resultsPage.getCriteriaPanel().should('be.visible');
  resultsPage.getCriteria('departurePort').should('contain.text', port);
});

Then('the results page should be displayed', () => {
  resultsPage.isVisible();
  resultsPage.getResultsTable().should('be.visible');
});

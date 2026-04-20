import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import { LoginPage } from '../pages/LoginPage';
import { CerberusAppsPage } from '../pages/CerberusAppsPage';

const loginPage = new LoginPage();
const appsPage  = new CerberusAppsPage();

// ── Given ────────────────────────────────────────────────────────────────────

Given('I am on the Cerberus World login page', () => {
  loginPage.visit();
});

// ── When ─────────────────────────────────────────────────────────────────────

When('I enter the following credentials:', (dataTable: any) => {
  const data: Record<string, string> = {};
  dataTable.rows().forEach((row: string[]) => {
    data[row[0]] = row[1];
  });
  loginPage.enterUsername(data['username']);
  loginPage.enterPassword(data['password']);
});

When('I click the sign in button', () => {
  loginPage.clickSignIn();
});

When('I am on the cerberus apps page', () => {
  cy.url().should('include', '/cerberus-apps');
});

// ── Then ─────────────────────────────────────────────────────────────────────

Then('I should be redirected to the cerberus apps page', () => {
  cy.url().should('include', '/cerberus-apps');
  appsPage.getCardGrid().should('be.visible');
});

Then('the header should display {string}', (title: string) => {
  appsPage.getTitle().should('contain.text', title);
});

Then('I should see the following applications:', (dataTable: any) => {
  const appNames: string[] = dataTable.rows().map((row: string[]) => row[0]);
  appNames.forEach((name) => {
    appsPage.getAppCardByName(name).should('be.visible');
  });
});

Then('I should see a sign out button', () => {
  appsPage.getSignOutButton().should('be.visible');
});

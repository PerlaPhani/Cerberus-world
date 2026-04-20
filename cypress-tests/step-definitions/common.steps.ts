import { Given } from '@badeball/cypress-cucumber-preprocessor';
import { LoginPage } from '../pages/LoginPage';

const loginPage = new LoginPage();

Given('I am logged in to Cerberus World as {string} with password {string}',
  (username: string, password: string) => {
    loginPage.login(username, password);
    cy.url().should('include', '/cerberus-apps');
  }
);

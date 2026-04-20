import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { LoginPage } from '../pages/LoginPage';
import { CerberusAppsPage } from '../pages/CerberusAppsPage';
import { MHSSearchPage } from '../pages/MHSSearchPage';

const { Given, When, Then } = createBdd();

// ── Given ────────────────────────────────────────────────────────────────────

Given('I am on the Cerberus World login page', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.visit();
  await page.waitForLoadState('networkidle');
});

Given('I am logged in to Cerberus World with username {string} and password {string}',
  async ({ page }, username: string, password: string) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(username, password);
    await page.waitForURL('**/cerberus-apps');
  }
);

Given('I am on the MHS search page', async ({ page }) => {
  const appsPage = new CerberusAppsPage(page);
  await appsPage.clickOpenForApp('mhs');
  await page.waitForURL('**/search');
});

// ── When ─────────────────────────────────────────────────────────────────────

When('I enter the following login credentials:', async ({ page }, dataTable) => {
  const loginPage = new LoginPage(page);
  const data: Record<string, string> = {};
  for (const row of dataTable.rows()) {
    data[row[0]] = row[1];
  }
  await loginPage.enterUsername(data['username']);
  await loginPage.enterPassword(data['password']);
});

When('I submit the login form', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.clickSubmit();
  await page.waitForURL('**/cerberus-apps');
});

When('I click the Open button for {string}', async ({ page }, appName: string) => {
  const appIdMap: Record<string, string> = {
    'Cerberus MHS':    'mhs',
    'Cerberus Voyage': 'roro',
    'PNR Delete':      'pnr',
  };
  const appId = appIdMap[appName] ?? appName.toLowerCase().replace(/\s/g, '-');
  const appsPage = new CerberusAppsPage(page);
  await appsPage.clickOpenForApp(appId);
});

When('I fill in the following search fields:', async ({ page }, dataTable) => {
  const searchPage = new MHSSearchPage(page);
  const data: Record<string, string> = {};
  for (const row of dataTable.rows()) {
    data[row[0]] = row[1];
  }
  if (data['firstName'])     await searchPage.enterFirstName(data['firstName']);
  if (data['surname'])       await searchPage.enterSurname(data['surname']);
  if (data['departurePort']) await searchPage.enterDeparturePort(data['departurePort']);
  if (data['arrivalPort'])   await searchPage.enterArrivalPort(data['arrivalPort']);
  if (data['voyageCode'])    await searchPage.enterVoyageCode(data['voyageCode']);
  if (data['bookingRef'])    await searchPage.enterBookingRef(data['bookingRef']);
});

When('I submit the search form', async ({ page }) => {
  const searchPage = new MHSSearchPage(page);
  await searchPage.clickSubmit();
  await page.waitForURL('**/mhs-searchresults');
});

// ── Then ─────────────────────────────────────────────────────────────────────

Then('I should see the Cerberus World applications dashboard', async ({ page }) => {
  await expect(page).toHaveURL(/\/cerberus-apps/);
  await expect(page.getByTestId('apps-card-grid')).toBeVisible();
});

Then('the header should contain the title {string}', async ({ page }, title: string) => {
  const appsPage = new CerberusAppsPage(page);
  const text = await appsPage.getTitleText();
  expect(text).toContain(title);
});

Then('I should be on the MHS passenger search page', async ({ page }) => {
  await expect(page).toHaveURL(/\/search/);
  await expect(page.getByTestId('mhs-search-page')).toBeVisible();
});

Then('the search form should be visible', async ({ page }) => {
  await expect(page.getByTestId('mhs-search-form')).toBeVisible();
});

Then('I should be on the MHS search results page', async ({ page }) => {
  await expect(page).toHaveURL(/\/mhs-searchresults/);
  await expect(page.getByTestId('mhs-results-page')).toBeVisible();
});

Then('the results page should display search criteria', async ({ page }) => {
  await expect(page.getByTestId('results-criteria')).toBeVisible();
  await expect(page.getByTestId('results-table')).toBeVisible();
});

/** Generated from: features/items-management.feature */
import { test } from "playwright-bdd";

test.describe("Items Management", () => {

  test("User logs in and views the dashboard", async ({ Given, page, When, And, Then }) => {
    await Given("I am on the login page", null, { page });
    await When("I enter username \"admin\" and password \"admin123\"", null, { page });
    await And("I click the login button", null, { page });
    await Then("I should be redirected to the dashboard", null, { page });
    await And("I should see the welcome message for \"admin\"", null, { page });
  });

  test("Create a new item using the form", async ({ Given, page, When, And, Then }) => {
    await Given("I am logged in as \"admin\"", null, { page });
    await When("I navigate to the add item page", null, { page });
    await And("I fill in the following item details:", {"dataTable":{"rows":[{"cells":[{"value":"field"},{"value":"value"}]},{"cells":[{"value":"name"},{"value":"Bluetooth Headphones"}]},{"cells":[{"value":"description"},{"value":"Noise cancelling"}]},{"cells":[{"value":"price"},{"value":"79.99"}]},{"cells":[{"value":"category"},{"value":"Electronics"}]}]}}, { page });
    await And("I submit the form", null, { page });
    await Then("I should see a success message", null, { page });
    await And("\"Bluetooth Headphones\" should appear in the items list", null, { page });
  });

  test("View and search items in the item list", async ({ Given, page, And, When, Then }) => {
    await Given("I am logged in as \"user\"", null, { page });
    await And("I am on the items page", null, { page });
    await When("I search for \"Laptop\"", null, { page });
    await Then("I should see items matching \"Laptop\"", null, { page });
    await And("the search results count should be greater than 0", null, { page });
  });

});

// == technical section ==

test.use({
  $test: ({}, use) => use(test),
  $uri: ({}, use) => use("features/items-management.feature"),
  $bddFileMeta: ({}, use) => use(bddFileMeta),
});

const bddFileMeta = {
  "User logs in and views the dashboard": {"pickleLocation":"6:3"},
  "Create a new item using the form": {"pickleLocation":"13:3"},
  "View and search items in the item list": {"pickleLocation":"26:3"},
};
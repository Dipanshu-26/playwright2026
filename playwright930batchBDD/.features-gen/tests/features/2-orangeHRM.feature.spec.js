// Generated from: tests\features\2-orangeHRM.feature
import { test } from "playwright-bdd";

test.describe('Verify login page of Orange HRM', () => {

  test('Verify valid user login', async ({ Given, When, Then, page }) => { 
    await Given('I navigate to orangeHRM page', null, { page }); 
    await When('I enter valid user id and password', null, { page }); 
    await Then('I click on login button', null, { page }); 
    await Then('Dashboard page should be visible', null, { page }); 
  });

  test('Varify valid user id and pw', async ({ Given, When, Then, page }) => { 
    await Given('I navigate to orangeHRM page', null, { page }); 
    await When('I enter user id "Admin" and password "admin123"', null, { page }); 
    await Then('I click on login button', null, { page }); 
    await Then('Dashboard page should be visible', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\features\\2-orangeHRM.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":2,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I navigate to orangeHRM page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":4,"keywordType":"Action","textWithKeyword":"When I enter valid user id and password","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":5,"keywordType":"Outcome","textWithKeyword":"Then I click on login button","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":6,"keywordType":"Outcome","textWithKeyword":"Then Dashboard page should be visible","stepMatchArguments":[]}]},
  {"pwTestLine":13,"pickleLine":8,"tags":[],"steps":[{"pwStepLine":14,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Given I navigate to orangeHRM page","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"When I enter user id \"Admin\" and password \"admin123\"","stepMatchArguments":[{"group":{"start":16,"value":"\"Admin\"","children":[{"start":17,"value":"Admin","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":37,"value":"\"admin123\"","children":[{"start":38,"value":"admin123","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":16,"gherkinStepLine":11,"keywordType":"Outcome","textWithKeyword":"Then I click on login button","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"Then Dashboard page should be visible","stepMatchArguments":[]}]},
]; // bdd-data-end

// Source hash: 5575eb13
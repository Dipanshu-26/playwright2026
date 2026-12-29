// Generated from: tests\features\myFirstBDD.feature
import { test } from "playwright-bdd";

test.describe('Google Search', () => {

  test('Search for Playwright', async ({ Given, When, Then, page }) => { 
    await Given('I am on the Google search page', null, { page }); 
    await When('I search for "Playwright"', null, { page }); 
    await Then('I should see results', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\features\\myFirstBDD.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":2,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I am on the Google search page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":4,"keywordType":"Action","textWithKeyword":"When I search for \"Playwright\"","stepMatchArguments":[{"group":{"start":13,"value":"\"Playwright\"","children":[{"start":14,"value":"Playwright","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":5,"keywordType":"Outcome","textWithKeyword":"Then I should see results","stepMatchArguments":[]}]},
]; // bdd-data-end

// Source hash: 9919b18c
// Generated from: tests\features\4-pomDataDriven.feature
import { test } from "playwright-bdd";

test.describe('Verify Orange HRM Login Page', () => {

  test('SC001 Verify Login Page for valid credentials', async ({ Given, When, Then, And, page }) => { 
    await Given('I navigate to "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login" url', null, { page }); 
    await When('I enter valid uid and pw'); 
    await And('I verify Dashboard'); 
    await Then('I logout and verify login page'); 
  });

  test.describe('SC002 Verify Login Page for valid credentials', () => {

    test('Example #1', async ({ Given, When, Then, And, page }) => { 
      await Given('I navigate to "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login" url', null, { page }); 
      await When('I enter valid Admin and admin123 from example data table', null, { page }); 
      await And('I verify Dashboard'); 
      await Then('I logout and verify login page'); 
    });

    test('Example #2', async ({ Given, When, Then, And, page }) => { 
      await Given('I navigate to "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login" url', null, { page }); 
      await When('I enter valid Admin and admin123 from example data table', null, { page }); 
      await And('I verify Dashboard'); 
      await Then('I logout and verify login page'); 
    });

  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\features\\4-pomDataDriven.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":2,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given I navigate to \"https://opensource-demo.orangehrmlive.com/web/index.php/auth/login\" url","stepMatchArguments":[{"group":{"start":14,"value":"\"https://opensource-demo.orangehrmlive.com/web/index.php/auth/login\"","children":[{"start":15,"value":"https://opensource-demo.orangehrmlive.com/web/index.php/auth/login","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":8,"gherkinStepLine":4,"keywordType":"Action","textWithKeyword":"When I enter valid uid and pw","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And I verify Dashboard","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then I logout and verify login page","stepMatchArguments":[]}]},
  {"pwTestLine":15,"pickleLine":17,"tags":[],"steps":[{"pwStepLine":16,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given I navigate to \"https://opensource-demo.orangehrmlive.com/web/index.php/auth/login\" url","stepMatchArguments":[{"group":{"start":14,"value":"\"https://opensource-demo.orangehrmlive.com/web/index.php/auth/login\"","children":[{"start":15,"value":"https://opensource-demo.orangehrmlive.com/web/index.php/auth/login","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":17,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When I enter valid Admin and admin123 from example data table","stepMatchArguments":[{"group":{"start":14,"value":"Admin"},"parameterTypeName":"word"},{"group":{"start":24,"value":"admin123"},"parameterTypeName":"word"}]},{"pwStepLine":18,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"And I verify Dashboard","stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Then I logout and verify login page","stepMatchArguments":[]}]},
  {"pwTestLine":22,"pickleLine":18,"tags":[],"steps":[{"pwStepLine":23,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given I navigate to \"https://opensource-demo.orangehrmlive.com/web/index.php/auth/login\" url","stepMatchArguments":[{"group":{"start":14,"value":"\"https://opensource-demo.orangehrmlive.com/web/index.php/auth/login\"","children":[{"start":15,"value":"https://opensource-demo.orangehrmlive.com/web/index.php/auth/login","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":24,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When I enter valid Admin and admin123 from example data table","stepMatchArguments":[{"group":{"start":14,"value":"Admin"},"parameterTypeName":"word"},{"group":{"start":24,"value":"admin123"},"parameterTypeName":"word"}]},{"pwStepLine":25,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"And I verify Dashboard","stepMatchArguments":[]},{"pwStepLine":26,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Then I logout and verify login page","stepMatchArguments":[]}]},
]; // bdd-data-end

// Source hash: ecb86009
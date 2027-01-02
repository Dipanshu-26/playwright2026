// Generated from: tests\features\3-contactUs.feature
import { test } from "playwright-bdd";

test.describe('Verify contact us page', () => {

  test('SC003-Verify contact us page for valid login', async ({ Given, When, Then, And, page }) => { 
    await Given('I navigate to contact us page', null, { page }); 
    await When('I enter the information from data table2', {"dataTable":{"rows":[{"cells":[{"value":"fn"},{"value":"ln"},{"value":"email"},{"value":"msg"}]},{"cells":[{"value":"ravi"},{"value":"sen"},{"value":"ravi@gmail.com"},{"value":"i am learning javascript"}]},{"cells":[{"value":"abc"},{"value":"abcabc"},{"value":"abc@gmail.com"},{"value":"i am learning postman"}]}]}}, { page }); 
    await Then('I login click on submit button', null, { page }); 
    await And('I verify for validation message', null, { page }); 
  });

  test.describe('SC004-Verify contact us page for valid login', () => {

    test('Example #1', async ({ Given, When, Then, And, page }) => { 
      await Given('I navigate to contact us page', null, { page }); 
      await When('I enter the information from examples ravi,sen,ravi@gmail.com and "i am learning javascript"', null, { page }); 
      await Then('I login click on submit button', null, { page }); 
      await And('I verify for validation message', null, { page }); 
    });

    test('Example #2', async ({ Given, When, Then, And, page }) => { 
      await Given('I navigate to contact us page', null, { page }); 
      await When('I enter the information from examples abc,abcabc,abc@gmail.com and "i am learning postman"', null, { page }); 
      await Then('I login click on submit button', null, { page }); 
      await And('I verify for validation message', null, { page }); 
    });

    test('Example #3', async ({ Given, When, Then, And, page }) => { 
      await Given('I navigate to contact us page', null, { page }); 
      await When('I enter the information from examples xyz,xyzxyz,xyz@gmail.com and "i am learning cypress"', null, { page }); 
      await Then('I login click on submit button', null, { page }); 
      await And('I verify for validation message', null, { page }); 
    });

  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\features\\3-contactUs.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":21,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":22,"keywordType":"Context","textWithKeyword":"Given I navigate to contact us page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":23,"keywordType":"Action","textWithKeyword":"When I enter the information from data table2","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":27,"keywordType":"Outcome","textWithKeyword":"Then I login click on submit button","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":28,"keywordType":"Outcome","textWithKeyword":"And I verify for validation message","stepMatchArguments":[]}]},
  {"pwTestLine":15,"pickleLine":38,"tags":[],"steps":[{"pwStepLine":16,"gherkinStepLine":32,"keywordType":"Context","textWithKeyword":"Given I navigate to contact us page","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":33,"keywordType":"Action","textWithKeyword":"When I enter the information from examples ravi,sen,ravi@gmail.com and \"i am learning javascript\"","stepMatchArguments":[{"group":{"start":38,"value":"ravi"},"parameterTypeName":"word"},{"group":{"start":43,"value":"sen"},"parameterTypeName":"word"},{"group":{"start":47,"value":"ravi@gmail.com"},"parameterTypeName":"word"},{"group":{"start":66,"value":"\"i am learning javascript\"","children":[{"start":67,"value":"i am learning javascript","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":18,"gherkinStepLine":34,"keywordType":"Outcome","textWithKeyword":"Then I login click on submit button","stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":35,"keywordType":"Outcome","textWithKeyword":"And I verify for validation message","stepMatchArguments":[]}]},
  {"pwTestLine":22,"pickleLine":39,"tags":[],"steps":[{"pwStepLine":23,"gherkinStepLine":32,"keywordType":"Context","textWithKeyword":"Given I navigate to contact us page","stepMatchArguments":[]},{"pwStepLine":24,"gherkinStepLine":33,"keywordType":"Action","textWithKeyword":"When I enter the information from examples abc,abcabc,abc@gmail.com and \"i am learning postman\"","stepMatchArguments":[{"group":{"start":38,"value":"abc"},"parameterTypeName":"word"},{"group":{"start":42,"value":"abcabc"},"parameterTypeName":"word"},{"group":{"start":49,"value":"abc@gmail.com"},"parameterTypeName":"word"},{"group":{"start":67,"value":"\"i am learning postman\"","children":[{"start":68,"value":"i am learning postman","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":25,"gherkinStepLine":34,"keywordType":"Outcome","textWithKeyword":"Then I login click on submit button","stepMatchArguments":[]},{"pwStepLine":26,"gherkinStepLine":35,"keywordType":"Outcome","textWithKeyword":"And I verify for validation message","stepMatchArguments":[]}]},
  {"pwTestLine":29,"pickleLine":40,"tags":[],"steps":[{"pwStepLine":30,"gherkinStepLine":32,"keywordType":"Context","textWithKeyword":"Given I navigate to contact us page","stepMatchArguments":[]},{"pwStepLine":31,"gherkinStepLine":33,"keywordType":"Action","textWithKeyword":"When I enter the information from examples xyz,xyzxyz,xyz@gmail.com and \"i am learning cypress\"","stepMatchArguments":[{"group":{"start":38,"value":"xyz"},"parameterTypeName":"word"},{"group":{"start":42,"value":"xyzxyz"},"parameterTypeName":"word"},{"group":{"start":49,"value":"xyz@gmail.com"},"parameterTypeName":"word"},{"group":{"start":67,"value":"\"i am learning cypress\"","children":[{"start":68,"value":"i am learning cypress","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":32,"gherkinStepLine":34,"keywordType":"Outcome","textWithKeyword":"Then I login click on submit button","stepMatchArguments":[]},{"pwStepLine":33,"gherkinStepLine":35,"keywordType":"Outcome","textWithKeyword":"And I verify for validation message","stepMatchArguments":[]}]},
]; // bdd-data-end

// Source hash: 492eb13a
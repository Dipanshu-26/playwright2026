Feature: Verify Orange HRM Login Page
    Scenario: SC001 Verify Login Page for valid credentials
        Given I navigate to "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login" url
        When I enter valid uid and pw
        #Then I click on orange hrm login button
        And I verify Dashboard
        Then I logout and verify login page

    Scenario Outline: SC002 Verify Login Page for valid credentials
        Given I navigate to "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login" url
        When I enter valid <uid> and <pw> from example data table
        #Then I click on orange hrm login button
        And I verify Dashboard
        Then I logout and verify login page
        Examples:
            | uid   | pw       |
            | Admin | admin123 |
            | Admin | admin123 |


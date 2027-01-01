Feature: Verify contact us page

    # Scenario: SC001-Verify contact us page for valid login
    #     Given I navigate to contact us page
    #     When I enter the information
    #     Then I login click on submit button
    #     And I verify for validation message

    # Scenario: SC002-Verify contact us page for valid login
    #     Given I navigate to contact us page
    #     When I enter the information from data table
    #         | fn    | ravi                     |
    #         | ln    | sen                      |
    #         | email | ravi@gmail.com           |
    #         | msg   | i am learning javascript |

    #     Then I login click on submit button
    #     And I verify for validation message


    Scenario: SC003-Verify contact us page for valid login
        Given I navigate to contact us page
        When I enter the information from data table2
            | fn   | ln     | email          | msg                      |
            | ravi | sen    | ravi@gmail.com | i am learning javascript |
            | abc  | abcabc | abc@gmail.com  | i am learning postman    |
        Then I login click on submit button
        And I verify for validation message


    Scenario Outline: SC004-Verify contact us page for valid login
        Given I navigate to contact us page
        When I enter the information from examples <fn>,<ln>,<email> and "<msg>"
        Then I login click on submit button
        And I verify for validation message
        Examples:
            | fn   | ln     | email          | msg                      |
            | ravi | sen    | ravi@gmail.com | i am learning javascript |
            | abc  | abcabc | abc@gmail.com  | i am learning postman    |
            | xyz  | xyzxyz | xyz@gmail.com  | i am learning cypress    |

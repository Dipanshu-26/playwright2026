Feature: Verify login page of Orange HRM
    Scenario: Verify valid user login
        Given I navigate to orangeHRM page
        When I enter valid user id and password
        Then I click on login button
        Then Dashboard page should be visible
    
    Scenario: Varify valid user id and pw 
        Given I navigate to orangeHRM page
        When I enter user id "Admin" and password "admin123"
        Then I click on login button
        Then Dashboard page should be visible



    


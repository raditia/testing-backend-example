Feature: User test

  Scenario: Login with valid credentials
    Given I have a registered user with email "bob@example.com" and password "securepass"
    When I login with email "bob@example.com" and password "securepass"
    Then I should receive a successful login response
    And the response should contain a JWT token

  Scenario: Fail find user by user Id
    Given the database is clean
    When I try to find user with id "18"
    Then I should receive an unauthorized response

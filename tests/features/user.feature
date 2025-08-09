Feature: User API

  Background:
    Given the database is clean

  Scenario: Register a new user
    When I register a user with username "alice", email "alice@example.com", and password "password123"
    Then I should receive a successful registration response
    And the response should contain a user with username "alice"
    And the response should contain a JWT token

  Scenario: Login with valid credentials
    Given I have a registered user with email "bob@example.com" and password "securepass"
    When I login with email "bob@example.com" and password "securepass"
    Then I should receive a successful login response
    And the response should contain a JWT token

  Scenario: Login with invalid credentials
    Given I have a registered user with email "bob@example.com" and password "securepass"
    When I login with email "bob@example.com" and password "wrongpassword"
    Then I should receive an unauthorized response

  Scenario: Get user profile with valid token
    Given I have a registered and logged in user
    When I request my profile with a valid token
    Then I should receive my user profile
    And the profile should contain my user information

  Scenario: Get user profile without token
    When I request my profile without a token
    Then I should receive an unauthorized response

  Scenario: Get all users (protected endpoint)
    Given I have a registered and logged in user
    And there are multiple users in the system
    When I request all users with a valid token
    Then I should receive a list of users

  Scenario: Update user information
    Given I have a registered and logged in user
    When I update my username to "updateduser"
    Then I should receive a successful update response
    And my username should be updated to "updateduser"

  Scenario: Delete user account
    Given I have a registered and logged in user
    When I delete my user account
    Then I should receive a successful deletion response
    And my user should no longer exist in the system

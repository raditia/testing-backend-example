Feature: Health Check API

  Scenario: Check server health
    When I request the health endpoint
    Then I should receive a successful health response
    And the response should indicate the server is running

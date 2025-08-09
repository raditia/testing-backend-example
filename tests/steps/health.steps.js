const { When, Then } = require('@cucumber/cucumber');
const request = require('supertest');
const assert = require('assert');

When('I request the health endpoint', async function () {
  this.lastResponse = await request(this.app)
    .get('/health');
});

Then('I should receive a successful health response', function () {
  assert.strictEqual(this.lastResponse.statusCode, 200);
});

Then('the response should indicate the server is running', function () {
  assert(this.lastResponse.body.message);
  assert.strictEqual(this.lastResponse.body.message, 'Server is running!');
});
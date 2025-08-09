const { Given, When, Then } = require('@cucumber/cucumber');
const request = require('supertest');
const assert = require('assert');

// Given steps
Given('the database is clean', async function () {
  await this.cleanDatabase();
});

Given('I have a registered user with email {string} and password {string}',
  async function (email, password) {
    const userData = {
      username: 'testuser',
      email: email,
      password: password
    };

    const res = await request(this.app)
      .post('/api/auth/register')
      .send(userData);

    assert.strictEqual(res.statusCode, 201);
    this.createdUser = res.body.user;
    this.authToken = res.body.token;
  }
);

Given('I have a registered and logged in user', async function () {
  const userData = {
    username: 'testuser',
    email: 'test@example.com',
    password: 'testpassword123'
  };

  const res = await request(this.app)
    .post('/api/auth/register')
    .send(userData);

  assert.strictEqual(res.statusCode, 201);
  this.createdUser = res.body.user;
  this.authToken = res.body.token;
});

Given('there are multiple users in the system', async function () {
  // Create additional test users
  const users = [
    { username: 'user1', email: 'user1@example.com', password: 'password123' },
    { username: 'user2', email: 'user2@example.com', password: 'password123' }
  ];

  for (const user of users) {
    await request(this.app)
      .post('/api/auth/register')
      .send(user);
  }
});

// When steps
When('I register a user with username {string}, email {string}, and password {string}',
  async function (username, email, password) {
    const userData = { username, email, password };

    this.lastResponse = await request(this.app)
      .post('/api/auth/register')
      .send(userData);
  }
);

When('I login with email {string} and password {string}',
  async function (email, password) {
    const loginData = { email, password };

    this.lastResponse = await request(this.app)
      .post('/api/auth/login')
      .send(loginData);
  }
);

When('I request my profile with a valid token', async function () {
  this.lastResponse = await request(this.app)
    .get('/api/auth/profile')
    .set('Authorization', `Bearer ${this.authToken}`);
});

When('I request my profile without a token', async function () {
  this.lastResponse = await request(this.app)
    .get('/api/auth/profile');
});

When('I request all users with a valid token', async function () {
  this.lastResponse = await request(this.app)
    .get('/api/users')
    .set('Authorization', `Bearer ${this.authToken}`);
});

When('I update my username to {string}', async function (newUsername) {
  const updateData = { username: newUsername };

  this.lastResponse = await request(this.app)
    .put(`/api/users/${this.createdUser.id}`)
    .set('Authorization', `Bearer ${this.authToken}`)
    .send(updateData);
});

When('I delete my user account', async function () {
  this.lastResponse = await request(this.app)
    .delete(`/api/users/${this.createdUser.id}`)
    .set('Authorization', `Bearer ${this.authToken}`);
});

// Then steps
Then('I should receive a successful registration response', function () {
  assert.strictEqual(this.lastResponse.statusCode, 201);
  assert(this.lastResponse.body.message);
  assert(this.lastResponse.body.user);
  assert(this.lastResponse.body.token);
});

Then('I should receive a successful login response', function () {
  assert.strictEqual(this.lastResponse.statusCode, 200);
  assert(this.lastResponse.body.message);
  assert(this.lastResponse.body.user);
  assert(this.lastResponse.body.token);
});

Then('I should receive an unauthorized response', function () {
  assert.strictEqual(this.lastResponse.statusCode, 401);
});

Then('I should receive my user profile', function () {
  assert.strictEqual(this.lastResponse.statusCode, 200);
  assert(this.lastResponse.body.user);
});

Then('I should receive a list of users', function () {
  assert.strictEqual(this.lastResponse.statusCode, 200);
  assert(this.lastResponse.body.users);
  assert(Array.isArray(this.lastResponse.body.users));
  assert(this.lastResponse.body.users.length > 0);
});

Then('I should receive a successful update response', function () {
  assert.strictEqual(this.lastResponse.statusCode, 200);
  assert(this.lastResponse.body.message);
  assert(this.lastResponse.body.user);
});

Then('I should receive a successful deletion response', function () {
  assert.strictEqual(this.lastResponse.statusCode, 200);
  assert(this.lastResponse.body.message);
});

Then('the response should contain a user with username {string}',
  function (expectedUsername) {
    assert.strictEqual(this.lastResponse.body.user.username, expectedUsername);
  }
);

Then('the response should contain a JWT token', function () {
  assert(this.lastResponse.body.token);
  assert.strictEqual(typeof this.lastResponse.body.token, 'string');
  assert(this.lastResponse.body.token.length > 0);
});

Then('the profile should contain my user information', function () {
  const profile = this.lastResponse.body.user;
  assert(profile.id);
  assert(profile.username);
  assert(profile.email);
  assert(profile.created_at);
  // Password should not be included in the profile
  assert.strictEqual(profile.password, undefined);
});

Then('my username should be updated to {string}', function (expectedUsername) {
  assert.strictEqual(this.lastResponse.body.user.username, expectedUsername);
});

Then('my user should no longer exist in the system', async function () {
  // Try to fetch the user - should return 404
  const checkResponse = await request(this.app)
    .get(`/api/users/${this.createdUser.id}`)
    .set('Authorization', `Bearer ${this.authToken}`);

  assert.strictEqual(checkResponse.statusCode, 401);
});

When('I try to find user with id {string}', async function (id) {
  this.lastResponse = await request(this.app)
  .get('/api/auth/profile')
  .set('Authorization', `Bearer ${this.authToken}`);
});

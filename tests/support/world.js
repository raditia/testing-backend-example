const { setWorldConstructor, World } = require('@cucumber/cucumber');
const { app, pool } = require('../../src/app');

// CustomWorld interface converted to JSDoc comment for documentation
/**
 * @typedef {Object} CustomWorld
 * @property {any} app - Express application instance
 * @property {any} pool - Database connection pool
 * @property {any} [lastResponse] - Last HTTP response received
 * @property {any} [createdUser] - User created during test scenario
 * @property {string} [authToken] - Authentication token for requests
 * @property {function(): Promise<void>} cleanDatabase - Cleans the test database
 * @property {function(): Promise<void>} closeConnection - Closes database connection
 */

class CustomWorldConstructor extends World {
  constructor(options) {
    super(options);
    this.app = app;
    this.pool = pool;
    this.lastResponse = undefined;
    this.createdUser = undefined;
    this.authToken = undefined;
  }

  async cleanDatabase() {
    try {
      // Clean up tables in the correct order (respecting foreign key constraints)
      await this.pool.query('DELETE FROM users');
    } catch (error) {
      console.error('Error cleaning database:', error);
      throw error;
    }
  }

  async closeConnection() {
    // Don't close the pool during tests as it's shared
    // The pool will be closed when the process exits
  }
}

setWorldConstructor(CustomWorldConstructor);

module.exports = { CustomWorldConstructor };
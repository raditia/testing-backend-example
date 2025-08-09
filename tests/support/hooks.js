const { Before, After, BeforeAll, AfterAll } = require('@cucumber/cucumber');

BeforeAll(async function () {
  // Global setup - ensure test database is ready
  console.log('🧪 Starting Cucumber tests...');
  
  // Set test environment
  process.env.NODE_ENV = 'test';
  
  // You could set up a test database here if needed
  // For now, we'll use the same database but clean it before each scenario
});

Before(async function () {
  // Clean database before each scenario
  await this.cleanDatabase();
});

After(async function () {
  // Clean up after each scenario if needed
  // The database is already cleaned before each test
});

AfterAll(async function () {
  console.log('✅ Cucumber tests completed');
  
  // Close database connections
  const { pool } = require('../../src/app');
  await pool.end();
  
  // Give a moment for cleanup
  await new Promise(resolve => setTimeout(resolve, 100));
});
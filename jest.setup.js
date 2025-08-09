// This file contains setup code that will run before each test
process.env.NODE_ENV = 'test';

// Silence console logs during tests
global.console = {
  ...console,
  log: jest.fn(),
  info: jest.fn(),
  error: jest.fn(),
  warn: jest.fn(),
};

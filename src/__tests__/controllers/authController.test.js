const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const authController = require('../../controllers/authController');
const User = require('../../models/User');

// Mock dependencies
jest.mock('bcryptjs');
jest.mock('jsonwebtoken');
jest.mock('../../models/User');

describe('Auth Controller', () => {
  let req;
  let res;

  beforeEach(() => {
    // Reset mocks
    jest.clearAllMocks();

    // Setup request and response objects
    req = {
      body: {}
    };

    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };

    // Mock environment variables
    process.env.JWT_SECRET = 'test-secret';
    process.env.JWT_EXPIRES_IN = '1h';
    process.env.BCRYPT_SALT_ROUNDS = '10';
  });

  describe('register', () => {
    it('should register a new user successfully', async () => {
      // Arrange
      req.body = {
        username: 'newuser',
        email: 'newuser@example.com',
        password: 'password123'
      };

      // Mock User model methods
      User.findByEmail.mockResolvedValue(null);
      User.findByUsername.mockResolvedValue(null);

      // Mock bcrypt
      bcrypt.hash.mockResolvedValue('hashed_password');

      // Mock the created user
      const mockUser = {
        id: 1,
        username: 'newuser',
        email: 'newuser@example.com',
        created_at: new Date(),
        updated_at: new Date()
      };
      User.create.mockResolvedValue(mockUser);

      // Mock JWT
      const mockToken = 'mock.jwt.token';
      jwt.sign.mockReturnValue(mockToken);

      // Act
      await authController.register(req, res);

      // Assert
      expect(User.findByEmail).toHaveBeenCalledWith('newuser@example.com');
      expect(User.findByUsername).toHaveBeenCalledWith('newuser');
      expect(bcrypt.hash).toHaveBeenCalled();
      expect(User.create).toHaveBeenCalledWith({
        username: 'newuser',
        email: 'newuser@example.com',
        password: 'hashed_password'
      });
      expect(jwt.sign).toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
        message: 'User registered successfully',
        token: mockToken
      }));
    });

    it('should return 400 if username, email, or password is missing', async () => {
      // Arrange - empty request body

      // Act
      await authController.register(req, res);

      // Assert
      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Username, email, and password are required'
      });
    });

    it('should return 400 if email already exists', async () => {
      // Arrange
      req.body = {
        username: 'newuser',
        email: 'existing@example.com',
        password: 'password123'
      };

      // Mock existing user with same email
      User.findByEmail.mockResolvedValue({
        id: 1,
        email: 'existing@example.com'
      });

      // Act
      await authController.register(req, res);

      // Assert
      expect(User.findByEmail).toHaveBeenCalledWith('existing@example.com');
      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        message: 'User already exists with this email'
      });
    });

    it('should return 400 if username already exists', async () => {
      // Arrange
      req.body = {
        username: 'existinguser',
        email: 'new@example.com',
        password: 'password123'
      };

      // Mock: email doesn't exist but username does
      User.findByEmail.mockResolvedValue(null);
      User.findByUsername.mockResolvedValue({
        id: 1,
        username: 'existinguser'
      });

      // Act
      await authController.register(req, res);

      // Assert
      expect(User.findByEmail).toHaveBeenCalledWith('new@example.com');
      expect(User.findByUsername).toHaveBeenCalledWith('existinguser');
      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Username already taken'
      });
    });
  });

  describe('login', () => {
    it('should login successfully with valid credentials', async () => {
      // Arrange
      req.body = {
        email: 'user@example.com',
        password: 'password123'
      };

      const mockUser = {
        id: 1,
        email: 'user@example.com',
        username: 'testuser',
        password: 'hashed_password',
        created_at: new Date(),
        updated_at: new Date()
      };

      User.findByEmail.mockResolvedValue(mockUser);
      bcrypt.compare.mockResolvedValue(true);

      const mockToken = 'mock.jwt.token';
      jwt.sign.mockReturnValue(mockToken);

      // Act
      await authController.login(req, res);

      // Assert
      expect(User.findByEmail).toHaveBeenCalledWith('user@example.com');
      expect(bcrypt.compare).toHaveBeenCalledWith('password123', 'hashed_password');
      expect(jwt.sign).toHaveBeenCalled();
      expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
        message: 'Login successful',
        token: mockToken
      }));
    });

    it('should return 400 if email or password is missing', async () => {
      // Act
      await authController.login(req, res);

      // Assert
      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Email and password are required'
      });
    });

    it('should return 401 if user not found', async () => {
      // Arrange
      req.body = {
        email: 'nonexistent@example.com',
        password: 'password123'
      };

      User.findByEmail.mockResolvedValue(null);

      // Act
      await authController.login(req, res);

      // Assert
      expect(User.findByEmail).toHaveBeenCalledWith('nonexistent@example.com');
      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Invalid credentials'
      });
    });

    it('should return 401 if password is incorrect', async () => {
      // Arrange
      req.body = {
        email: 'user@example.com',
        password: 'wrongpassword'
      };

      const mockUser = {
        id: 1,
        email: 'user@example.com',
        password: 'hashed_password'
      };

      User.findByEmail.mockResolvedValue(mockUser);
      bcrypt.compare.mockResolvedValue(false);

      // Act
      await authController.login(req, res);

      // Assert
      expect(User.findByEmail).toHaveBeenCalledWith('user@example.com');
      expect(bcrypt.compare).toHaveBeenCalledWith('wrongpassword', 'hashed_password');
      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({
        message: 'Invalid credentials'
      });
    });
  });
});

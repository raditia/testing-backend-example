const jwt = require('jsonwebtoken');
const authMiddleware = require('../../middleware/auth');
const User = require('../../models/User');

// Mock dependencies
jest.mock('jsonwebtoken');
jest.mock('../../models/User');

describe('Auth Middleware', () => {
  let req;
  let res;
  let next;

  beforeEach(() => {
    // Reset mocks
    jest.clearAllMocks();

    // Setup request and response objects
    req = {
      headers: {},
      cookies: {}
    };

    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };

    next = jest.fn();

    // Mock environment variables
    process.env.JWT_SECRET = 'test-secret';
  });

  it('should call next() when valid token is provided in Authorization header', async () => {
    // Arrange
    const userId = 1;
    const mockUser = { id: userId, username: 'testuser' };
    const mockToken = 'Bearer valid.token.here';

    req.headers.authorization = mockToken;

    // Mock jwt.verify to return decoded payload directly
    jwt.verify.mockReturnValue({ userId });

    // Mock User.findById to resolve with mockUser
    User.findById.mockResolvedValue(mockUser);

    // Act
    await authMiddleware.authenticateToken(req, res, next);

    // Assert
    expect(jwt.verify).toHaveBeenCalledWith('valid.token.here', process.env.JWT_SECRET);
    expect(User.findById).toHaveBeenCalledWith(userId);
    expect(req.user).toEqual(mockUser);
    expect(next).toHaveBeenCalled();
  });

  it('should return 401 when no token is provided', async () => {
    // Act
    await authMiddleware.authenticateToken(req, res, next);

    // Assert
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ message: 'Access token required' });
    expect(next).not.toHaveBeenCalled();
  });

  it('should return 401 when token is invalid', async () => {
    // Arrange
    req.headers.authorization = 'Bearer invalid.token';
    jwt.verify.mockImplementation(() => { throw { name: 'JsonWebTokenError' }; });

    // Act
    await authMiddleware.authenticateToken(req, res, next);

    // Assert
    expect(jwt.verify).toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ message: 'Invalid token' });
    expect(next).not.toHaveBeenCalled();
  });

  it('should return 500 when user not found', async () => {
    // Arrange
    const userId = 999; // Non-existent user
    req.headers.authorization = 'Bearer valid.token.here';

    // Mock jwt.verify to return decoded payload directly
    jwt.verify.mockReturnValue({ userId });

    jwt.verify.mockImplementation((token, secret, callback) => {
      callback(null, { userId });
    });

    User.findById.mockResolvedValue(null);

    // Act
    await authMiddleware.authenticateToken(req, res, next);

    // Assert
    expect(jwt.verify).toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ message: 'Internal server error' });
    expect(next).not.toHaveBeenCalled();
  });
});

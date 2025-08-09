const userController = require('../../controllers/userController');
const User = require('../../models/User');

// Mock the User model
jest.mock('../../models/User');

describe('User Controller', () => {
  let req;
  let res;

  beforeEach(() => {
    // Reset mocks
    jest.clearAllMocks();

    // Setup request and response objects
    req = {
      params: {},
      body: {},
      user: { id: 1 }
    };

    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
  });

  describe('getAllUsers', () => {
    it('should return all users', async () => {
      // Arrange
      const mockUsers = [
        { id: 1, username: 'user1', email: 'user1@example.com' },
        { id: 2, username: 'user2', email: 'user2@example.com' }
      ];
      User.findAll.mockResolvedValue(mockUsers);

      // Act
      await userController.getAllUsers(req, res);

      // Assert
      expect(User.findAll).toHaveBeenCalled();
      expect(res.json).toHaveBeenCalledWith({ users: mockUsers });
    });

    it('should handle errors', async () => {
      // Arrange
      const errorMessage = 'Database error';
      User.findAll.mockRejectedValue(new Error(errorMessage));

      // Act
      await userController.getAllUsers(req, res);

      // Assert
      expect(User.findAll).toHaveBeenCalled();
      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({ message: 'Internal server error' });
    });
  });

  describe('getUserById', () => {
    it('should return a user when valid ID is provided', async () => {
      // Arrange
      const userId = '1';
      const mockUser = {
        id: 1,
        username: 'testuser',
        email: 'test@example.com',
        password: 'hashedpassword',
        created_at: new Date(),
        updated_at: new Date()
      };

      req.params.id = userId;
      User.findById.mockResolvedValue(mockUser);

      // Act
      await userController.getUserById(req, res);

      // Assert
      expect(User.findById).toHaveBeenCalledWith(userId);
      expect(res.json).toHaveBeenCalledWith({
        user: {
          id: mockUser.id,
          username: mockUser.username,
          email: mockUser.email,
          created_at: mockUser.created_at,
          updated_at: mockUser.updated_at
        }
      });
    });

    it('should return 404 when user is not found', async () => {
      // Arrange
      req.params.id = '999';
      User.findById.mockResolvedValue(null);

      // Act
      await userController.getUserById(req, res);

      // Assert
      expect(User.findById).toHaveBeenCalledWith('999');
      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ message: 'User not found' });
    });

    it('should handle errors', async () => {
      // Arrange
      req.params.id = '1';
      User.findById.mockRejectedValue(new Error('Database error'));

      // Act
      await userController.getUserById(req, res);

      // Assert
      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({ message: 'Internal server error' });
    });
  });

  // Add tests for updateUser
  describe('updateUser', () => {
    it('should update user when valid data is provided', async () => {
      // Arrange
      const userId = '1';
      req.params.id = userId;
      req.user.id = 1;
      req.body = { username: 'updateduser', email: 'updated@example.com' };

      const existingUser = {
        id: 1,
        username: 'oldusername',
        email: 'old@example.com'
      };

      const updatedUser = {
        id: 1,
        username: 'updateduser',
        email: 'updated@example.com',
        created_at: new Date(),
        updated_at: new Date()
      };

      User.findById.mockResolvedValue(existingUser);
      User.findByUsername.mockResolvedValue(null);
      User.findByEmail.mockResolvedValue(null);
      User.update.mockResolvedValue(updatedUser);

      // Act
      await userController.updateUser(req, res);

      // Assert
      expect(User.findById).toHaveBeenCalledWith(userId);
      expect(User.update).toHaveBeenCalledWith(userId, {
        username: 'updateduser',
        email: 'updated@example.com'
      });
      expect(res.json).toHaveBeenCalledWith({
        message: 'User updated successfully',
        user: {
          id: updatedUser.id,
          username: updatedUser.username,
          email: updatedUser.email,
          created_at: updatedUser.created_at,
          updated_at: updatedUser.updated_at
        }
      });
    });

    it('should return 404 when user is not found', async () => {
      // Arrange
      req.params.id = '999';
      User.findById.mockResolvedValue(null);

      // Act
      await userController.updateUser(req, res);

      // Assert
      expect(User.findById).toHaveBeenCalledWith('999');
      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ message: 'User not found' });
    });
  });

  // Add tests for deleteUser
  describe('deleteUser', () => {
    it('should delete user when valid ID is provided', async () => {
      // Arrange
      const userId = '1';
      req.params.id = userId;
      req.user.id = 1;

      const existingUser = {
        id: 1,
        username: 'testuser',
        email: 'test@example.com'
      };

      User.findById.mockResolvedValue(existingUser);
      User.delete.mockResolvedValue(true);

      // Act
      await userController.deleteUser(req, res);

      // Assert
      expect(User.findById).toHaveBeenCalledWith(userId);
      expect(User.delete).toHaveBeenCalledWith(userId);
      expect(res.json).toHaveBeenCalledWith({ message: 'User deleted successfully' });
    });

    it('should return 404 when user is not found', async () => {
      // Arrange
      req.params.id = '999';
      User.findById.mockResolvedValue(null);

      // Act
      await userController.deleteUser(req, res);

      // Assert
      expect(User.findById).toHaveBeenCalledWith('999');
      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ message: 'User not found' });
    });
  });
});

const db = require('../../config/database');
const User = require('../../models/User');

// Mock the database
jest.mock('../../config/database');

describe('User Model', () => {
  beforeEach(() => {
    // Reset all mocks before each test
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('should create a new user', async () => {
      // Arrange
      const userData = {
        username: 'testuser',
        email: 'test@example.com',
        password: 'hashedpassword'
      };

      const mockDbResult = {
        rows: [{
          id: 1,
          username: 'testuser',
          email: 'test@example.com',
          created_at: new Date(),
          updated_at: new Date()
        }]
      };

      db.query.mockResolvedValue(mockDbResult);

      // Act
      const result = await User.create(userData);

      // Assert
      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining('INSERT INTO users'),
        [userData.username, userData.email, userData.password]
      );
      expect(result).toBeInstanceOf(User);
      expect(result.username).toBe(userData.username);
      expect(result.email).toBe(userData.email);
    });

    it('should throw an error if database query fails', async () => {
      // Arrange
      const userData = {
        username: 'testuser',
        email: 'test@example.com',
        password: 'hashedpassword'
      };

      const mockError = new Error('Database error');
      db.query.mockRejectedValue(mockError);

      // Act & Assert
      await expect(User.create(userData)).rejects.toThrow(mockError);
    });
  });

  describe('findById', () => {
    it('should find a user by ID', async () => {
      // Arrange
      const userId = 1;
      const mockUser = {
        id: userId,
        username: 'testuser',
        email: 'test@example.com',
        password: 'hashedpassword',
        created_at: new Date(),
        updated_at: new Date()
      };

      db.query.mockResolvedValue({ rows: [mockUser] });

      // Act
      const result = await User.findById(userId);

      // Assert
      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining('SELECT * FROM users WHERE id = $1'),
        [userId]
      );
      expect(result).toBeInstanceOf(User);
      expect(result.id).toBe(userId);
    });

    it('should return null if user is not found', async () => {
      // Arrange
      const userId = 999;
      db.query.mockResolvedValue({ rows: [] });

      // Act
      const result = await User.findById(userId);

      // Assert
      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining('SELECT * FROM users WHERE id = $1'),
        [userId]
      );
      expect(result).toBeNull();
    });
  });

  describe('findByEmail', () => {
    it('should find a user by email', async () => {
      // Arrange
      const email = 'test@example.com';
      const mockUser = {
        id: 1,
        username: 'testuser',
        email,
        password: 'hashedpassword',
        created_at: new Date(),
        updated_at: new Date()
      };

      db.query.mockResolvedValue({ rows: [mockUser] });

      // Act
      const result = await User.findByEmail(email);

      // Assert
      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining('SELECT * FROM users WHERE email = $1'),
        [email]
      );
      expect(result).toBeInstanceOf(User);
      expect(result.email).toBe(email);
    });

    it('should return null if no user is found with the email', async () => {
      // Arrange
      const email = 'nonexistent@example.com';
      db.query.mockResolvedValue({ rows: [] });

      // Act
      const result = await User.findByEmail(email);

      // Assert
      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining('SELECT * FROM users WHERE email = $1'),
        [email]
      );
      expect(result).toBeNull();
    });
  });

  describe('findByUsername', () => {
    it('should find a user by username', async () => {
      // Arrange
      const username = 'testuser';
      const mockUser = {
        id: 1,
        username,
        email: 'test@example.com',
        password: 'hashedpassword',
        created_at: new Date(),
        updated_at: new Date()
      };

      db.query.mockResolvedValue({ rows: [mockUser] });

      // Act
      const result = await User.findByUsername(username);

      // Assert
      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining('SELECT * FROM users WHERE username = $1'),
        [username]
      );
      expect(result).toBeInstanceOf(User);
      expect(result.username).toBe(username);
    });
  });

  describe('findAll', () => {
    it('should return all users', async () => {
      // Arrange
      const mockUsers = [
        {
          id: 1,
          username: 'user1',
          email: 'user1@example.com',
          created_at: new Date(),
          updated_at: new Date()
        },
        {
          id: 2,
          username: 'user2',
          email: 'user2@example.com',
          created_at: new Date(),
          updated_at: new Date()
        }
      ];

      db.query.mockResolvedValue({ rows: mockUsers });

      // Act
      const result = await User.findAll();

      // Assert
      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining('SELECT id, username, email, created_at, updated_at FROM users')
      );
      expect(result).toHaveLength(2);
      expect(result[0]).toBeInstanceOf(User);
      expect(result[1]).toBeInstanceOf(User);
    });
  });

  describe('update', () => {
    it('should update a user', async () => {
      // Arrange
      const userId = 1;
      const updateData = {
        username: 'updateduser',
        email: 'updated@example.com'
      };

      const mockUpdatedUser = {
        id: userId,
        ...updateData,
        created_at: new Date(),
        updated_at: new Date()
      };

      db.query.mockResolvedValue({ rows: [mockUpdatedUser] });

      // Act
      const result = await User.update(userId, updateData);

      // Assert
      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining('UPDATE users'),
        [updateData.username, updateData.email, userId]
      );
      expect(result).toBeInstanceOf(User);
      expect(result.id).toBe(userId);
      expect(result.username).toBe(updateData.username);
      expect(result.email).toBe(updateData.email);
    });

    it('should return null if user to update is not found', async () => {
      // Arrange
      const userId = 999;
      const updateData = {
        username: 'updateduser',
        email: 'updated@example.com'
      };

      db.query.mockResolvedValue({ rows: [] });

      // Act
      const result = await User.update(userId, updateData);

      // Assert
      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining('UPDATE users'),
        [updateData.username, updateData.email, userId]
      );
      expect(result).toBeNull();
    });
  });

  describe('delete', () => {
    it('should delete a user', async () => {
      // Arrange
      const userId = 1;
      db.query.mockResolvedValue({ rows: [{ id: userId }] });

      // Act
      const result = await User.delete(userId);

      // Assert
      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining('DELETE FROM users WHERE id = $1'),
        [userId]
      );
      expect(result).toBe(true);
    });

    it('should return false if user to delete is not found', async () => {
      // Arrange
      const userId = 999;
      db.query.mockResolvedValue({ rows: [] });

      // Act
      const result = await User.delete(userId);

      // Assert
      expect(db.query).toHaveBeenCalledWith(
        expect.stringContaining('DELETE FROM users WHERE id = $1'),
        [userId]
      );
      expect(result).toBe(false);
    });
  });
});

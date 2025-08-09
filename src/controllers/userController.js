const User = require('../models/User');

// Get all users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll();
    res.json({ users });
  } catch (error) {
    console.error('Get all users error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Get user by ID
const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Return user data without password
    res.json({
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        created_at: user.created_at,
        updated_at: user.updated_at,
      },
    });
  } catch (error) {
    console.error('Get user by ID error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Update user
const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { username, email } = req.body;

    // Check if user exists
    const existingUser = await User.findById(id);
    if (!existingUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if the current user is updating their own profile or is admin
    if (req.user.id !== parseInt(id)) {
      return res.status(403).json({ message: 'Unauthorized to update this user' });
    }

    // Validation
    if (!username && !email) {
      return res.status(400).json({ message: 'At least one field (username or email) is required' });
    }

    // Check if username is already taken (if updating username)
    if (username && username !== existingUser.username) {
      const usernameExists = await User.findByUsername(username);
      if (usernameExists) {
        return res.status(400).json({ message: 'Username already taken' });
      }
    }

    // Check if email is already taken (if updating email)
    if (email && email !== existingUser.email) {
      const emailExists = await User.findByEmail(email);
      if (emailExists) {
        return res.status(400).json({ message: 'Email already taken' });
      }
    }

    // Update user
    const updateData = {
      username: username || existingUser.username,
      email: email || existingUser.email,
    };

    const updatedUser = await User.update(id, updateData);

    res.json({
      message: 'User updated successfully',
      user: {
        id: updatedUser.id,
        username: updatedUser.username,
        email: updatedUser.email,
        created_at: updatedUser.created_at,
        updated_at: updatedUser.updated_at,
      },
    });
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Delete user
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if user exists
    const existingUser = await User.findById(id);
    if (!existingUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if the current user is deleting their own profile or is admin
    if (req.user.id !== parseInt(id)) {
      return res.status(403).json({ message: 'Unauthorized to delete this user' });
    }

    // Delete user
    const deleted = await User.delete(id);

    if (deleted) {
      res.json({ message: 'User deleted successfully' });
    } else {
      res.status(400).json({ message: 'Failed to delete user' });
    }
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};

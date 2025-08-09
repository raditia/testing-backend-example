const db = require('../config/database');

class User {
  constructor(userData) {
    this.id = userData.id;
    this.username = userData.username;
    this.email = userData.email;
    this.password = userData.password;
    this.created_at = userData.created_at;
    this.updated_at = userData.updated_at;
  }

  // Create new user
  static async create(userData) {
    const { username, email, password } = userData;
    const query = `
      INSERT INTO users (username, email, password)
      VALUES ($1, $2, $3)
      RETURNING id, username, email, created_at, updated_at
    `;
    
    try {
      const result = await db.query(query, [username, email, password]);
      return new User(result.rows[0]);
    } catch (error) {
      throw error;
    }
  }

  // Find user by ID
  static async findById(id) {
    const query = 'SELECT * FROM users WHERE id = $1';
    
    try {
      const result = await db.query(query, [id]);
      return result.rows[0] ? new User(result.rows[0]) : null;
    } catch (error) {
      throw error;
    }
  }

  // Find user by email
  static async findByEmail(email) {
    const query = 'SELECT * FROM users WHERE email = $1';
    
    try {
      const result = await db.query(query, [email]);
      return result.rows[0] ? new User(result.rows[0]) : null;
    } catch (error) {
      throw error;
    }
  }

  // Find user by username
  static async findByUsername(username) {
    const query = 'SELECT * FROM users WHERE username = $1';
    
    try {
      const result = await db.query(query, [username]);
      return result.rows[0] ? new User(result.rows[0]) : null;
    } catch (error) {
      throw error;
    }
  }

  // Get all users
  static async findAll() {
    const query = 'SELECT id, username, email, created_at, updated_at FROM users ORDER BY created_at DESC';
    
    try {
      const result = await db.query(query);
      return result.rows.map(user => new User(user));
    } catch (error) {
      throw error;
    }
  }

  // Update user
  static async update(id, userData) {
    const { username, email } = userData;
    const query = `
      UPDATE users 
      SET username = $1, email = $2, updated_at = CURRENT_TIMESTAMP
      WHERE id = $3
      RETURNING id, username, email, created_at, updated_at
    `;
    
    try {
      const result = await db.query(query, [username, email, id]);
      return result.rows[0] ? new User(result.rows[0]) : null;
    } catch (error) {
      throw error;
    }
  }

  // Delete user
  static async delete(id) {
    const query = 'DELETE FROM users WHERE id = $1 RETURNING id';
    
    try {
      const result = await db.query(query, [id]);
      return result.rows[0] ? true : false;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = User;

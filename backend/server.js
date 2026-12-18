/**
 * server.js - Node.js + Express + mysql2 backend API
 * MySQL API Bridge: Full-stack CRUD prototype
 */

import express from 'express';
import mysql from 'mysql2/promise';
import cors from 'cors';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Database connection pool using mysql2/promise
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Middleware
app.use(cors());
app.use(express.json());

// ============================================================
// READ: Get all users
// GET /api/users
// ============================================================
app.get('/api/users', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT id, name, email, role FROM users ORDER BY id ASC');
    res.status(200).json({ success: true, data: rows });
    // SQL: SELECT id, name, email, role FROM users ORDER BY id ASC
    // JSON Response: Array of user objects with id, name, email, role fields
  } catch (err) {
    console.error('Error fetching users:', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// ============================================================
// READ: Get a single user by ID
// GET /api/users/:id
// ============================================================
app.get('/api/users/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await pool.execute('SELECT id, name, email, role FROM users WHERE id = ?', [id]);
    if (rows.length === 0) {
      res.status(404).json({ success: false, message: 'User not found' });
    } else {
      res.status(200).json({ success: true, data: rows[0] });
    }
    // SQL: SELECT id, name, email, role FROM users WHERE id = ? (parameterized)
    // JSON Response: Single user object or 404 not found
  } catch (err) {
    console.error('Error fetching user:', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// ============================================================
// CREATE: Add a new user
// POST /api/users
// ============================================================
app.post('/api/users', async (req, res) => {
  const { name, email, role } = req.body;
  try {
    const [result] = await pool.execute(
      'INSERT INTO users (name, email, role) VALUES (?, ?, ?)',
      [name, email, role]
    );
    res.status(201).json({
      success: true,
      id: result.insertId,
      name,
      email,
      role
    });
    // SQL: INSERT INTO users (name, email, role) VALUES (?, ?, ?) (parameterized)
    // JSON Response: Created user with auto-generated id
  } catch (err) {
    console.error('Error creating user:', err);
    // Handle duplicate email error
    if (err.code === 'ER_DUP_ENTRY') {
      res.status(409).json({ success: false, message: 'Email already exists' });
    } else {
      res.status(500).json({ success: false, message: 'Internal server error' });
    }
  }
});

// ============================================================
// UPDATE: Modify an existing user
// PUT /api/users/:id
// ============================================================
app.put('/api/users/:id', async (req, res) => {
  const { name, email, role } = req.body;
  const { id } = req.params;
  try {
    const [result] = await pool.execute(
      'UPDATE users SET name = ?, email = ?, role = ? WHERE id = ?',
      [name, email, role, id]
    );
    if (result.affectedRows === 0) {
      res.status(404).json({ success: false, message: 'User not found' });
    } else {
      res.status(200).json({ success: true, message: 'User updated' });
    }
    // SQL: UPDATE users SET name = ?, email = ?, role = ? WHERE id = ? (parameterized)
    // JSON Response: Success message or 404 if user doesn't exist
  } catch (err) {
    console.error('Error updating user:', err);
    if (err.code === 'ER_DUP_ENTRY') {
      res.status(409).json({ success: false, message: 'Email already exists' });
    } else {
      res.status(500).json({ success: false, message: 'Internal server error' });
    }
  }
});

// ============================================================
// DELETE: Remove a user
// DELETE /api/users/:id
// ============================================================
app.delete('/api/users/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await pool.execute('DELETE FROM users WHERE id = ?', [id]);
    if (result.affectedRows === 0) {
      res.status(404).json({ success: false, message: 'User not found' });
    } else {
      res.status(200).json({ success: true, message: 'User deleted' });
    }
    // SQL: DELETE FROM users WHERE id = ? (parameterized)
    // JSON Response: Success message or 404 if user doesn't exist
  } catch (err) {
    console.error('Error deleting user:', err);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
  console.log(`Database: ${process.env.DB_NAME}.users table`);
});
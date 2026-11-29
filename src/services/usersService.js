import bcrypt from 'bcrypt';
import pool from '../config/db.js';
import { generateId } from '../utils/helpers.js';
import { InvariantError, NotFoundError, AuthenticationError } from '../utils/errors.js';

export const addUser = async ({ name, email, password, role }) => {
  const exists = await pool.query('SELECT 1 FROM users WHERE email = $1', [email]);
  if (exists.rowCount) throw new InvariantError('Email sudah digunakan');

  const id = generateId('user');
  const hashed = await bcrypt.hash(password, 10);
  try {
    await pool.query(
      'INSERT INTO users (id, name, email, password, role) VALUES ($1, $2, $3, $4, $5)',
      [id, name, email, hashed, role],
    );
  } catch (err) {
    if (err.code === '23505') throw new InvariantError('Email sudah digunakan'); // race condition
    throw err;
  }
  return id;
};

export const getUserById = async (id) => {
  const { rows } = await pool.query(
    'SELECT id, name, email, role, created_at FROM users WHERE id = $1',
    [id],
  );
  if (!rows.length) throw new NotFoundError('User tidak ditemukan');
  return rows[0];
};

export const verifyCredential = async (email, password) => {
  const { rows } = await pool.query('SELECT id, password FROM users WHERE email = $1', [email]);
  const invalid = new AuthenticationError('Kredensial yang Anda berikan salah');
  if (!rows.length) throw invalid;
  const match = await bcrypt.compare(password, rows[0].password);
  if (!match) throw invalid;
  return rows[0].id;
};

import pool from '../config/db.js';
import { InvariantError } from '../utils/errors.js';

export const addRefreshToken = (token) =>
  pool.query('INSERT INTO authentications (token) VALUES ($1) ON CONFLICT DO NOTHING', [token]);

export const verifyRefreshTokenInDb = async (token) => {
  const { rowCount } = await pool.query('SELECT 1 FROM authentications WHERE token = $1', [token]);
  if (!rowCount) throw new InvariantError('Refresh token tidak ditemukan di database');
};

export const deleteRefreshToken = (token) =>
  pool.query('DELETE FROM authentications WHERE token = $1', [token]);

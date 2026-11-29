import pool from '../config/db.js';
import { generateId } from '../utils/helpers.js';
import { ConflictError, NotFoundError } from '../utils/errors.js';

const SELECT = `
  SELECT b.id, b.user_id, b.job_id, b.created_at,
         j.title AS job_title, c.name AS company_name
  FROM bookmarks b
  JOIN jobs j ON j.id = b.job_id
  JOIN companies c ON c.id = j.company_id`;

export const addBookmark = async (userId, jobId) => {
  const job = await pool.query('SELECT 1 FROM jobs WHERE id = $1', [jobId]);
  if (!job.rowCount) throw new NotFoundError('Job tidak ditemukan');

  const id = generateId('bookmark');
  try {
    await pool.query('INSERT INTO bookmarks (id, user_id, job_id) VALUES ($1, $2, $3)', [id, userId, jobId]);
  } catch (err) {
    if (err.code === '23505') throw new ConflictError('Job sudah ada di bookmark Anda');
    throw err;
  }
  return id;
};

export const getBookmarkById = async (userId, jobId, id) => {
  const { rows } = await pool.query(
    `${SELECT} WHERE b.id = $1 AND b.job_id = $2 AND b.user_id = $3`,
    [id, jobId, userId],
  );
  if (!rows.length) throw new NotFoundError('Bookmark tidak ditemukan');
  return rows[0];
};

export const getBookmarksByUserId = async (userId) => {
  const { rows } = await pool.query(`${SELECT} WHERE b.user_id = $1 ORDER BY b.created_at DESC`, [userId]);
  return rows;
};

export const deleteBookmark = async (userId, jobId) => {
  const { rowCount } = await pool.query('DELETE FROM bookmarks WHERE user_id = $1 AND job_id = $2', [userId, jobId]);
  if (!rowCount) throw new NotFoundError('Bookmark tidak ditemukan');
};

import pool from '../config/db.js';
import { generateId } from '../utils/helpers.js';
import { ConflictError, NotFoundError } from '../utils/errors.js';

const SELECT = `
  SELECT a.id, a.user_id, a.job_id, a.status, a.created_at, a.updated_at,
         j.title AS job_title, c.name AS company_name
  FROM applications a
  JOIN jobs j ON j.id = a.job_id
  JOIN companies c ON c.id = j.company_id`;

export const addApplication = async ({ userId, jobId, status }) => {
  const job = await pool.query('SELECT 1 FROM jobs WHERE id = $1', [jobId]);
  if (!job.rowCount) throw new NotFoundError('Job tidak ditemukan');

  const id = generateId('application');
  try {
    await pool.query(
      'INSERT INTO applications (id, user_id, job_id, status) VALUES ($1, $2, $3, $4)',
      [id, userId, jobId, status],
    );
  } catch (err) {
    if (err.code === '23505') throw new ConflictError('Anda sudah melamar pekerjaan ini');
    if (err.code === '23503') throw new NotFoundError('User tidak ditemukan');
    throw err;
  }
  return id;
};

export const getApplications = async () => {
  const { rows } = await pool.query(`${SELECT} ORDER BY a.created_at DESC`);
  return rows;
};

export const getApplicationById = async (id) => {
  const { rows } = await pool.query(`${SELECT} WHERE a.id = $1`, [id]);
  if (!rows.length) throw new NotFoundError('Application tidak ditemukan');
  return rows[0];
};

export const getApplicationsByUserId = async (userId) => {
  const { rows } = await pool.query(`${SELECT} WHERE a.user_id = $1 ORDER BY a.created_at DESC`, [userId]);
  return rows;
};

export const getApplicationsByJobId = async (jobId) => {
  const { rows } = await pool.query(`${SELECT} WHERE a.job_id = $1 ORDER BY a.created_at DESC`, [jobId]);
  return rows;
};

export const updateApplicationStatus = async (id, status) => {
  const { rowCount } = await pool.query(
    'UPDATE applications SET status = $1, updated_at = NOW() WHERE id = $2',
    [status, id],
  );
  if (!rowCount) throw new NotFoundError('Gagal memperbarui application. Id tidak ditemukan');
};

export const deleteApplication = async (id) => {
  const { rowCount } = await pool.query('DELETE FROM applications WHERE id = $1', [id]);
  if (!rowCount) throw new NotFoundError('Gagal menghapus application. Id tidak ditemukan');
};

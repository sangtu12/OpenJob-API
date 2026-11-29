import pool from '../config/db.js';
import { generateId, escapeLike } from '../utils/helpers.js';
import { NotFoundError } from '../utils/errors.js';

const SELECT = `
  SELECT j.id, j.company_id, c.name AS company_name, j.category_id, cat.name AS category_name,
         j.title, j.description, j.job_type, j.experience_level, j.location_type, j.location_city,
         j.salary_min, j.salary_max, j.is_salary_visible, j.status, j.created_at, j.updated_at
  FROM jobs j
  JOIN companies c ON c.id = j.company_id
  JOIN categories cat ON cat.id = j.category_id`;

const assertReferences = async (companyId, categoryId) => {
  const company = await pool.query('SELECT 1 FROM companies WHERE id = $1', [companyId]);
  if (!company.rowCount) throw new NotFoundError('Company tidak ditemukan');
  const category = await pool.query('SELECT 1 FROM categories WHERE id = $1', [categoryId]);
  if (!category.rowCount) throw new NotFoundError('Category tidak ditemukan');
};

const toParams = (p) => [
  p.company_id, p.category_id, p.title, p.description, p.job_type, p.experience_level,
  p.location_type, p.location_city ?? null, p.salary_min ?? null, p.salary_max ?? null,
  p.is_salary_visible, p.status === 'closed' ? 'close' : p.status,
];

export const addJob = async (payload) => {
  await assertReferences(payload.company_id, payload.category_id);
  const id = generateId('job');
  await pool.query(
    `INSERT INTO jobs (company_id, category_id, title, description, job_type, experience_level,
       location_type, location_city, salary_min, salary_max, is_salary_visible, status, id)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)`,
    [...toParams(payload), id],
  );
  return id;
};

// Pencarian: ?title= (judul) dan ?company-name= (nama perusahaan), case-insensitive & partial match.
export const getJobs = async ({ title, 'company-name': companyName } = {}) => {
  const conditions = [];
  const values = [];
  if (title) {
    values.push(`%${escapeLike(title)}%`);
    conditions.push(`j.title ILIKE $${values.length}`);
  }
  if (companyName) {
    values.push(`%${escapeLike(companyName)}%`);
    conditions.push(`c.name ILIKE $${values.length}`);
  }
  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const { rows } = await pool.query(`${SELECT} ${where} ORDER BY j.created_at DESC`, values);
  return rows;
};

export const getJobsByCompanyId = async (companyId) => {
  const { rows } = await pool.query(`${SELECT} WHERE j.company_id = $1 ORDER BY j.created_at DESC`, [companyId]);
  return rows;
};

export const getJobsByCategoryId = async (categoryId) => {
  const { rows } = await pool.query(`${SELECT} WHERE j.category_id = $1 ORDER BY j.created_at DESC`, [categoryId]);
  return rows;
};

export const getJobById = async (id) => {
  const { rows } = await pool.query(`${SELECT} WHERE j.id = $1`, [id]);
  if (!rows.length) throw new NotFoundError('Job tidak ditemukan');
  return rows[0];
};

export const updateJob = async (id, payload) => {
  const exists = await pool.query('SELECT 1 FROM jobs WHERE id = $1', [id]);
  if (!exists.rowCount) throw new NotFoundError('Gagal memperbarui job. Id tidak ditemukan');
  await assertReferences(payload.company_id, payload.category_id);
  await pool.query(
    `UPDATE jobs SET company_id=$1, category_id=$2, title=$3, description=$4, job_type=$5,
       experience_level=$6, location_type=$7, location_city=$8, salary_min=$9, salary_max=$10,
       is_salary_visible=$11, status=$12, updated_at=NOW()
     WHERE id=$13`,
    [...toParams(payload), id],
  );
};

export const deleteJob = async (id) => {
  const { rowCount } = await pool.query('DELETE FROM jobs WHERE id = $1', [id]);
  if (!rowCount) throw new NotFoundError('Gagal menghapus job. Id tidak ditemukan');
};

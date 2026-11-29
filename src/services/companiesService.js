import pool from '../config/db.js';
import { generateId } from '../utils/helpers.js';
import { NotFoundError } from '../utils/errors.js';

const COLUMNS = 'id, name, location, description, created_at, updated_at';

export const addCompany = async ({ name, location, description }) => {
  const id = generateId('company');
  await pool.query(
    'INSERT INTO companies (id, name, location, description) VALUES ($1, $2, $3, $4)',
    [id, name, location, description ?? null],
  );
  return id;
};

export const getCompanies = async () => {
  const { rows } = await pool.query(`SELECT ${COLUMNS} FROM companies ORDER BY created_at DESC`);
  return rows;
};

export const getCompanyById = async (id) => {
  const { rows } = await pool.query(`SELECT ${COLUMNS} FROM companies WHERE id = $1`, [id]);
  if (!rows.length) throw new NotFoundError('Company tidak ditemukan');
  return rows[0];
};

export const updateCompany = async (id, { name, location, description }) => {
  const { rowCount } = await pool.query(
    'UPDATE companies SET name = $1, location = $2, description = $3, updated_at = NOW() WHERE id = $4',
    [name, location, description ?? null, id],
  );
  if (!rowCount) throw new NotFoundError('Gagal memperbarui company. Id tidak ditemukan');
};

export const deleteCompany = async (id) => {
  const { rowCount } = await pool.query('DELETE FROM companies WHERE id = $1', [id]);
  if (!rowCount) throw new NotFoundError('Gagal menghapus company. Id tidak ditemukan');
};

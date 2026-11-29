import pool from '../config/db.js';
import { generateId } from '../utils/helpers.js';
import { NotFoundError } from '../utils/errors.js';

const COLUMNS = 'id, name, created_at, updated_at';

export const addCategory = async ({ name }) => {
  const id = generateId('category');
  await pool.query('INSERT INTO categories (id, name) VALUES ($1, $2)', [id, name]);
  return id;
};

export const getCategories = async () => {
  const { rows } = await pool.query(`SELECT ${COLUMNS} FROM categories ORDER BY name ASC`);
  return rows;
};

export const getCategoryById = async (id) => {
  const { rows } = await pool.query(`SELECT ${COLUMNS} FROM categories WHERE id = $1`, [id]);
  if (!rows.length) throw new NotFoundError('Category tidak ditemukan');
  return rows[0];
};

export const updateCategory = async (id, { name }) => {
  const { rowCount } = await pool.query(
    'UPDATE categories SET name = $1, updated_at = NOW() WHERE id = $2',
    [name, id],
  );
  if (!rowCount) throw new NotFoundError('Gagal memperbarui category. Id tidak ditemukan');
};

export const deleteCategory = async (id) => {
  const { rowCount } = await pool.query('DELETE FROM categories WHERE id = $1', [id]);
  if (!rowCount) throw new NotFoundError('Gagal menghapus category. Id tidak ditemukan');
};

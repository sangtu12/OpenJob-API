import { AppError } from '../utils/errors.js';

export const notFoundHandler = (req, res) =>
  res.status(404).json({ status: 'failed', message: 'Route tidak ditemukan' });

// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ status: 'failed', message: err.message });
  }

  // JSON body tidak valid / terlalu besar
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ status: 'failed', message: 'Body request bukan JSON yang valid' });
  }
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ status: 'failed', message: 'Body request terlalu besar' });
  }

  // Pelanggaran constraint PostgreSQL yang lolos dari pengecekan service
  if (err.code === '23505') {
    return res.status(409).json({ status: 'failed', message: 'Data sudah ada' });
  }
  if (err.code === '23503') {
    return res.status(404).json({ status: 'failed', message: 'Data yang direferensikan tidak ditemukan' });
  }

  console.error(err);
  return res.status(500).json({ status: 'failed', message: 'Terjadi kegagalan pada server kami' });
};

import { randomUUID } from 'node:crypto';

export const generateId = (prefix) => `${prefix}-${randomUUID()}`;

export const success = (res, { statusCode = 200, message, data } = {}) => {
  const body = { status: 'success' };
  if (message) body.message = message;
  if (data !== undefined) body.data = data;
  return res.status(statusCode).json(body);
};

// Escape karakter wildcard LIKE agar input pencarian diperlakukan sebagai teks biasa.
export const escapeLike = (text) => text.replace(/[\\%_]/g, (c) => `\\${c}`);

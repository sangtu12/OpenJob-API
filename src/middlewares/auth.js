import tokenManager from '../utils/tokenManager.js';
import { AuthenticationError } from '../utils/errors.js';

// Middleware autentikasi: memerlukan header "Authorization: Bearer <access_token>".
const auth = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    throw new AuthenticationError('Autentikasi diperlukan: access token tidak ditemukan');
  }

  const token = header.slice('Bearer '.length).trim();
  try {
    const { id } = tokenManager.verifyAccessToken(token);
    if (!id) throw new Error('no id');
    req.auth = { id };
    next();
  } catch {
    throw new AuthenticationError('Access token tidak valid atau sudah kedaluwarsa');
  }
};

export default auth;

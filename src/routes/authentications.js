import { Router } from 'express';
import auth from '../middlewares/auth.js';
import validate from '../middlewares/validate.js';
import { loginPayloadSchema, refreshTokenPayloadSchema } from '../validators/index.js';
import { verifyCredential } from '../services/usersService.js';
import * as authService from '../services/authenticationsService.js';
import tokenManager from '../utils/tokenManager.js';
import { success } from '../utils/helpers.js';

const router = Router();

// Login
router.post('/', validate(loginPayloadSchema), async (req, res) => {
  const { email, password } = req.validated.body;
  const id = await verifyCredential(email, password);
  const accessToken = tokenManager.generateAccessToken({ id });
  const refreshToken = tokenManager.generateRefreshToken({ id });
  await authService.addRefreshToken(refreshToken);
  success(res, { message: 'Login berhasil', data: { accessToken, refreshToken } });
});

// Refresh access token
router.put('/', validate(refreshTokenPayloadSchema), async (req, res) => {
  const { refreshToken } = req.validated.body;
  const { id } = tokenManager.verifyRefreshToken(refreshToken);
  await authService.verifyRefreshTokenInDb(refreshToken);
  const accessToken = tokenManager.generateAccessToken({ id });
  success(res, { message: 'Access token berhasil diperbarui', data: { accessToken } });
});

// Logout
router.delete('/', auth, validate(refreshTokenPayloadSchema), async (req, res) => {
  const { refreshToken } = req.validated.body;
  tokenManager.verifyRefreshToken(refreshToken);
  await authService.verifyRefreshTokenInDb(refreshToken);
  await authService.deleteRefreshToken(refreshToken);
  success(res, { message: 'Logout berhasil, refresh token dihapus' });
});

export default router;

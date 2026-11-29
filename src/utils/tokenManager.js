import 'dotenv/config';
import jwt from 'jsonwebtoken';
import { randomUUID } from 'node:crypto';
import { InvariantError } from './errors.js';

// Access token berlaku 3 jam (10800 detik) sejak diterbitkan.
const ACCESS_AGE = Number(process.env.ACCESS_TOKEN_AGE) || 3 * 60 * 60;
const REFRESH_AGE = Number(process.env.REFRESH_TOKEN_AGE) || 7 * 24 * 60 * 60;

const tokenManager = {
  generateAccessToken: (payload) =>
    jwt.sign(payload, process.env.ACCESS_TOKEN_KEY, { expiresIn: ACCESS_AGE }),

  // jwtid memastikan refresh token selalu unik, walau diterbitkan di detik yang sama.
  generateRefreshToken: (payload) =>
    jwt.sign(payload, process.env.REFRESH_TOKEN_KEY, { expiresIn: REFRESH_AGE, jwtid: randomUUID() }),

  verifyAccessToken: (token) => jwt.verify(token, process.env.ACCESS_TOKEN_KEY),

  verifyRefreshToken: (token) => {
    try {
      return jwt.verify(token, process.env.REFRESH_TOKEN_KEY);
    } catch {
      throw new InvariantError('Refresh token tidak valid');
    }
  },
};

export default tokenManager;

import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { User } from '../models/User.js';

export function signAuthToken(userId) {
  return jwt.sign({ sub: userId.toString() }, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN,
    issuer: 'a-year-with-me',
  });
}

export function getAuthCookieOptions() {
  return {
    httpOnly: true,
    secure: env.isProd,
    sameSite: 'lax',
    maxAge: env.COOKIE_MAX_AGE_MS,
    path: '/',
  };
}

export async function requireAuth(req, res, next) {
  try {
    const token = req.cookies?.[env.COOKIE_NAME];
    if (!token || typeof token !== 'string') {
      return res.status(401).json({
        error: 'Please sign in to open your private journal.',
      });
    }

    let payload;
    try {
      payload = jwt.verify(token, env.JWT_SECRET, {
        issuer: 'a-year-with-me',
      });
    } catch {
      res.clearCookie(env.COOKIE_NAME, { path: '/' });
      return res.status(401).json({
        error: 'Your session has expired. Please sign in again.',
      });
    }

    if (!payload?.sub) {
      return res.status(401).json({
        error: 'Invalid authentication token.',
      });
    }

    const user = await User.findById(payload.sub);
    if (!user) {
      res.clearCookie(env.COOKIE_NAME, { path: '/' });
      return res.status(401).json({
        error: 'Account not found. Please sign in again.',
      });
    }

    req.user = user;
    return next();
  } catch (err) {
    return next(err);
  }
}

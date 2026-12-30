import express from 'express';
import bcrypt from 'bcryptjs';
import rateLimit from 'express-rate-limit';
import { User } from '../models/User.js';
import { env } from '../config/env.js';
import {
  getAuthCookieOptions,
  requireAuth,
  signAuthToken,
} from '../middleware/auth.js';
import {
  validateLoginInput,
  validateRegisterInput,
} from '../middleware/validate.js';

const router = express.Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 40,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Too many attempts right now. Please pause for a moment and try again.',
  },
});

// POST /api/auth/register
router.post('/register', authLimiter, async (req, res, next) => {
  try {
    const { valid, errors, data } = validateRegisterInput(req.body);
    if (!valid) {
      return res.status(400).json({
        error: Object.values(errors)[0],
        errors,
      });
    }

    const existing = await User.findOne({ email: data.email }).lean();
    if (existing) {
      return res.status(409).json({
        error: 'An account with this email already exists. Try signing in instead.',
        errors: {
          email: 'An account with this email already exists.',
        },
      });
    }

    const saltRounds = 12;
    const passwordHash = await bcrypt.hash(data.password, saltRounds);

    const user = await User.create({
      name: data.name,
      email: data.email,
      passwordHash,
    });

    const token = signAuthToken(user._id);
    res.cookie(env.COOKIE_NAME, token, getAuthCookieOptions());

    return res.status(201).json({
      user: user.toPublicJSON(),
      message: 'Welcome to A Year With Me.',
    });
  } catch (err) {
    if (err?.code === 11000) {
      return res.status(409).json({
        error: 'An account with this email already exists.',
        errors: { email: 'An account with this email already exists.' },
      });
    }
    return next(err);
  }
});

// POST /api/auth/login
router.post('/login', authLimiter, async (req, res, next) => {
  try {
    const { valid, errors, data } = validateLoginInput(req.body);
    if (!valid) {
      return res.status(400).json({
        error: Object.values(errors)[0],
        errors,
      });
    }

    const user = await User.findOne({ email: data.email }).select('+passwordHash');
    if (!user) {
      return res.status(401).json({
        error: 'Invalid email or password. Please try again.',
      });
    }

    const isMatch = await bcrypt.compare(data.password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({
        error: 'Invalid email or password. Please try again.',
      });
    }

    const token = signAuthToken(user._id);
    res.cookie(env.COOKIE_NAME, token, getAuthCookieOptions());

    return res.json({
      user: user.toPublicJSON(),
      message: 'Welcome back to your diary.',
    });
  } catch (err) {
    return next(err);
  }
});

// POST /api/auth/logout
router.post('/logout', (req, res) => {
  res.clearCookie(env.COOKIE_NAME, {
    httpOnly: true,
    secure: env.isProd,
    sameSite: 'lax',
    path: '/',
  });
  return res.json({ message: 'You have been signed out safely.' });
});

// GET /api/auth/me
router.get('/me', requireAuth, (req, res) => {
  return res.json({ user: req.user.toPublicJSON() });
});

export default router;

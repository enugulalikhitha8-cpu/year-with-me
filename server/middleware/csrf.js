import { env } from '../config/env.js';

const MUTATING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

// Defense-in-depth alongside SameSite=Lax HTTP-only cookies:
// Reject cross-origin mutating requests when an Origin header is present.
export function verifySameOrigin(req, res, next) {
  if (!MUTATING_METHODS.has(req.method)) {
    return next();
  }

  const origin = req.headers.origin;
  if (!origin) {
    // Allow non-browser API clients (curl, server-to-server) without Origin header
    return next();
  }

  const allowedOrigins = new Set([
    env.CLIENT_ORIGIN.replace(/\/+$/, ''),
    `http://localhost:${env.PORT}`,
    `http://127.0.0.1:${env.PORT}`,
    'http://localhost:5173',
    'http://127.0.0.1:5173',
  ]);

  // Also allow requests from the same site that is serving this API
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  if (allowedOrigins.has(origin) || origin === `https://${host}`) {
    return next();
  }

  return res.status(403).json({
    error: 'Request origin is not permitted.',
  });
}

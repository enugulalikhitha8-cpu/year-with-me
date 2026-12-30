import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { env } from './config/env.js';
import { connectDB } from './config/db.js';
import { verifySameOrigin } from './middleware/csrf.js';
import authRoutes from './routes/auth.js';
import journalRoutes from './routes/journal.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.set('trust proxy', 1);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'same-origin' },
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
        imgSrc: ["'self'", 'data:', 'blob:'],
        scriptSrc: ["'self'"],
        connectSrc: ["'self'"],
      },
    },
  })
);

app.use(
  cors({
    origin: env.CLIENT_ORIGIN,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  })
);

app.use(cookieParser());
app.use(express.json({ limit: '256kb' }));
app.use(verifySameOrigin);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', app: 'A Year With Me' });
});

app.use('/api/auth', authRoutes);
app.use('/api', journalRoutes);

// 404 handler for unknown API routes
app.use('/api/{*splat}', (_req, res) => {
  res.status(404).json({ error: 'API route not found.' });
});

// Serve built frontend in production (when client/dist exists)
const clientDist = path.resolve(__dirname, '../client/dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

// Centralized error handler — never leak internal stack traces to client
app.use((err, _req, res, _next) => {
  if (err?.name === 'ValidationError') {
    const firstMsg = Object.values(err.errors || {})[0]?.message;
    return res.status(400).json({ error: firstMsg || 'Invalid input provided.' });
  }
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Malformed JSON request body.' });
  }
  console.error('[Server Error]', err);
  return res.status(500).json({
    error: 'Something gentle went wrong on our side. Please try again.',
  });
});

async function start() {
  try {
    await connectDB();
    app.listen(env.PORT, () => {
      console.log(`A Year With Me server listening on http://localhost:${env.PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
}

start();

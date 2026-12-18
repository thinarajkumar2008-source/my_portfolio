import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import mongoose from 'mongoose';
import { connectDatabase, isDatabaseConnected } from './config/database.js';
import contactRoutes from './routes/contactRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import { apiRateLimiter, sanitizeNoSql } from './middleware/security.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const isProduction = process.env.NODE_ENV === 'production';

app.disable('x-powered-by');
app.set('trust proxy', 1);

app.use(helmet());

const defaultOrigins = isProduction
  ? 'https://codekathai.vercel.app'
  : 'http://localhost:5173,http://127.0.0.1:5173,http://127.0.0.1:4173,https://codekathai.vercel.app';

const allowedOrigins = (process.env.CORS_ORIGIN || defaultOrigins)
  .split(',')
  .map((origin) => origin.trim().replace(/\/$/, ''))
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) return callback(null, true);
      const normalized = origin.replace(/\/$/, '');
      if (allowedOrigins.includes(normalized)) {
        return callback(null, true);
      }
      const err = new Error('Origin not allowed by CORS policy.');
      err.statusCode = 403;
      return callback(err);
    },
    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'x-admin-key'],
  })
);

app.use(express.json({ limit: '16kb' }));
app.use(sanitizeNoSql);
app.use('/api', apiRateLimiter);

app.get('/api/health', (_req, res) => {
  res.status(200).json({
    success: true,
    service: 'thina-dev-backend',
    environment: process.env.NODE_ENV || 'development',
    database: isDatabaseConnected() ? 'connected' : 'disconnected',
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/contact', contactRoutes);
app.use('/api/admin', adminRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

let httpServer;

async function startServer() {
  await connectDatabase();
  httpServer = app.listen(PORT, '0.0.0.0', () => {
    console.log(
      `[API] THINA.DEV backend listening on 0.0.0.0:${PORT} (${process.env.NODE_ENV || 'development'})`
    );
  });
}

async function shutdown(signal) {
  console.log(`[API] Received ${signal}. Shutting down gracefully...`);
  if (httpServer) {
    httpServer.close(async () => {
      await mongoose.disconnect().catch(() => {});
      process.exit(0);
    });
  } else {
    process.exit(0);
  }
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

startServer();

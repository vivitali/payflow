import 'express-async-errors';
import './config/environment'; // Validate env vars first
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import { env } from './config/environment';
import { checkConnection as checkDbConnection } from './config/database';
import { checkConnection as checkRedisConnection } from './config/redis';
import { errorHandler } from './middleware/errorHandler';
import { logger } from './utils/logger';
import authRoutes from './routes/auth.routes';
import creditCardRoutes from './routes/creditCard.routes';
import paymentRoutes from './routes/payment.routes';

const app = express();

// Security & parsing middleware
app.use(helmet());
app.use(cors());
app.use(compression());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/credit-cards', creditCardRoutes);
app.use('/api/payments', paymentRoutes);

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Global error handler (must be last)
app.use(errorHandler);

async function start(): Promise<void> {
  try {
    await checkDbConnection();
    await checkRedisConnection();

    app.listen(env.PORT, () => {
      logger.info(`PayFlow API running on port ${env.PORT} in ${env.NODE_ENV} mode`);
    });
  } catch (error) {
    logger.error('Failed to start server', error);
    process.exit(1);
  }
}

start();

export default app;

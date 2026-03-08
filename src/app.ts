import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import analyticsRoutes from './routes/analyticsRoutes';
import healthRoutes from './routes/healthRoutes';
import { errorHandler } from './middleware/errorHandler';

export const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/health', healthRoutes);
app.use('/api/analytics', analyticsRoutes);

app.use(errorHandler);

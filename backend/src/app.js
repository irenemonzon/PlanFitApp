import express from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import { env } from './config/env.js';
import { swaggerSpec } from './config/swagger.js';
import { errorHandler } from './middleware/errorHandler.js';
import { currentUser } from './middleware/currentUser.js';
import healthRouter from './routes/health.routes.js';
import authRouter from './routes/auth.routes.js';
import exerciseImagesRouter from './routes/exercise-images.routes.js';
import exercisesRouter from './routes/exercises.routes.js';
import profileRouter from './routes/profile.routes.js';
import routinesRouter from './routes/routines.routes.js';
import recommendationsRouter from './routes/recommendations.routes.js';

const app = express();

app.use(cors({ origin: env.CORS_ORIGIN }));
app.use(express.json());

// Public — no auth required
app.use('/api/health', healthRouter);
app.use('/api/auth', authRouter);
app.use('/api/exercises', exerciseImagesRouter);
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Auth gate
app.use(currentUser);

// Protected
app.use('/api/exercises', exercisesRouter);
app.use('/api/profile', profileRouter);
app.use('/api/routines', routinesRouter);
app.use('/api/recommendations', recommendationsRouter);

app.use(errorHandler);

export default app;

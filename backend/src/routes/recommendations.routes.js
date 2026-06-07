import { Router } from 'express';
import { recommend } from '../controllers/recommendations.controller.js';
import { validateBody } from '../middleware/validate.js';
import { recommendationSchema } from '../lib/schemas.js';

const router = Router();

router.post('/', validateBody(recommendationSchema), recommend);

export default router;

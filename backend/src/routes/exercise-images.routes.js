import { Router } from 'express';
import { getExerciseImage } from '../controllers/exercises.controller.js';

const router = Router({ mergeParams: true });

router.get('/:id/image', getExerciseImage);

export default router;

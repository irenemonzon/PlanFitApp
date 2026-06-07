import { Router } from 'express';
import * as ctrl from '../controllers/routines.controller.js';
import { validateBody } from '../middleware/validate.js';
import {
  createRoutineSchema,
  patchRoutineSchema,
  routineExerciseSchema,
  patchRoutineExerciseSchema,
} from '../lib/schemas.js';

const router = Router();

router.get('/', ctrl.listRoutines);
router.post('/', validateBody(createRoutineSchema), ctrl.createRoutine);
router.get('/:id', ctrl.getRoutine);
router.patch('/:id', validateBody(patchRoutineSchema), ctrl.patchRoutine);
router.delete('/:id', ctrl.deleteRoutine);

router.post('/:id/exercises', validateBody(routineExerciseSchema), ctrl.addExercise);
router.patch('/:id/exercises/:exerciseRowId', validateBody(patchRoutineExerciseSchema), ctrl.patchExercise);
router.delete('/:id/exercises/:exerciseRowId', ctrl.deleteExercise);

export default router;

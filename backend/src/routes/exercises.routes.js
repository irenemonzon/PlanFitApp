import { Router } from 'express';
import * as ctrl from '../controllers/exercises.controller.js';

const router = Router();

router.get('/body-parts', ctrl.getBodyParts);
router.get('/equipment', ctrl.getEquipment);
router.get('/targets', ctrl.getTargets);
router.get('/:id', ctrl.getExercise);
router.get('/', ctrl.listExercises);

export default router;

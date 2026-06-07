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

/**
 * @swagger
 * tags:
 *   name: Routines
 *   description: Your saved workout routines and the exercises inside them. Routines always belong to the current user.
 */

/**
 * @swagger
 * /routines:
 *   get:
 *     summary: List your routines
 *     description: Returns all of your saved routines, newest first, each one with its exercises included.
 *     tags: [Routines]
 *     responses:
 *       200:
 *         description: Your routines.
 *         content:
 *           application/json:
 *             schema: { type: array, items: { $ref: '#/components/schemas/Routine' } }
 */
router.get('/', ctrl.listRoutines);

/**
 * @swagger
 * /routines:
 *   post:
 *     summary: Create a routine
 *     description: Saves a new routine for the current user. You can create it empty or with a starting list of exercises.
 *     tags: [Routines]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name]
 *             properties:
 *               name: { type: string, example: 'Push day' }
 *               exercises:
 *                 type: array
 *                 items: { $ref: '#/components/schemas/RoutineExerciseInput' }
 *     responses:
 *       201:
 *         description: The routine was created.
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Routine' }
 *       400: { $ref: '#/components/responses/BadRequest' }
 */
router.post('/', validateBody(createRoutineSchema), ctrl.createRoutine);

/**
 * @swagger
 * /routines/{id}:
 *   get:
 *     summary: Get one routine
 *     description: Returns a single routine that belongs to the current user, including its exercises in order.
 *     tags: [Routines]
 *     parameters:
 *       - $ref: '#/components/parameters/RoutineId'
 *     responses:
 *       200:
 *         description: The routine.
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Routine' }
 *       404: { $ref: '#/components/responses/NotFound' }
 */
router.get('/:id', ctrl.getRoutine);

/**
 * @swagger
 * /routines/{id}:
 *   patch:
 *     summary: Rename a routine
 *     description: Changes the name of one of your routines.
 *     tags: [Routines]
 *     parameters:
 *       - $ref: '#/components/parameters/RoutineId'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string, example: 'Push day (updated)' }
 *     responses:
 *       200:
 *         description: The updated routine.
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Routine' }
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       404: { $ref: '#/components/responses/NotFound' }
 */
router.patch('/:id', validateBody(patchRoutineSchema), ctrl.patchRoutine);

/**
 * @swagger
 * /routines/{id}:
 *   delete:
 *     summary: Delete a routine
 *     description: Permanently removes one of your routines, along with every exercise inside it.
 *     tags: [Routines]
 *     parameters:
 *       - $ref: '#/components/parameters/RoutineId'
 *     responses:
 *       204:
 *         description: The routine was deleted. There is no response body.
 *       404: { $ref: '#/components/responses/NotFound' }
 */
router.delete('/:id', ctrl.deleteRoutine);

/**
 * @swagger
 * /routines/{id}/exercises:
 *   post:
 *     summary: Add an exercise to a routine
 *     description: Adds one exercise (with sets, reps, rest time, and its position in the list) to one of your routines.
 *     tags: [Routines]
 *     parameters:
 *       - $ref: '#/components/parameters/RoutineId'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/RoutineExerciseInput' }
 *     responses:
 *       201:
 *         description: The exercise was added to the routine.
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/RoutineExercise' }
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       404: { $ref: '#/components/responses/NotFound' }
 */
router.post('/:id/exercises', validateBody(routineExerciseSchema), ctrl.addExercise);

/**
 * @swagger
 * /routines/{id}/exercises/{exerciseRowId}:
 *   patch:
 *     summary: Update an exercise in a routine
 *     description: Changes the sets, reps, rest time, and/or position of one exercise already in one of your routines. Send only the fields you want to change.
 *     tags: [Routines]
 *     parameters:
 *       - $ref: '#/components/parameters/RoutineId'
 *       - $ref: '#/components/parameters/ExerciseRowId'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               sets: { type: integer, example: 4 }
 *               reps: { type: integer, example: 8 }
 *               rest_seconds: { type: integer, example: 90 }
 *               position: { type: integer, example: 1 }
 *     responses:
 *       200:
 *         description: The updated exercise.
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/RoutineExercise' }
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       404: { $ref: '#/components/responses/NotFound' }
 */
router.patch('/:id/exercises/:exerciseRowId', validateBody(patchRoutineExerciseSchema), ctrl.patchExercise);

/**
 * @swagger
 * /routines/{id}/exercises/{exerciseRowId}:
 *   delete:
 *     summary: Remove an exercise from a routine
 *     description: Removes a single exercise from one of your routines. The rest of the routine stays as is.
 *     tags: [Routines]
 *     parameters:
 *       - $ref: '#/components/parameters/RoutineId'
 *       - $ref: '#/components/parameters/ExerciseRowId'
 *     responses:
 *       204:
 *         description: The exercise was removed. There is no response body.
 *       404: { $ref: '#/components/responses/NotFound' }
 */
router.delete('/:id/exercises/:exerciseRowId', ctrl.deleteExercise);

export default router;

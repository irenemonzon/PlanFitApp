import { Router } from 'express';
import * as ctrl from '../controllers/exercises.controller.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Exercises
 *   description: Browse the exercise catalog (this backend fetches it from ExerciseDB so the frontend never has to).
 */

/**
 * @swagger
 * /exercises/body-parts:
 *   get:
 *     summary: List body parts
 *     description: Returns the list of body parts you can filter exercises by (e.g. "chest", "back", "legs").
 *     tags: [Exercises]
 *     responses:
 *       200:
 *         description: A list of body part names.
 *         content:
 *           application/json:
 *             schema: { type: array, items: { type: string }, example: [chest, back, legs] }
 *       502: { $ref: '#/components/responses/BadGateway' }
 */
router.get('/body-parts', ctrl.getBodyParts);

/**
 * @swagger
 * /exercises/equipment:
 *   get:
 *     summary: List equipment types
 *     description: Returns the list of equipment names you can filter exercises by, and that you can pick from when setting your profile's equipment access (e.g. "dumbbell", "barbell", "body weight").
 *     tags: [Exercises]
 *     responses:
 *       200:
 *         description: A list of equipment names.
 *         content:
 *           application/json:
 *             schema: { type: array, items: { type: string }, example: [dumbbell, barbell, "body weight"] }
 *       502: { $ref: '#/components/responses/BadGateway' }
 */
router.get('/equipment', ctrl.getEquipment);

/**
 * @swagger
 * /exercises/targets:
 *   get:
 *     summary: List target muscles
 *     description: Returns the list of target muscle names you can filter exercises by (e.g. "biceps", "quads").
 *     tags: [Exercises]
 *     responses:
 *       200:
 *         description: A list of target muscle names.
 *         content:
 *           application/json:
 *             schema: { type: array, items: { type: string }, example: [biceps, quads, abs] }
 *       502: { $ref: '#/components/responses/BadGateway' }
 */
router.get('/targets', ctrl.getTargets);

/**
 * @swagger
 * /exercises/{id}/image:
 *   get:
 *     summary: Get an exercise's demo image
 *     description: Returns the demonstration image (an animated GIF) for one exercise, fetched from ExerciseDB and proxied through this backend so the API key stays private. Use this as the "src" of an <img> tag.
 *     tags: [Exercises]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, example: '0001' }
 *         description: ExerciseDB's id for the exercise.
 *       - in: query
 *         name: resolution
 *         schema: { type: integer, example: 180 }
 *         description: How big the image should be, in pixels (e.g. 180, 360, 720). Defaults to a small size.
 *     responses:
 *       200:
 *         description: The image, as binary GIF data.
 *         content:
 *           image/gif:
 *             schema: { type: string, format: binary }
 *       502: { $ref: '#/components/responses/BadGateway' }
 */
router.get('/:id/image', ctrl.getExerciseImage);

/**
 * @swagger
 * /exercises/{id}:
 *   get:
 *     summary: Get one exercise
 *     description: Returns the full details for a single exercise, including step-by-step instructions and the secondary muscles it works.
 *     tags: [Exercises]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string, example: '0001' }
 *         description: ExerciseDB's id for the exercise (a text id, e.g. "0001" — not a regular number).
 *     responses:
 *       200:
 *         description: The exercise.
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Exercise' }
 *       404: { $ref: '#/components/responses/NotFound' }
 *       502: { $ref: '#/components/responses/BadGateway' }
 */
router.get('/:id', ctrl.getExercise);

/**
 * @swagger
 * /exercises:
 *   get:
 *     summary: Browse and search exercises
 *     description: Returns exercises from the catalog. You can narrow the list down by body part, equipment, target muscle, difficulty, or a free-text search, and page through results. Leave all filters out to get the full catalog.
 *     tags: [Exercises]
 *     parameters:
 *       - in: query
 *         name: bodyPart
 *         schema: { type: string }
 *         description: Only show exercises for this body part (e.g. "chest").
 *       - in: query
 *         name: equipment
 *         schema: { type: string }
 *         description: Only show exercises that use this equipment (e.g. "dumbbell").
 *       - in: query
 *         name: target
 *         schema: { type: string }
 *         description: Only show exercises that target this muscle (e.g. "biceps").
 *       - in: query
 *         name: difficulty
 *         schema: { type: string, enum: [beginner, intermediate, advanced] }
 *         description: Only show exercises at this difficulty level (e.g. "beginner").
 *       - in: query
 *         name: search
 *         schema: { type: string }
 *         description: Free-text search on the exercise name (e.g. "press").
 *       - in: query
 *         name: limit
 *         schema: { type: integer }
 *         description: How many results to return per page.
 *       - in: query
 *         name: offset
 *         schema: { type: integer }
 *         description: How many results to skip — used together with "limit" for paging.
 *     responses:
 *       200:
 *         description: A list of exercises matching your filters.
 *         content:
 *           application/json:
 *             schema: { type: array, items: { $ref: '#/components/schemas/Exercise' } }
 *       502: { $ref: '#/components/responses/BadGateway' }
 */
router.get('/', ctrl.listExercises);

export default router;

import { Router } from 'express';
import { getProfile, patchProfile } from '../controllers/profile.controller.js';
import { validateBody } from '../middleware/validate.js';
import { profilePatchSchema } from '../lib/schemas.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Profile
 *   description: The current user's training profile (level, goal, and available equipment). There is one demo user — no login needed.
 */

/**
 * @swagger
 * /profile:
 *   get:
 *     summary: Get your profile
 *     description: Returns the current user's training level, goal, and the equipment they have access to.
 *     tags: [Profile]
 *     responses:
 *       200:
 *         description: The user's profile.
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/User' }
 *       404: { $ref: '#/components/responses/NotFound' }
 */
router.get('/', getProfile);

/**
 * @swagger
 * /profile:
 *   patch:
 *     summary: Update your profile
 *     description: Change your training level, goal, and/or the equipment you have access to. You only need to send the fields you want to change. Equipment names are checked against the real ExerciseDB list — unknown names are rejected.
 *     tags: [Profile]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               level: { type: string, enum: [beginner, intermediate, advanced] }
 *               goal: { type: string, enum: [strength, hypertrophy, endurance, weight_loss] }
 *               equipment_access: { type: array, items: { type: string }, example: ['body weight', dumbbell] }
 *           example:
 *             level: intermediate
 *             goal: hypertrophy
 *             equipment_access: ['body weight', dumbbell]
 *     responses:
 *       200:
 *         description: The updated profile.
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/User' }
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       422:
 *         description: One or more equipment names don't exist in ExerciseDB.
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 *             example: { error: invalid_equipment, message: 'Invalid equipment values: laser sword' }
 */
router.patch('/', validateBody(profilePatchSchema), patchProfile);

export default router;

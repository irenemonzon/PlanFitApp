import { Router } from 'express';
import { recommend } from '../controllers/recommendations.controller.js';
import { validateBody } from '../middleware/validate.js';
import { recommendationSchema } from '../lib/schemas.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Recommendations
 *   description: Get a workout routine suggested for you based on your level, goal, and equipment.
 */

/**
 * @swagger
 * /recommendations:
 *   post:
 *     summary: Generate a suggested routine
 *     description: >
 *       Builds a workout routine for you on the spot, based on your training level and goal
 *       (how many exercises, sets, reps, and rest time) and the equipment you have access to.
 *       Anything you don't send in the request is taken from your saved profile.
 *       This does NOT save anything — it just returns a suggestion. If you like it,
 *       save it yourself with POST /routines.
 *     tags: [Recommendations]
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               level: { type: string, enum: [beginner, intermediate, advanced], description: 'Defaults to your saved profile level.' }
 *               goal: { type: string, enum: [strength, hypertrophy, endurance, weight_loss], description: 'Defaults to your saved profile goal.' }
 *               equipment: { type: array, items: { type: string }, description: 'Defaults to your saved profile equipment.' }
 *               days_per_week: { type: integer, minimum: 1, maximum: 7, description: 'How many training days to plan for.' }
 *           example:
 *             goal: strength
 *             days_per_week: 3
 *     responses:
 *       200:
 *         description: A freshly generated (but not saved) routine suggestion.
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Recommendation' }
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       404: { $ref: '#/components/responses/NotFound' }
 *       422:
 *         description: "No exercises match the equipment you have access to, so a routine can't be built."
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 *             example: { error: unprocessable, message: 'No exercises available for the given equipment' }
 */
router.post('/', validateBody(recommendationSchema), recommend);

export default router;

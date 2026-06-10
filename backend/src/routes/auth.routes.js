import { Router } from 'express';
import { generateToken } from '../controllers/auth.controller.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Generate an API key to authenticate all other requests.
 */

/**
 * @swagger
 * /auth/token:
 *   post:
 *     summary: Generate or rotate your API key
 *     description: |
 *       Returns a fresh UUID token for the demo user.
 *       Use it as `Authorization: Bearer <token>` on every protected endpoint.
 *       Calling this again invalidates the previous token.
 *       No auth required — this is the entry point.
 *     tags: [Auth]
 *     security: []
 *     responses:
 *       200:
 *         description: A newly generated API key.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *                   format: uuid
 *                   example: "a1b2c3d4-e5f6-7890-abcd-ef1234567890"
 *       404: { $ref: '#/components/responses/NotFound' }
 */
router.post('/token', generateToken);

export default router;

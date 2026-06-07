import { Router } from 'express';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Health
 *   description: Quick check that the server is alive.
 */

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Is the server up?
 *     description: Returns a simple OK message. Useful for checking that the backend is running.
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: The server is running.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status: { type: string, example: ok }
 */
router.get('/', (req, res) => {
  res.json({ status: 'ok' });
});

export default router;

import prisma from '../db/client.js';
import { generateRecommendation } from '../services/recommendation.service.js';
import { notFound } from '../utils/errors.js';

export async function recommend(req, res) {
  const user = await prisma.user.findUnique({ where: { id: req.userId } });
  if (!user) throw notFound('User profile not found');

  const level = req.body.level ?? user.level;
  const goal = req.body.goal ?? user.goal;
  const equipment = req.body.equipment ?? user.equipmentAccess;
  const days_per_week = req.body.days_per_week;

  const routine = await generateRecommendation({ level, goal, equipment, days_per_week });
  res.json(routine);
}

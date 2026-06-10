import { randomUUID } from 'crypto';
import prisma from '../db/client.js';
import { notFound } from '../utils/errors.js';

export async function generateToken(req, res) {
  const user = await prisma.user.findUnique({ where: { id: 1 } });
  if (!user) throw notFound('Demo user not found — run db:seed first');
  const apiKey = randomUUID();
  await prisma.user.update({ where: { id: 1 }, data: { apiKey } });
  res.json({ token: apiKey });
}

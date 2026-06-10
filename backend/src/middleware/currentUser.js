import prisma from '../db/client.js';
import { unauthorized } from '../utils/errors.js';

export async function currentUser(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader?.startsWith('Bearer ')) {
    throw unauthorized('Missing or invalid Authorization header');
  }
  const token = authHeader.slice(7);
  const user = await prisma.user.findUnique({ where: { apiKey: token } });
  if (!user) throw unauthorized('Invalid API key');
  req.userId = user.id;
  next();
}

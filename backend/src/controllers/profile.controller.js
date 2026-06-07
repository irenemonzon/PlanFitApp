import prisma from '../db/client.js';
import { notFound, unprocessable } from '../utils/errors.js';
import { getEquipmentList } from '../services/exerciseDb.service.js';

export async function getProfile(req, res) {
  const user = await prisma.user.findUnique({ where: { id: req.userId } });
  if (!user) throw notFound('Profile not found');
  res.json(user);
}

export async function patchProfile(req, res) {
  const { level, goal, equipment_access } = req.body;

  if (equipment_access) {
    const validEquipment = await getEquipmentList();
    const invalid = equipment_access.filter((e) => !validEquipment.includes(e));
    if (invalid.length > 0) {
      throw unprocessable(`Invalid equipment values: ${invalid.join(', ')}`, 'invalid_equipment');
    }
  }

  const user = await prisma.user.update({
    where: { id: req.userId },
    data: {
      ...(level && { level }),
      ...(goal && { goal }),
      ...(equipment_access && { equipmentAccess: equipment_access }),
    },
  });
  res.json(user);
}

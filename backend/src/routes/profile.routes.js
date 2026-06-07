import { Router } from 'express';
import { getProfile, patchProfile } from '../controllers/profile.controller.js';
import { validateBody } from '../middleware/validate.js';
import { profilePatchSchema } from '../lib/schemas.js';

const router = Router();

router.get('/', getProfile);
router.patch('/', validateBody(profilePatchSchema), patchProfile);

export default router;

import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { getProfile, listUsers, updateProfile } from '../controllers/userController.js';

const router = Router();

router.get('/me', requireAuth, getProfile);
router.put('/me', requireAuth, updateProfile);
router.get('/', requireAuth, listUsers);

export default router;


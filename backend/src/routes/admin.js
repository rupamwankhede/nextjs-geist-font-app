import { Router } from 'express';
import { requireAdmin, requireAuth } from '../middleware/auth.js';
import { dashboard, setRole } from '../controllers/adminController.js';

const router = Router();

router.get('/dashboard', requireAuth, requireAdmin, dashboard);
router.post('/role', requireAuth, requireAdmin, setRole);

export default router;


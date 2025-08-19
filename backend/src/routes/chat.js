import { Router } from 'express';
import { chat } from '../controllers/chatController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.post('/', requireAuth, chat);

export default router;


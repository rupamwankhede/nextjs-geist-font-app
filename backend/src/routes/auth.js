import { Router } from 'express';
import { me, signin, signup, signout } from '../controllers/authController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.post('/signup', signup);
router.post('/signin', signin);
router.post('/signout', signout);
router.get('/me', requireAuth, me);

export default router;


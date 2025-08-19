import { Router } from 'express';
import authRoutes from './auth.js';
import userRoutes from './users.js';
import postRoutes from './posts.js';
import adminRoutes from './admin.js';
import chatRoutes from './chat.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/posts', postRoutes);
router.use('/admin', adminRoutes);
router.use('/chat', chatRoutes);

router.get('/health', (_req, res) => res.json({ ok: true }));

export default router;


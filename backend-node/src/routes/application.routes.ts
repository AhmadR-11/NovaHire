import { Router } from 'express';
import { updateApplicationStatus, getApplicationById } from '../controllers/application.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

router.get('/:id', authMiddleware, getApplicationById);
router.patch('/:id/status', authMiddleware, updateApplicationStatus);

export default router;

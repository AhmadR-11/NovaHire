import { Router } from 'express';
import { createApplicantProfile, createEmployerProfile } from '../controllers/profile.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

router.post('/applicant', authMiddleware, createApplicantProfile);
router.post('/employer', authMiddleware, createEmployerProfile);

export default router;

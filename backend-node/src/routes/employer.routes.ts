import { Router } from 'express';
import { createEmployerProfile, createEmployerJob, getEmployerJobs, getEmployerJobCandidates } from '../controllers/employer.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { requireEmployer } from '../middlewares/role.middleware';

const router = Router();

// Apply auth and EMPLOYER role middleware to all routes in this router
router.use(authMiddleware, requireEmployer);

router.post('/profile', createEmployerProfile);
router.post('/jobs', createEmployerJob);
router.get('/jobs', getEmployerJobs);
router.get('/jobs/:jobId/candidates', getEmployerJobCandidates);

export default router;

import { Router } from 'express';
import { createApplicantProfile, applyForJob, getApplications } from '../controllers/applicant.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { requireApplicant } from '../middlewares/role.middleware';
import { upload } from '../middlewares/upload.middleware';

const router = Router();

router.use(authMiddleware, requireApplicant);
router.post('/profile', createApplicantProfile);
router.post('/apply', (req, res, next) => {
  upload.single('resume')(req, res, (err) => {
    if (err) {
      return res.status(400).json({ message: err.message });
    }
    next();
  });
}, applyForJob);

router.get('/applications', getApplications);

export default router;

import { Router } from 'express';
import { createJob, getJobs, getJobById } from '../controllers/job.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { upload } from '../middlewares/upload.middleware';

const router = Router();

router.get('/', getJobs);
router.get('/:id', getJobById);
router.post('/', authMiddleware, createJob);

// File upload endpoint for resumes/logos
router.post('/upload', authMiddleware, upload.single('file'), (req, res) => {
  if (!req.file) {
    res.status(400).json({ message: 'No file uploaded' });
    return;
  }
  res.status(200).json({ 
    message: 'File uploaded successfully', 
    fileUrl: `/uploads/${req.file.filename}` 
  });
});

export default router;

import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes';

import jobRoutes from './routes/job.routes';
import profileRoutes from './routes/profile.routes';
import applicationRoutes from './routes/application.routes';
import employerRoutes from './routes/employer.routes';
import applicantRoutes from './routes/applicant.routes';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/profiles', profileRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/employer', employerRoutes);
app.use('/api/applicant', applicantRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK' });
});

export default app;

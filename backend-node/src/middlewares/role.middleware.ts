import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth.middleware';

export const requireEmployer = (req: AuthRequest, res: Response, next: NextFunction): void => {
  if (req.user?.role !== 'EMPLOYER') {
    res.status(403).json({ message: 'Access denied. Employer role required.' });
    return;
  }
  next();
};

export const requireApplicant = (req: AuthRequest, res: Response, next: NextFunction): void => {
  if (req.user?.role !== 'APPLICANT') {
    res.status(403).json({ message: 'Access denied. Applicant role required.' });
    return;
  }
  next();
};

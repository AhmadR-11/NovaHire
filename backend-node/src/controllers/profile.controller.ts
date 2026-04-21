import { Response } from 'express';
import { AuthRequest } from '../middlewares/auth.middleware';
import ApplicantProfile from '../models/ApplicantProfile';
import EmployerProfile from '../models/EmployerProfile';

export const createApplicantProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { firstName, lastName, fullName, ...rest } = req.body;
    const computedFullName = fullName || `${firstName || ''} ${lastName || ''}`.trim();
    const newProfile = new ApplicantProfile({ ...rest, fullName: computedFullName, userId: req.user?._id });
    await newProfile.save();
    res.status(201).json({ success: true, profile: newProfile });
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const createEmployerProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const newProfile = new EmployerProfile({ ...req.body, userId: req.user?._id });
    await newProfile.save();
    res.status(201).json({ success: true, profile: newProfile });
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

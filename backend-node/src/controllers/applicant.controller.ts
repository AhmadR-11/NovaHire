import { Response } from 'express';
import { AuthRequest } from '../middlewares/auth.middleware';
import ApplicantProfile from '../models/ApplicantProfile';
import Application from '../models/Application';
import EmployerProfile from '../models/EmployerProfile';

export const createApplicantProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { fullName, phone, firstName, lastName, ...rest } = req.body;
    const computedFullName = fullName || `${firstName || ''} ${lastName || ''}`.trim();
    const newProfile = new ApplicantProfile({ ...rest, fullName: computedFullName, phone, userId: req.user?._id });
    await newProfile.save();
    res.status(201).json(newProfile);
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const applyForJob = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { jobId } = req.body;
    if (!req.file) {
      res.status(400).json({ message: 'Resume file is required' });
      return;
    }

    const newApplication = new Application({
      jobId,
      applicantId: req.user?._id,
      resumeUrl: `/uploads/${req.file.filename}`,
      status: 'PENDING',
    });

    await newApplication.save();
    res.status(201).json({ message: 'Application submitted successfully', application: newApplication });
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getApplications = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const applications = await Application.find({ applicantId: req.user?._id })
      .populate({
        path: 'jobId',
        select: 'title employerId location',
      })
      .sort({ appliedAt: -1 });

    const appsWithDetails = await Promise.all(applications.map(async (app: any) => {
      const appObj = app.toObject();
      const job = appObj.jobId;
      let companyName = "Unknown Company";
      
      if (job && job.employerId) {
        const profile = await EmployerProfile.findOne({ userId: job.employerId });
        if (profile) companyName = profile.companyName;
      }
      
      return {
        ...appObj,
        jobTitle: job?.title || 'Unknown Job',
        company: companyName,
        location: job?.location || 'Unknown Location'
      };
    }));

    res.status(200).json(appsWithDetails);
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

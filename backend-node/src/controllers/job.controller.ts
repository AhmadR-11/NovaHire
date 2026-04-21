import { Request, Response } from 'express';
import Job from '../models/Job';
import EmployerProfile from '../models/EmployerProfile';
import { AuthRequest } from '../middlewares/auth.middleware';

export const createJob = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (req.user?.role !== 'EMPLOYER') {
      res.status(403).json({ message: 'Only employers can post jobs' });
      return;
    }

    const { title, location, salaryRange, description, requiredSkills } = req.body;

    const newJob = new Job({
      employerId: req.user._id,
      title,
      location,
      salaryRange,
      description,
      requiredSkills,
    });

    await newJob.save();
    res.status(201).json({ message: 'Job created successfully', job: newJob });
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getJobs = async (req: Request, res: Response): Promise<void> => {
  try {
    const jobs = await Job.find({ isActive: true }).sort({ createdAt: -1 }).populate('employerId', 'email');
    
    // Attach company name from EmployerProfile
    const jobsWithCompany = await Promise.all(jobs.map(async (job: any) => {
      const profile = await EmployerProfile.findOne({ userId: job.employerId._id });
      const jobObj = job.toObject();
      return {
        ...jobObj,
        companyName: profile?.companyName || "Unknown Company"
      };
    }));
    
    res.status(200).json(jobsWithCompany);
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getJobById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const job = await Job.findById(id).populate('employerId', 'email');
    if (!job) {
      res.status(404).json({ message: 'Job not found' });
      return;
    }
    
    // Attach company name from EmployerProfile
    const profile = await EmployerProfile.findOne({ userId: (job as any).employerId._id });
    const jobObj = job.toObject();
    const jobWithCompany = {
      ...jobObj,
      companyName: profile?.companyName || "Unknown Company"
    };
    
    res.status(200).json(jobWithCompany);
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

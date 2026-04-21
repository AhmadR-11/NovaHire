import { Response } from 'express';
import { AuthRequest } from '../middlewares/auth.middleware';
import EmployerProfile from '../models/EmployerProfile';
import Job from '../models/Job';
import Application from '../models/Application';
import ApplicantProfile from '../models/ApplicantProfile';

export const createEmployerProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { companyName, website, description } = req.body;
    const newProfile = new EmployerProfile({ 
      companyName, 
      website, 
      description, 
      userId: req.user?._id 
    });
    await newProfile.save();
    res.status(201).json(newProfile);
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const createEmployerJob = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { title, location, salaryRange, description, requiredSkills } = req.body;
    const newJob = new Job({
      employerId: req.user?._id,
      title, 
      location, 
      salaryRange, 
      description, 
      requiredSkills,
      isActive: true
    });
    await newJob.save();
    res.status(201).json(newJob);
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getEmployerJobs = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const jobs = await Job.find({ employerId: req.user?._id }).sort({ createdAt: -1 });
    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getEmployerJobCandidates = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { jobId } = req.params;
    
    // Query applications matching jobId and populate the applicantId (User)
    const applications = await Application.find({ jobId }).populate('applicantId', 'email');
    
    // Since applicant name is stored in ApplicantProfile, we need to map over applications
    // and manually fetch their corresponding profile to get the fullName
    const enrichedApplications = await Promise.all(applications.map(async (app: any) => {
      const appObj = app.toObject();
      const profile = await ApplicantProfile.findOne({ userId: app.applicantId._id });
      
      return {
        ...appObj,
        candidateName: profile?.fullName || appObj.applicantId.email,
        candidatePhone: profile?.phone
      };
    }));
    
    res.status(200).json(enrichedApplications);
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

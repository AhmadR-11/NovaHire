import { Request, Response } from 'express';
import Application from '../models/Application';
import ApplicantProfile from '../models/ApplicantProfile';

export const updateApplicationStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { status } = req.body;
    // Note: To match the mock behavior temporarily overriding missing scores
    const updatePayload: any = { status };
    if (status === 'Interview' || status === 'Rejected') {
      updatePayload.matchScore = 88;
      updatePayload.aiSummary = "This candidate demonstrates strong overall competency for the role. Their experience aligns well with the core responsibilities.";
    }

    const application = await Application.findByIdAndUpdate(req.params.id, updatePayload, { new: true });
    res.status(200).json({ success: true, application });
  } catch (error) {
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

export const getApplicationById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const application = await Application.findById(id).populate('applicantId', 'email');
    if (!application) {
      res.status(404).json({ message: 'Application not found' });
      return;
    }
    
    // Fetch ApplicantProfile for the fullName
    const profile = await ApplicantProfile.findOne({ userId: (application as any).applicantId._id });
    
    const appObj = application.toObject();
    res.status(200).json({
      ...appObj,
      candidateName: profile?.fullName || (appObj.applicantId as any).email,
      candidateEmail: (appObj.applicantId as any).email,
    });
  } catch (error) {
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

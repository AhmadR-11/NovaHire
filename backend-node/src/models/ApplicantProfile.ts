import mongoose, { Schema, Document } from 'mongoose';

export interface IApplicantProfile extends Document {
  userId: mongoose.Types.ObjectId;
  fullName: string;
  phone?: string;
  defaultResumeUrl?: string;
}

const ApplicantProfileSchema: Schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  fullName: { type: String, required: true },
  phone: { type: String },
  defaultResumeUrl: { type: String },
});

export default mongoose.model<IApplicantProfile>('ApplicantProfile', ApplicantProfileSchema);

import mongoose, { Schema, Document } from 'mongoose';

export enum ApplicationStatus {
  PENDING = 'PENDING',
  SCORED = 'SCORED',
  REJECTED = 'REJECTED',
}

export interface IApplication extends Document {
  jobId: mongoose.Types.ObjectId;
  applicantId: mongoose.Types.ObjectId;
  resumeUrl: string;
  status: ApplicationStatus;
  matchScore: number | null;
  aiSummary: string | null;
  appliedAt: Date;
}

const ApplicationSchema: Schema = new Schema({
  jobId: { type: Schema.Types.ObjectId, ref: 'Job', required: true },
  applicantId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  resumeUrl: { type: String, required: true },
  status: { type: String, enum: Object.values(ApplicationStatus), default: ApplicationStatus.PENDING },
  matchScore: { type: Number, default: null },
  aiSummary: { type: String, default: null },
  appliedAt: { type: Date, default: Date.now },
});

export default mongoose.model<IApplication>('Application', ApplicationSchema);

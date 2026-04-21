import mongoose, { Schema, Document } from 'mongoose';

export interface IJob extends Document {
  employerId: mongoose.Types.ObjectId;
  title: string;
  location: string;
  salaryRange?: string;
  description: string;
  requiredSkills: string[];
  isActive: boolean;
  createdAt: Date;
}

const JobSchema: Schema = new Schema({
  employerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  location: { type: String, required: true },
  salaryRange: { type: String },
  description: { type: String, required: true },
  requiredSkills: [{ type: String }],
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model<IJob>('Job', JobSchema);

import mongoose, { Schema, Document } from 'mongoose';

export interface IEmployerProfile extends Document {
  userId: mongoose.Types.ObjectId;
  companyName: string;
  website?: string;
  logoUrl?: string;
  description?: string;
}

const EmployerProfileSchema: Schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  companyName: { type: String, required: true },
  website: { type: String },
  logoUrl: { type: String },
  description: { type: String },
});

export default mongoose.model<IEmployerProfile>('EmployerProfile', EmployerProfileSchema);

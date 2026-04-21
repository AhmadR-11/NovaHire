import mongoose, { Schema, Document } from 'mongoose';

export enum Role {
  APPLICANT = 'APPLICANT',
  EMPLOYER = 'EMPLOYER',
}

export interface IUser extends Document {
  email: string;
  passwordHash: string;
  role: Role;
  googleId?: string;
  createdAt: Date;
}

const UserSchema: Schema = new Schema({
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: Object.values(Role), required: true },
  googleId: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model<IUser>('User', UserSchema);

import mongoose, { Schema, type Model } from "mongoose";

export interface OtpDoc {
  email: string;
  /** bcrypt hash of the 6-digit code. */
  codeHash: string;
  attempts: number;
  expiresAt: Date;
}

const OTPSchema = new Schema<OtpDoc>({
  email: { type: String, required: true, lowercase: true, trim: true, unique: true },
  codeHash: { type: String, required: true },
  attempts: { type: Number, default: 0 },
  // TTL index: MongoDB removes the document once `expiresAt` passes.
  expiresAt: { type: Date, required: true, expires: 0 },
});

const OTP: Model<OtpDoc> =
  (mongoose.models.OTP as Model<OtpDoc>) || mongoose.model<OtpDoc>("OTP", OTPSchema);

export default OTP;

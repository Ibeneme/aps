import mongoose, { Schema, type Model, type Types } from "mongoose";

export const INQUIRY_STATUSES = ["new", "contacted", "closed"] as const;
export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];

export interface InquiryDoc {
  _id: Types.ObjectId;
  name: string;
  email: string;
  phone: string;
  location: string;
  service?: string;
  message: string;
  locale?: string;
  status: InquiryStatus;
  read: boolean;
  created_at: Date;
  updated_at: Date;
}

const InquirySchema = new Schema<InquiryDoc>(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 200 },
    phone: { type: String, required: true, trim: true, maxlength: 40 },
    location: { type: String, required: true, trim: true, maxlength: 60 },
    service: { type: String, trim: true, maxlength: 80, default: "" },
    message: { type: String, required: true, maxlength: 5000 },
    locale: { type: String, default: "en" },
    status: { type: String, enum: INQUIRY_STATUSES, default: "new" },
    read: { type: Boolean, default: false },
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
);

InquirySchema.index({ created_at: -1 });
InquirySchema.index({ email: 1 });

const Inquiry: Model<InquiryDoc> =
  (mongoose.models.Inquiry as Model<InquiryDoc>) || mongoose.model<InquiryDoc>("Inquiry", InquirySchema);

export default Inquiry;

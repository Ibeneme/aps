import mongoose, { Schema, type Model, type Types } from "mongoose";

export type AdminRole = "admin" | "superadmin";

export interface AdminDoc {
  _id: Types.ObjectId;
  email: string;
  /** bcrypt hash — never the plain password. */
  password: string;
  role: AdminRole;
  created_at: Date;
  updated_at: Date;
}

const AdminSchema = new Schema<AdminDoc>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["admin", "superadmin"], default: "admin" },
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
);

const Admin: Model<AdminDoc> =
  (mongoose.models.Admin as Model<AdminDoc>) || mongoose.model<AdminDoc>("Admin", AdminSchema);

export default Admin;

import { Schema, model, models, Document, Types } from "mongoose";

export interface IStudent extends Document {
  name: string;
  branch: Types.ObjectId | { _id: string; name: string };
  gender: string;
  dob: Date;
  mobile: string;
  city: string;
  email: string;
  address: string;
  photo?: string;
}

const studentSchema = new Schema<IStudent>(
  {
    name: { type: String, required: true },
    branch: { type: Schema.Types.ObjectId, ref: "Branch", required: true },
    gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
    dob: { type: Date, required: true },
    mobile: { type: String, required: true },
    city: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    address: { type: String, required: true },
    photo: { type: String, default: "" },
  },
  { timestamps: true }
);

const Student = models.Student || model<IStudent>("Student", studentSchema);
export default Student;
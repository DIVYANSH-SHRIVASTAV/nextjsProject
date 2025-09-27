import { Schema, model, models, Document } from "mongoose";

export interface IBranch extends Document {
  name: string;
}

const branchSchema = new Schema<IBranch>(
  {
    name: { type: String, required: true }
  },
  { timestamps: true }
);

const Branch = models.Branch || model<IBranch>("Branch", branchSchema);

export default Branch;
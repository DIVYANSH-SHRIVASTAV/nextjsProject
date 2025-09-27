import { Schema, model, models, Document } from "mongoose";

export interface IPublication extends Document {
  name: string;
}

const publicationSchema = new Schema<IPublication>(
  {
    name: { type: String, required: true }
  },
  { timestamps: true }
);

const Publication = models.Publication || model<IPublication>("Publication", publicationSchema);

export default Publication;
import { Schema, model, models, Document, Types } from "mongoose";

export interface IBook extends Document {
  name: string;
  details?: string;
  author: string;
  publication: Types.ObjectId | { _id: string; name: string };
  branch: Types.ObjectId | { _id: string; name: string };
  price: number;
  quantity: number;
  available?: number;   // ✅ NEW field
  rent?: boolean;       // ✅ NEW field
}

const bookSchema = new Schema<IBook>(
  {
    name: { type: String, required: true },
    details: String,
    author: { type: String, required: true },
    publication: { type: Schema.Types.ObjectId, ref: "Publication", required: true },
    branch: { type: Schema.Types.ObjectId, ref: "Branch", required: true },
    price: { type: Number, default: 0 },
    quantity: { type: Number, default: 1 },
    available: { type: Number, default: 0 }, // books in library
    rent: { type: Boolean, default: false }, // rent available?
  },
  { timestamps: true }
);

const Book = models.Book || model<IBook>("Book", bookSchema);
export default Book;
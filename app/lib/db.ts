// lib/db.ts
import mongoose from "mongoose";

// const MONGODB_URI = "mongodb+srv://divyanshshrivastav22_db_user:1B0Vl0NbCnnsqSd4@cluster0.xalqqhf.mongodb.net/";
const MONGODB_URI = "mongodb+srv://divyanshshrivastav22_db_user:BgqZ5KQ6s3hXrgkZ@cluster0.ortxf69.mongodb.net/digital-library?retryWrites=true&w=majority";

if (!MONGODB_URI) throw new Error("⚠️ MongoDB URI not found in .env file");

let isConnected = false;

export const connectDB = async () => {
  if (isConnected) return;
  try {
    await mongoose.connect(MONGODB_URI);
    isConnected = true;
    console.log("✅ MongoDB Connected");
  } catch (err) {
    console.error("❌ Error connecting to MongoDB:", err);
  }
};
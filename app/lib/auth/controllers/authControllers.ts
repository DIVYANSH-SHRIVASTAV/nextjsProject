import User from "../models/userModel";
import { hashPassword, comparePassword, generateToken } from "../utils";
import { connectDB } from "../../db";

export const registerUser = async (name: string, mobile: string, email: string, password: string) => {
  await connectDB();

  const existingUser = await User.findOne({ email });
  if (existingUser) throw new Error("User already exists");

  const hashedPassword = await hashPassword(password);
  const newUser = await User.create({ name, mobile, email, password: hashedPassword });

  return { id: newUser._id, name: newUser.name, mobile: newUser.mobile, email: newUser.email, role: newUser.role };
};

export const loginUser = async (email: string, password: string) => {
  await connectDB();

  const user = await User.findOne({ email });
  if (!user) throw new Error("User not found");

  const isMatch = await comparePassword(password, user.password);
  if (!isMatch) throw new Error("Invalid credentials");

  const token = generateToken(user._id.toString());

  return {
    user: { id: user._id, name: user.name, mobile: user.mobile, email: user.email, role: user.role },
    token,
    role: user.role,
  };
};
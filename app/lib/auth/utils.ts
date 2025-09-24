import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const hashPassword = async (plainPassword: string) => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(plainPassword, salt);
};

export const comparePassword = async (plainPassword: string, hashed: string) => {
  return bcrypt.compare(plainPassword, hashed);
};

export const generateToken = (userId: string) => {
  const SECRET = "supersecret";
  return jwt.sign({ id: userId }, SECRET, { expiresIn: "1d" });
};
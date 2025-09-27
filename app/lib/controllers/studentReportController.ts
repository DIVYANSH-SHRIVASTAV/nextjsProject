import Student from "../models/studentModel";

export async function getAllStudents() {
  return Student.find().populate("branch", "name"); // show branch name
}

export async function getStudentsByBranch(branchId: string) {
  return Student.find({ branch: branchId }).populate("branch", "name");
}

export async function getStudentsByName(name: string) {
  return Student.find({ name: { $regex: name, $options: "i" } }).populate("branch", "name");
}
import Student from "../models/studentModel";

export async function getStudents() {
  return Student.find().populate("branch", "name");
}

export async function addStudent(data: any) {
  const s = new Student(data);
  return s.save();
}

export async function updateStudent(id: string, data: any) {
  return Student.findByIdAndUpdate(id, data, { new: true }).populate("branch", "name");
}

export async function deleteStudent(id: string) {
  return Student.findByIdAndDelete(id);
}
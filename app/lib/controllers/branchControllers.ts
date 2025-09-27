import Branch, { IBranch } from "../models/branchModel";

export async function getBranches(): Promise<IBranch[]> {
  return Branch.find();
}

export async function addBranch(data: Partial<IBranch>): Promise<IBranch> {
  const branch = new Branch(data);
  return branch.save();
}

export async function updateBranch(id: string, data: Partial<IBranch>): Promise<IBranch | null> {
  return Branch.findByIdAndUpdate(id, data, { new: true });
}

export async function deleteBranch(id: string): Promise<IBranch | null> {
  return Branch.findByIdAndDelete(id);
}
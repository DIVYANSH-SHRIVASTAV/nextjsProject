import Publication, { IPublication } from "../models/publicationModel";

export async function getPublications(): Promise<IPublication[]> {
  return Publication.find();
}

export async function addPublication(data: Partial<IPublication>): Promise<IPublication> {
  const pub = new Publication(data);
  return pub.save();
}

export async function updatePublication(id: string, data: Partial<IPublication>): Promise<IPublication | null> {
  return Publication.findByIdAndUpdate(id, data, { new: true });
}

export async function deletePublication(id: string): Promise<IPublication | null> {
  return Publication.findByIdAndDelete(id);
}
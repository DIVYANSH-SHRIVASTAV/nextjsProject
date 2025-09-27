import Book from "../models/bookModel";

export async function getBooksByBranch(branchId: string) {
  return Book.find({ branch: branchId })
    .populate("publication", "name")
    .populate("branch", "name");
}

export async function getBooksByPublication(publicationId: string) {
  return Book.find({ publication: publicationId })
    .populate("publication", "name")
    .populate("branch", "name");
}
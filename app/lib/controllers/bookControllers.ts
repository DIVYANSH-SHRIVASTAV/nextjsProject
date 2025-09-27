import Book, { IBook } from "../models/bookModel";

export async function getBooks(): Promise<IBook[]> {
  return Book.find()
    .populate("publication", "name") // only bring the `name` field
    .populate("branch", "name");     // same here
}

export async function addBook(data: Partial<IBook>) {
  const book = new Book(data);
  return book.save();
}

export async function updateBook(id: string, data: Partial<IBook>) {
  return Book.findByIdAndUpdate(id, data, { new: true })
    .populate("publication", "name")
    .populate("branch", "name");
}

export async function deleteBook(id: string) {
  return Book.findByIdAndDelete(id);
}
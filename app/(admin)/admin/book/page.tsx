"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";

interface Book {
  _id: string;
  name: string;
  details?: string;
  author: string;
  publication: { _id: string; name: string };
  branch: { _id: string; name: string };
  price: number;
  quantity: number;
}

interface Branch { _id: string; name: string; }
interface Publication { _id: string; name: string; }

interface BookFormData {
  name: string;
  details?: string;
  author: string;
  publication: string; // publication _id
  branch: string;      // branch _id
  price: string;       // keep as string until submission
  quantity: string;    // keep as string until submission
}

function BookPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [publications, setPublications] = useState<Publication[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [formData, setFormData] = useState<BookFormData>({
    name: "",
    details: "",
    author: "",
    publication: "",
    branch: "",
    price: "",
    quantity: "",
  });

  const API_URL = "/api/Books";

  useEffect(() => {
    fetchBooks();
    fetchBranches();
    fetchPublications();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await axios.get(API_URL + "/GetBooks");
      setBooks(res.data);
    } catch (err) {
      console.error("Error fetching books:", err);
    }
  };

  const fetchBranches = async () => {
    try {
      const res = await axios.get("/api/Branches/GetBranches");
      setBranches(res.data);
    } catch (err) {
      console.error("Error fetching branches:", err);
    }
  };

  const fetchPublications = async () => {
    try {
      const res = await axios.get("/api/Publications/GetPublications");
      setPublications(res.data);
    } catch (err) {
      console.error("Error fetching publications:", err);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setFormData({
      name: "",
      details: "",
      author: "",
      publication: "",
      branch: "",
      price: "",
      quantity: "",
    });
    setEditingBook(null);
  };

  const handleOpenModal = () => {
    resetForm();
    setShowModal(true);
  };

  const handleEdit = (book: Book) => {
    setEditingBook(book);
    setFormData({
      name: book.name,
      details: book.details || "",
      author: book.author,
      publication: book.publication._id,
      branch: book.branch._id,
      price: String(book.price),
      quantity: String(book.quantity),
    });
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // ✅ Cast price & quantity to numbers
    const payload = {
      ...formData,
      price: Number(formData.price),
      quantity: Number(formData.quantity),
    };

    try {
      if (editingBook) {
        await axios.put(API_URL + "/UpdateBook", { id: editingBook._id, ...payload });
      } else {
        await axios.post(API_URL + "/AddBook", payload);
      }
      fetchBooks();
      setShowModal(false);
    } catch (err: any) {
  console.error("Error saving book:", err.response?.data || err.message, err);
}
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this book?")) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchBooks();
    } catch (err: any) {
      console.error("Error deleting book:", err.response?.data || err.message);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Manage Books</h2>
      <div className="mb-3 text-end">
        <button className="btn btn-primary" onClick={handleOpenModal}>+ Add Book</button>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5>{editingBook ? "Edit Book" : "Add Book"}</h5>
                <button className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleSubmit}>
                  <input name="name" value={formData.name} onChange={handleChange} placeholder="Book name" className="form-control mb-2" required />
                  <textarea name="details" value={formData.details} onChange={handleChange} placeholder="Details" className="form-control mb-2" />
                  <input name="author" value={formData.author} onChange={handleChange} placeholder="Author" className="form-control mb-2" required />

                  <select name="publication" value={formData.publication} onChange={handleChange} className="form-select mb-2" required>
                    <option value="">Select Publication</option>
                    {publications.map(pub => <option key={pub._id} value={pub._id}>{pub.name}</option>)}
                  </select>

                  <select name="branch" value={formData.branch} onChange={handleChange} className="form-select mb-2" required>
                    <option value="">Select Branch</option>
                    {branches.map(b => <option key={b._id} value={b._id}>{b.name}</option>)}
                  </select>

                  <input type="number" name="price" value={formData.price} onChange={handleChange} placeholder="Price" className="form-control mb-2" required />
                  <input type="number" name="quantity" value={formData.quantity} onChange={handleChange} placeholder="Quantity" className="form-control mb-2" required />

                  <div className="d-flex justify-content-end">
                    <button type="button" className="btn btn-secondary me-2" onClick={() => setShowModal(false)}>Cancel</button>
                    <button type="submit" className="btn btn-primary">{editingBook ? "Update" : "Add"}</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Table */}
      <table className="table table-bordered mt-3">
        <thead>
          <tr>
            <th>Name</th><th>Author</th><th>Publication</th><th>Branch</th><th>Price</th><th>Quantity</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.length > 0 ? books.map((book)=>(
            <tr key={book._id}>
              <td>{book.name}</td>
              <td>{book.author}</td>
              <td>{book.publication?.name}</td>
              <td>{book.branch?.name}</td>
              <td>{book.price}</td>
              <td>{book.quantity}</td>
              <td>
                <button className="btn btn-warning me-1" onClick={()=>handleEdit(book)}>Edit</button>
                <button className="btn btn-danger me-1" onClick={()=>handleDelete(book._id)}>Delete</button>
              </td>
            </tr>
          )) : (
            <tr><td colSpan={7} className="text-center">No Books Found</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default BookPage;
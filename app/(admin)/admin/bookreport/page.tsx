"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";

interface Book {
  _id: string;
  name: string;
  price: number;
  quantity: number;
  available: number;
  rent: boolean;
  publication: { _id: string; name: string };
  branch: { _id: string; name: string };
}

interface Branch { _id: string; name: string; }
interface Publication { _id: string; name: string; }

function BookReportPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [publications, setPublications] = useState<Publication[]>([]);
  const [selectedBranch, setSelectedBranch] = useState("");
  const [selectedPub, setSelectedPub] = useState("");

  useEffect(() => {
    fetchBranches();
    fetchPublications();
  }, []);

  const fetchBranches = async () => {
    const res = await axios.get("/api/Branches/GetBranches");
    setBranches(res.data);
  };
  const fetchPublications = async () => {
    const res = await axios.get("/api/Publications/GetPublications");
    setPublications(res.data);
  };

  const fetchByBranch = async () => {
    if (!selectedBranch) return alert("Select a branch first");
    const res = await axios.get(`/api/Reports/Branch/${selectedBranch}`);
    setBooks(res.data);
  };

  const fetchByPublication = async () => {
    if (!selectedPub) return alert("Select a publication first");
    const res = await axios.get(`/api/Reports/Publication/${selectedPub}`);
    setBooks(res.data);
  };

  return (
    <div className="container mt-4">
      <h2>Book Report</h2>

      {/* Select Branch */}
      <div className="mb-3">
        <label className="form-label">Select Branch</label>
        <select
          value={selectedBranch}
          onChange={(e) => setSelectedBranch(e.target.value)}
          className="form-select"
        >
          <option value="">Select Branch</option>
          {branches.map((b) => (
            <option key={b._id} value={b._id}>{b.name}</option>
          ))}
        </select>
        <button className="btn btn-primary mt-2" onClick={fetchByBranch}>
          View Branch Report
        </button>
      </div>

      {/* Select Publication */}
      <div className="mb-3">
        <label className="form-label">Select Publication</label>
        <select
          value={selectedPub}
          onChange={(e) => setSelectedPub(e.target.value)}
          className="form-select"
        >
          <option value="">Select Publication</option>
          {publications.map((p) => (
            <option key={p._id} value={p._id}>{p.name}</option>
          ))}
        </select>
        <button className="btn btn-primary mt-2" onClick={fetchByPublication}>
          View Publication Report
        </button>
      </div>

      <hr />

      {/* Report Table */}
      <table className="table table-bordered table-striped">
        <thead className="table-light">
          <tr>
            <th>Book Name</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Available</th>
            <th>Rent</th>
          </tr>
        </thead>
        <tbody>
          {books.length > 0 ? books.map((bk) => (
            <tr key={bk._id}>
              <td>{bk.name}</td>
              <td>{bk.price}</td>
              <td>{bk.quantity}</td>
              <td>{bk.available}</td>
              <td>{bk.rent ? "Yes" : "No"}</td>
            </tr>
          )) : (
            <tr><td colSpan={5} className="text-center">No Books Found</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default BookReportPage;
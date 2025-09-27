"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";

interface Branch {
  _id: string;
  name: string;
}

function BranchPage() {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [newBranch, setNewBranch] = useState<string>("");
  const [editId, setEditId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  const API_URL = "/api/Branches";

  useEffect(() => {
    setMounted(true);
    fetchBranches();
  }, []);

  const fetchBranches = async () => {
    try {
      const res = await axios.get<Branch[]>(API_URL + "/GetBranches");
      setBranches(res.data);
    } catch (err) {
      console.error("Error fetching branches:", err);
    }
  };

  const saveBranch = async () => {
    if (!newBranch.trim()) return;
    try {
      if (editId) {
        await axios.put(API_URL + "/UpdateBranch", { id: editId, name: newBranch });
        setEditId(null);
      } else {
        await axios.post(API_URL + "/AddBranch", { name: newBranch });
      }
      setNewBranch("");
      fetchBranches();
    } catch (err) {
      console.error("Error saving branch:", err);
    }
  };

  const deleteBranch = async (id: string) => {
    if (!confirm("Are you sure?")) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchBranches();
    } catch (err) {
      console.error("Error deleting branch:", err);
    }
  };

  const startEdit = (id: string, name: string) => {
    setNewBranch(name);
    setEditId(id);
  };

  return (
    <div className="container mt-4">
      <h2>Manage Branch</h2>

      {/* Input + Button */}
      <div className="mb-3">
        <input
          type="text"
          placeholder="Enter Branch Name"
          className="form-control"
          value={newBranch}
          onChange={(e) => setNewBranch(e.target.value)}
        />
      </div>

      <div className="mb-4">
        <button onClick={saveBranch} className="btn btn-primary me-2">
          {editId ? "Update Branch" : "Add Branch"}
        </button>
        {editId && (
          <button
            onClick={() => {
              setEditId(null);
              setNewBranch("");
            }}
            className="btn btn-secondary"
          >
            Cancel
          </button>
        )}
      </div>

      {/* Table */}
      <table className="table table-bordered table-striped">
        <thead className="table-light">
          <tr>
            <th>Id</th>
            <th>Branch Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {!mounted ? (
            <tr>
              <td colSpan={3} className="text-center">Loading...</td>
            </tr>
          ) : branches.length > 0 ? (
            branches.map((branch) => (
              <tr key={branch._id}>
                <td>{branch._id}</td>
                <td>{branch.name}</td>
                <td>
                  <button className="btn btn-warning me-1" onClick={() => startEdit(branch._id, branch.name)}>Edit</button>
                  <button className="btn btn-danger me-1" onClick={() => deleteBranch(branch._id)}>Delete</button>
                  {/* <button className="btn btn-success">View</button> */}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={3} className="text-center">No branches found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default BranchPage;
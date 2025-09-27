"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";

interface Branch {
  _id: string;
  name: string;
}
interface Student {
  _id: string;
  name: string;
  branch: Branch;
  gender: string;
  dob: string;
  mobile: string;
  city: string;
  email: string;
  photo?: string;
}

function StudentReportPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [branch, setBranch] = useState("");
  const [name, setName] = useState("");

  const fetchBranches = async () => {
    const res = await axios.get("/api/Branches/GetBranches");
    setBranches(res.data);
  };

  const fetchAll = async () => {
    const res = await axios.get("/api/Reports/Students/AllStudents");
    setStudents(res.data);
  };

  const fetchByBranch = async () => {
    if (!branch) return fetchAll();
    const res = await axios.get(`/api/Reports/Students/ByBranch/${branch}`);
    setStudents(res.data);
  };

  const fetchByName = async () => {
    if (!name) return fetchAll();
    const res = await axios.get(`/api/Reports/Students/ByName/${name}`);
    setStudents(res.data);
  };

  useEffect(() => {
    fetchBranches();
    fetchAll();
  }, []);

  return (
    <div className="container mt-4">
      <h2>Student Report</h2>

      {/* Filters */}
      <div className="card shadow-sm p-4 mb-4">
        <div className="row">
          <div className="col-md-4 mb-3">
            <label className="form-label">Select Branch</label>
            <select value={branch} onChange={(e) => setBranch(e.target.value)} className="form-select">
              <option value="">All Branches</option>
              {branches.map((b) => (
                <option key={b._id} value={b._id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-4 mb-3">
            <label className="form-label">Student Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="form-control"
              placeholder="Enter Student Name"
            />
          </div>
          <div className="col-md-4 mb-3 d-flex align-items-end">
            <button
              className="btn btn-primary w-100"
              onClick={() => (name ? fetchByName() : fetchByBranch())}
            >
              View Report
            </button>
          </div>
        </div>
      </div>

      {/* Report Table */}
      <div className="card shadow-sm p-4">
        <table className="table table-bordered table-striped">
          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Branch</th>
              <th>Gender</th>
              <th>DOB</th>
              <th>Mobile</th>
              <th>City</th>
              <th>Email</th>
              <th>Photo</th>
            </tr>
          </thead>
          <tbody>
            {students.length > 0 ? (
              students.map((s, i) => (
                <tr key={s._id}>
                  <td>{i + 1}</td>
                  <td>{s.name}</td>
                  <td>{s.branch?.name}</td>
                  <td>{s.gender}</td>
                  <td>{new Date(s.dob).toLocaleDateString()}</td>
                  <td>{s.mobile}</td>
                  <td>{s.city}</td>
                  <td>{s.email}</td>
                  <td>
                    {s.photo ? (
                      <img src={s.photo} alt={s.name} width="50" className="rounded" />
                    ) : (
                      "N/A"
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={9} className="text-center">No Students Found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StudentReportPage;
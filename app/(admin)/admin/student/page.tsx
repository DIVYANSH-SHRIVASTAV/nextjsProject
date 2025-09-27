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
  address: string;
  photo?: string;
}

export default function StudentPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [formData, setFormData] = useState<any>({
    name: "",
    branch: "",
    gender: "",
    mobile: "",
    email: "",
    dob: "",
    city: "",
    address: "",
    photo: "",
  });

  const STUDENT_API = "/api/Students";
  const BRANCH_API = "/api/Branches/GetBranches";

  useEffect(() => {
    fetchStudents();
    fetchBranches();
  }, []);

  const fetchStudents = async () => {
    const res = await axios.get(STUDENT_API + "/GetStudents");
    setStudents(res.data);
  };

  const fetchBranches = async () => {
    const res = await axios.get(BRANCH_API);
    setBranches(res.data);
  };

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, photo: reader.result });
      };
      reader.readAsDataURL(e.target.files[0]); // store base64 string
    }
  };

  const handleOpenModal = () => {
    setEditingStudent(null);
    setFormData({
      name: "",
      branch: "",
      gender: "",
      mobile: "",
      email: "",
      dob: "",
      city: "",
      address: "",
      photo: "",
    });
    setShowModal(true);
  };

  const handleEdit = (student: Student) => {
    setEditingStudent(student);
    setFormData({
      name: student.name,
      branch: student.branch._id,
      gender: student.gender,
      mobile: student.mobile,
      email: student.email,
      dob: student.dob.substring(0, 10),
      city: student.city,
      address: student.address,
      photo: student.photo || "",
    });
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingStudent) {
      await axios.put(STUDENT_API + "/UpdateStudent", { id: editingStudent._id, ...formData });
    } else {
      await axios.post(STUDENT_API + "/AddStudent", formData);
    }
    fetchStudents();
    setShowModal(false);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this student?")) return;
    await axios.delete(`${STUDENT_API}/${id}`);
    fetchStudents();
  };

  return (
    <div className="container mt-4">
      <h2>Manage Students</h2>

      <div className="text-end mb-3">
        <button className="btn btn-primary" onClick={handleOpenModal}>
          + Add Student
        </button>
      </div>

      {showModal && (
        <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5>{editingStudent ? "Edit Student" : "Add Student"}</h5>
                <button className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleSubmit}>
                  <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" className="form-control mb-2" required />

                  {/* Branch dropdown from DB */}
                  <select name="branch" value={formData.branch} onChange={handleChange} className="form-select mb-2" required>
                    <option value="">Select Branch</option>
                    {branches.map((b) => (
                      <option key={b._id} value={b._id}>
                        {b.name}
                      </option>
                    ))}
                  </select>

                  {/* Gender */}
                  <select name="gender" value={formData.gender} onChange={handleChange} className="form-select mb-2" required>
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>

                  <input name="mobile" value={formData.mobile} onChange={handleChange} placeholder="Mobile" className="form-control mb-2" required />
                  <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email" className="form-control mb-2" required />
                  <input type="date" name="dob" value={formData.dob} onChange={handleChange} className="form-control mb-2" required />
                  <input name="city" value={formData.city} onChange={handleChange} placeholder="City" className="form-control mb-2" required />
                  <textarea name="address" value={formData.address} onChange={handleChange} placeholder="Address" className="form-control mb-2" required />

                  {/* Photo Upload */}
                  <input type="file" accept="image/*" onChange={handleFileChange} className="form-control mb-2" />
                  {formData.photo && <img src={formData.photo} alt="preview" width="80" className="mt-2 rounded" />}

                  <div className="d-flex justify-content-end mt-3">
                    <button type="button" className="btn btn-secondary me-2" onClick={() => setShowModal(false)}>
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-primary">
                      {editingStudent ? "Update" : "Add"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      <table className="table table-bordered mt-3">
        <thead className="table-light">
          <tr>
            <th>Photo</th>
            <th>Name</th>
            <th>Branch</th>
            <th>Gender</th>
            <th>Mobile</th>
            <th>Email</th>
            <th>DOB</th>
            <th>City</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.length > 0 ? (
            students.map((s) => (
              <tr key={s._id}>
                <td>{s.photo ? <img src={s.photo} width="50" /> : "N/A"}</td>
                <td>{s.name}</td>
                <td>{s.branch?.name}</td>
                <td>{s.gender}</td>
                <td>{s.mobile}</td>
                <td>{s.email}</td>
                <td>{new Date(s.dob).toLocaleDateString()}</td>
                <td>{s.city}</td>
                <td>{s.address}</td>
                <td>
                  <button className="btn btn-warning btn-sm me-1" onClick={() => handleEdit(s)}>
                    Edit
                  </button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(s._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={10} className="text-center">
                No Students Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
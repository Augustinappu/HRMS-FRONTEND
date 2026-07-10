import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import api from "../api";

function AddEmployee() {
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
    salary: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setEmployee((previousEmployee) => ({
      ...previousEmployee,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      await api.post("/employees", {
        firstName: employee.firstName.trim(),
        lastName: employee.lastName.trim(),
        email: employee.email.trim(),
        department: employee.department.trim(),
        salary: Number(employee.salary),
      });

      alert("Employee added successfully.");
      navigate("/employees");
    } catch (error) {
      console.error("Add employee error:", error);

      const backendMessage =
        error.response?.data?.message ||
        error.response?.data ||
        "Unable to add employee.";

      setMessage(String(backendMessage));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-content">
        <Navbar />

        <main className="page-content">
          <div className="page-header">
            <div>
              <h1>Add Employee</h1>
              <p>Create a new employee record</p>
            </div>
          </div>

          <div className="form-card">
            <form onSubmit={handleSubmit}>
              <label>First Name</label>

              <input
                type="text"
                name="firstName"
                placeholder="Enter first name"
                value={employee.firstName}
                onChange={handleChange}
                required
              />

              <label>Last Name</label>

              <input
                type="text"
                name="lastName"
                placeholder="Enter last name"
                value={employee.lastName}
                onChange={handleChange}
                required
              />

              <label>Email Address</label>

              <input
                type="email"
                name="email"
                placeholder="Enter employee email"
                value={employee.email}
                onChange={handleChange}
                required
              />

              <label>Department</label>

              <input
                type="text"
                name="department"
                placeholder="Enter department"
                value={employee.department}
                onChange={handleChange}
                required
              />

              <label>Salary</label>

              <input
                type="number"
                name="salary"
                placeholder="Enter salary"
                value={employee.salary}
                onChange={handleChange}
                min="0"
                required
              />

              {message && (
                <div className="error-message">
                  {message}
                </div>
              )}

              <div className="form-actions">
                <button type="submit" disabled={loading}>
                  {loading ? "Saving..." : "Save Employee"}
                </button>

                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => navigate("/employees")}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}

export default AddEmployee;
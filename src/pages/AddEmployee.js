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

      <main className="main-content">
        <Navbar />

        <section className="page-content">
          <div className="page-header">
            <div>
              <p className="page-eyebrow">Employee Management</p>
              <h1>Add Employee</h1>
              <p className="page-description">
                Create a new employee record for your organisation.
              </p>
            </div>
          </div>

          <div className="form-card">
            <form className="employee-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="firstName">First Name</label>
                <input
                  id="firstName"
                  type="text"
                  name="firstName"
                  placeholder="Enter first name"
                  value={employee.firstName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="lastName">Last Name</label>
                <input
                  id="lastName"
                  type="text"
                  name="lastName"
                  placeholder="Enter last name"
                  value={employee.lastName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group form-group-full">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter employee email"
                  value={employee.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="department">Department</label>
                <input
                  id="department"
                  type="text"
                  name="department"
                  placeholder="Enter department"
                  value={employee.department}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="salary">Salary</label>
                <input
                  id="salary"
                  type="number"
                  name="salary"
                  placeholder="Enter salary"
                  value={employee.salary}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                  required
                />
              </div>

              {message && (
                <div className="error-message form-group-full">
                  {message}
                </div>
              )}

              <div className="form-actions form-group-full">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => navigate("/employees")}
                  disabled={loading}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={loading}
                >
                  {loading ? "Saving..." : "Save Employee"}
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}

export default AddEmployee;
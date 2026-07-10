import React, {
  useCallback,
  useEffect,
  useState,
} from "react";

import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import api from "../api";

function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
    salary: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const loadEmployee = useCallback(async () => {
    setLoading(true);
    setMessage("");

    try {
      const response = await api.get(`/employees/${id}`);

      const data = response.data;

      setEmployee({
        firstName: data.firstName || "",
        lastName: data.lastName || "",
        email: data.email || "",
        department: data.department || "",
        salary: data.salary ?? "",
      });
    } catch (error) {
      console.error("Load employee error:", error);

      if (error.response?.status === 403) {
        setMessage(
          "Access denied. Please logout and login again as ADMIN."
        );
      } else if (error.response?.status === 404) {
        setMessage("Employee record not found.");
      } else {
        setMessage("Unable to load employee details.");
      }
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadEmployee();
  }, [loadEmployee]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setEmployee((previousEmployee) => ({
      ...previousEmployee,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSaving(true);
    setMessage("");

    try {
      await api.put(`/employees/${id}`, {
        firstName: employee.firstName.trim(),
        lastName: employee.lastName.trim(),
        email: employee.email.trim(),
        department: employee.department.trim(),
        salary: Number(employee.salary),
      });

      alert("Employee updated successfully.");
      navigate("/employees");
    } catch (error) {
      console.error("Update employee error:", error);

      const backendMessage =
        error.response?.data?.message ||
        error.response?.data ||
        "Unable to update employee.";

      setMessage(String(backendMessage));
    } finally {
      setSaving(false);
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
              <h1>Edit Employee</h1>
              <p>Update employee information</p>
            </div>
          </div>

          {loading ? (
            <p>Loading employee details...</p>
          ) : (
            <div className="form-card">
              <form onSubmit={handleSubmit}>
                <label>First Name</label>

                <input
                  type="text"
                  name="firstName"
                  value={employee.firstName}
                  onChange={handleChange}
                  required
                />

                <label>Last Name</label>

                <input
                  type="text"
                  name="lastName"
                  value={employee.lastName}
                  onChange={handleChange}
                  required
                />

                <label>Email Address</label>

                <input
                  type="email"
                  name="email"
                  value={employee.email}
                  onChange={handleChange}
                  required
                />

                <label>Department</label>

                <input
                  type="text"
                  name="department"
                  value={employee.department}
                  onChange={handleChange}
                  required
                />

                <label>Salary</label>

                <input
                  type="number"
                  name="salary"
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
                  <button type="submit" disabled={saving}>
                    {saving
                      ? "Updating..."
                      : "Update Employee"}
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
          )}
        </main>
      </div>
    </div>
  );
}

export default EditEmployee;
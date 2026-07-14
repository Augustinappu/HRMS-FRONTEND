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

      if (error.response?.status === 401) {
        setMessage(
          "Your session has expired. Please log in again."
        );
      } else if (error.response?.status === 403) {
        setMessage(
          "Access denied. Please log in using an administrator account."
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

      window.alert("Employee updated successfully.");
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

      <main className="main-content">
        <Navbar />

        <section className="page-content">
          <div className="page-header">
            <div>
              <p className="page-eyebrow">
                Employee Management
              </p>

              <h1>Edit Employee</h1>

              <p className="page-description">
                Update employee profile, department and salary
                information.
              </p>
            </div>
          </div>

          {loading ? (
            <div className="loading-panel">
              Loading employee details...
            </div>
          ) : (
            <div className="form-card">
              <form
                className="employee-form"
                onSubmit={handleSubmit}
              >
                <div className="form-group">
                  <label htmlFor="firstName">
                    First Name
                  </label>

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
                  <label htmlFor="lastName">
                    Last Name
                  </label>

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
                  <label htmlFor="email">
                    Email Address
                  </label>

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
                  <label htmlFor="department">
                    Department
                  </label>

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
                  <label htmlFor="salary">
                    Salary
                  </label>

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
                    onClick={() =>
                      navigate("/employees")
                    }
                    disabled={saving}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="primary-button"
                    disabled={saving}
                  >
                    {saving
                      ? "Updating..."
                      : "Update Employee"}
                  </button>
                </div>
              </form>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default EditEmployee;
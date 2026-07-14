import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import api from "../api";

function AddProfile() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    userOfficialEmail: "",
    userPersonalEmail: "",
    userName: "",
    department: "",
    designation: "",
    jobLevel: "",
    organizationName: "",
    active: true,
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      await api.post(
        "/api/user_profile_update/createProfile",
        formData
      );

      alert("Profile created successfully.");
      navigate("/profiles");
    } catch (error) {
      console.error("Create profile error:", error);

      const backendMessage =
        error.response?.data?.message ||
        error.response?.data ||
        "Unable to create profile.";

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
              <h1>Add User Profile</h1>
              <p>Create a new employee profile</p>
            </div>

            <button onClick={() => navigate("/profiles")}>
              Back
            </button>
          </div>

          {message && (
            <div className="error-message">{message}</div>
          )}

          <form className="employee-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>User Name</label>
              <input
                type="text"
                name="userName"
                value={formData.userName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Official Email</label>
              <input
                type="email"
                name="userOfficialEmail"
                value={formData.userOfficialEmail}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Personal Email</label>
              <input
                type="email"
                name="userPersonalEmail"
                value={formData.userPersonalEmail}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Department</label>
              <input
                type="text"
                name="department"
                value={formData.department}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Designation</label>
              <input
                type="text"
                name="designation"
                value={formData.designation}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Job Level</label>
              <input
                type="text"
                name="jobLevel"
                value={formData.jobLevel}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Organization Name</label>
              <input
                type="text"
                name="organizationName"
                value={formData.organizationName}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="active"
                  checked={formData.active}
                  onChange={handleChange}
                />
                Active Profile
              </label>
            </div>

            <div className="form-actions">
              <button
                type="button"
                onClick={() => navigate("/profiles")}
              >
                Cancel
              </button>

              <button type="submit" disabled={loading}>
                {loading ? "Saving..." : "Create Profile"}
              </button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}

export default AddProfile;
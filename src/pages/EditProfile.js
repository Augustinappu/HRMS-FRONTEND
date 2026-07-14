import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import api from "../api";

function EditProfile() {
  const { email } = useParams();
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

 useEffect(() => {
    loadProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
}, []);

  const loadProfile = async () => {
    try {
      const response = await api.get(
        `/api/user_profile_update/profile/${email}`
      );

      setFormData(response.data);
    } catch (error) {
      console.error(error);
      setMessage("Unable to load profile.");
    }
  };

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
      await api.put(
        `/api/user_profile_update/updateProfile/${email}`,
        formData
      );

      alert("Profile updated successfully.");
      navigate("/profiles");
    } catch (error) {
      console.error(error);
      setMessage("Unable to update profile.");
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
            <h1>Edit Profile</h1>
          </div>

          {message && (
            <div className="error-message">{message}</div>
          )}

          <form className="employee-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="userName"
              placeholder="User Name"
              value={formData.userName}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="userOfficialEmail"
              placeholder="Official Email"
              value={formData.userOfficialEmail}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="userPersonalEmail"
              placeholder="Personal Email"
              value={formData.userPersonalEmail}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="department"
              placeholder="Department"
              value={formData.department}
              onChange={handleChange}
            />

            <input
              type="text"
              name="designation"
              placeholder="Designation"
              value={formData.designation}
              onChange={handleChange}
            />

            <input
              type="text"
              name="jobLevel"
              placeholder="Job Level"
              value={formData.jobLevel}
              onChange={handleChange}
            />

            <input
              type="text"
              name="organizationName"
              placeholder="Organization Name"
              value={formData.organizationName}
              onChange={handleChange}
            />

            <label>
              <input
                type="checkbox"
                name="active"
                checked={formData.active}
                onChange={handleChange}
              />
              Active
            </label>

            <button type="submit" disabled={loading}>
              {loading ? "Updating..." : "Update Profile"}
            </button>
          </form>
        </main>
      </div>
    </div>
  );
}

export default EditProfile;
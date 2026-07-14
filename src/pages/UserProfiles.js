import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import api from "../api";

function UserProfiles() {
  const navigate = useNavigate();

  const [profiles, setProfiles] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const loadProfiles = async () => {
    setLoading(true);
    setMessage("");

    try {
      const response = await api.get(
        "/api/user_profile_update/allProfiles"
      );

      if (Array.isArray(response.data)) {
        setProfiles(response.data);
      } else {
        setProfiles([]);
      }
    } catch (error) {
      console.error("Profile loading error:", error);

      if (error.response?.status === 401) {
        setMessage("Session expired. Please login again.");
      } else if (error.response?.status === 403) {
        setMessage("Access denied. Please login again.");
      } else {
        setMessage("Unable to load user profiles.");
      }

      setProfiles([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfiles();
  }, []);

  const deleteProfile = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this profile?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await api.delete(
        `/api/user_profile_update/deleteProfile/${id}`
      );

      alert("Profile deleted successfully.");
      loadProfiles();
    } catch (error) {
      console.error("Delete profile error:", error);
      alert("Unable to delete profile.");
    }
  };

  const filteredProfiles = profiles.filter((profile) => {
    const searchableText = `
      ${profile.userName || ""}
      ${profile.userOfficialEmail || ""}
      ${profile.userPersonalEmail || ""}
      ${profile.department || ""}
      ${profile.designation || ""}
      ${profile.jobLevel || ""}
      ${profile.organizationName || ""}
    `.toLowerCase();

    return searchableText.includes(searchText.toLowerCase());
  });

  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-content">
        <Navbar />

        <main className="page-content">
          <div className="page-header">
            <div>
              <h1>User Profiles</h1>
              <p>Manage employee profile information</p>
            </div>

            <button onClick={() => navigate("/add-profile")}>
              + Add Profile
            </button>
          </div>

          <div className="employee-toolbar">
            <input
              type="text"
              placeholder="Search profile..."
              value={searchText}
              onChange={(event) =>
                setSearchText(event.target.value)
              }
            />

            <button onClick={loadProfiles}>Refresh</button>
          </div>

          {message && (
            <div className="error-message">{message}</div>
          )}

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Official Email</th>
                  <th>Personal Email</th>
                  <th>Department</th>
                  <th>Designation</th>
                  <th>Job Level</th>
                  <th>Organization</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="9">Loading profiles...</td>
                  </tr>
                ) : filteredProfiles.length === 0 ? (
                  <tr>
                    <td colSpan="9">No profiles found.</td>
                  </tr>
                ) : (
                  filteredProfiles.map((profile) => (
                    <tr key={profile.userOfficialEmail}>
                      <td>{profile.userName}</td>
                      <td>{profile.userOfficialEmail}</td>
                      <td>{profile.userPersonalEmail}</td>
                      <td>{profile.department}</td>
                      <td>{profile.designation}</td>
                      <td>{profile.jobLevel}</td>
                      <td>{profile.organizationName}</td>
                      <td>
                        {profile.active ? "Active" : "Inactive"}
                      </td>

                      <td className="action-buttons">
                        <button
                          onClick={() =>
                            navigate(
                              `/edit-profile/${encodeURIComponent(
                                profile.userOfficialEmail
                              )}`
                            )
                          }
                        >
                          Edit
                        </button>

                        <button
                          className="delete-button"
                          onClick={() =>
                            deleteProfile(profile.id)
                          }
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}

export default UserProfiles;
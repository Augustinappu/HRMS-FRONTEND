import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

function Attendance() {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAttendance = async () => {
    try {
      const response = await api.get("/api/attendance/all");
      setAttendance(response.data);
    } catch (error) {
      console.error("Error fetching attendance:", error);
      alert("Unable to load attendance records");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  const deleteAttendance = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this attendance record?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await api.delete(`/api/attendance/delete/${id}`);
      setAttendance((records) =>
        records.filter((record) => record.id !== id)
      );
    } catch (error) {
      console.error("Error deleting attendance:", error);
      alert("Unable to delete attendance record");
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Attendance Management</h1>
          <p>Manage employee attendance records</p>
        </div>

        <Link to="/add-attendance" className="primary-button">
          Add Attendance
        </Link>
      </div>

      {loading ? (
        <p>Loading attendance records...</p>
      ) : attendance.length === 0 ? (
        <div className="empty-state">
          <h3>No attendance records found</h3>
          <p>Add the first attendance record.</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Employee</th>
                <th>Date</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Working Hours</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {attendance.map((record) => (
                <tr key={record.id}>
                  <td>{record.id}</td>
                  <td>
                    <strong>{record.employeeName}</strong>
                    <div>Employee ID: {record.employeeId}</div>
                  </td>
                  <td>{record.date}</td>
                  <td>{record.checkIn || "-"}</td>
                  <td>{record.checkOut || "-"}</td>
                  <td>{record.workingHours ?? "-"}</td>
                  <td>
                    <span className="status-badge">
                      {record.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <Link
                        to={`/edit-attendance/${record.id}`}
                        className="edit-button"
                      >
                        Edit
                      </Link>

                      <button
                        type="button"
                        className="delete-button"
                        onClick={() => deleteAttendance(record.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Attendance;
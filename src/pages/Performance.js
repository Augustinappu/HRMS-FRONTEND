import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

function Performance() {
  const [performances, setPerformances] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPerformances = async () => {
    try {
      const response = await api.get("/api/performance/all");
      setPerformances(response.data);
    } catch (error) {
      console.error("Error fetching performance records:", error);
      alert("Unable to load performance records");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPerformances();
  }, []);

  const deletePerformance = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this performance record?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await api.delete(`/api/performance/delete/${id}`);

      setPerformances((records) =>
        records.filter((record) => record.id !== id)
      );
    } catch (error) {
      console.error("Error deleting performance record:", error);
      alert("Unable to delete performance record");
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Performance Management</h1>
          <p>Manage employee reviews, ratings and goals</p>
        </div>

        <Link to="/add-performance" className="primary-button">
          Add Performance
        </Link>
      </div>

      {loading ? (
        <p>Loading performance records...</p>
      ) : performances.length === 0 ? (
        <div className="empty-state">
          <h3>No performance records found</h3>
          <p>Add the first employee performance record.</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Employee</th>
                <th>Review Period</th>
                <th>Rating</th>
                <th>Goals Achieved</th>
                <th>Manager Comments</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {performances.map((performance) => (
                <tr key={performance.id}>
                  <td>{performance.id}</td>

                  <td>
                    <strong>{performance.employeeName}</strong>
                    <div>Employee ID: {performance.employeeId}</div>
                  </td>

                  <td>{performance.reviewPeriod}</td>
                  <td>{performance.rating ?? "-"}</td>
                  <td>{performance.goalsAchieved || "-"}</td>
                  <td>{performance.managerComments || "-"}</td>

                  <td>
                    <span className="status-badge">
                      {performance.performanceStatus}
                    </span>
                  </td>

                  <td>
                    <div className="action-buttons">
                      <Link
                        to={`/edit-performance/${performance.id}`}
                        className="edit-button"
                      >
                        Edit
                      </Link>

                      <button
                        type="button"
                        className="delete-button"
                        onClick={() => deletePerformance(performance.id)}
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

export default Performance;
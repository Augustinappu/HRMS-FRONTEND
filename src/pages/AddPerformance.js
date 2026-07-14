import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

function AddPerformance() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    employeeId: "",
    employeeName: "",
    reviewPeriod: "",
    rating: "",
    goalsAchieved: "",
    managerComments: "",
    performanceStatus: "Good",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      employeeId: Number(formData.employeeId),
      rating: Number(formData.rating),
    };

    try {
      await api.post("/api/performance/create", payload);

      alert("Performance record added successfully");
      navigate("/performance");
    } catch (error) {
      console.error("Error adding performance:", error);
      alert("Failed to add performance record");
    }
  };

  return (
    <div className="form-container">
      <h2>Add Performance</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          name="employeeId"
          placeholder="Employee ID"
          value={formData.employeeId}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="employeeName"
          placeholder="Employee Name"
          value={formData.employeeName}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="reviewPeriod"
          placeholder="Review Period, for example July 2026"
          value={formData.reviewPeriod}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="rating"
          placeholder="Rating"
          min="0"
          max="5"
          step="0.1"
          value={formData.rating}
          onChange={handleChange}
          required
        />

        <textarea
          name="goalsAchieved"
          placeholder="Goals Achieved"
          value={formData.goalsAchieved}
          onChange={handleChange}
          rows="4"
        />

        <textarea
          name="managerComments"
          placeholder="Manager Comments"
          value={formData.managerComments}
          onChange={handleChange}
          rows="4"
        />

        <select
          name="performanceStatus"
          value={formData.performanceStatus}
          onChange={handleChange}
          required
        >
          <option value="Excellent">Excellent</option>
          <option value="Very Good">Very Good</option>
          <option value="Good">Good</option>
          <option value="Average">Average</option>
          <option value="Needs Improvement">Needs Improvement</option>
        </select>

        <button type="submit">Save Performance</button>
      </form>
    </div>
  );
}

export default AddPerformance;
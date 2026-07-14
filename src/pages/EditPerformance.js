import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api";

function EditPerformance() {
  const { id } = useParams();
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

useEffect(() => {
    fetchPerformance();
    // eslint-disable-next-line react-hooks/exhaustive-deps
}, []);
  const fetchPerformance = async () => {
    try {
      const response = await api.get(`/api/performance/${id}`);

      setFormData({
        employeeId: response.data.employeeId || "",
        employeeName: response.data.employeeName || "",
        reviewPeriod: response.data.reviewPeriod || "",
        rating: response.data.rating || "",
        goalsAchieved: response.data.goalsAchieved || "",
        managerComments: response.data.managerComments || "",
        performanceStatus: response.data.performanceStatus || "Good",
      });
    } catch (error) {
      console.error(error);
      alert("Failed to load performance record");
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/api/performance/update/${id}`, {
        ...formData,
        employeeId: Number(formData.employeeId),
        rating: Number(formData.rating),
      });

      alert("Performance updated successfully");
      navigate("/performance");
    } catch (error) {
      console.error(error);
      alert("Failed to update performance");
    }
  };

  return (
    <div className="form-container">
      <h2>Edit Performance</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          name="employeeId"
          value={formData.employeeId}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="employeeName"
          value={formData.employeeName}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="reviewPeriod"
          value={formData.reviewPeriod}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          step="0.1"
          min="0"
          max="5"
          name="rating"
          value={formData.rating}
          onChange={handleChange}
          required
        />

        <textarea
          name="goalsAchieved"
          value={formData.goalsAchieved}
          onChange={handleChange}
          rows="4"
        />

        <textarea
          name="managerComments"
          value={formData.managerComments}
          onChange={handleChange}
          rows="4"
        />

        <select
          name="performanceStatus"
          value={formData.performanceStatus}
          onChange={handleChange}
        >
          <option value="Excellent">Excellent</option>
          <option value="Very Good">Very Good</option>
          <option value="Good">Good</option>
          <option value="Average">Average</option>
          <option value="Needs Improvement">Needs Improvement</option>
        </select>

        <button type="submit">
          Update Performance
        </button>
      </form>
    </div>
  );
}

export default EditPerformance;
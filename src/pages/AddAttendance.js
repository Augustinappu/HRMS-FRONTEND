import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

function AddAttendance() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    employeeId: "",
    employeeName: "",
    date: "",
    checkIn: "",
    checkOut: "",
    workingHours: "",
    status: "Present",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/api/attendance/create", formData);

      alert("Attendance added successfully");
      navigate("/attendance");
    } catch (error) {
      console.error(error);
      alert("Failed to add attendance");
    }
  };

  return (
    <div className="form-container">
      <h2>Add Attendance</h2>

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
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <label>Check In</label>
        <input
          type="time"
          name="checkIn"
          value={formData.checkIn}
          onChange={handleChange}
        />

        <label>Check Out</label>
        <input
          type="time"
          name="checkOut"
          value={formData.checkOut}
          onChange={handleChange}
        />

        <input
          type="number"
          step="0.1"
          name="workingHours"
          placeholder="Working Hours"
          value={formData.workingHours}
          onChange={handleChange}
        />

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="Present">Present</option>
          <option value="Absent">Absent</option>
          <option value="Half Day">Half Day</option>
          <option value="Work From Home">Work From Home</option>
        </select>

        <button type="submit">Save Attendance</button>
      </form>
    </div>
  );
}

export default AddAttendance;
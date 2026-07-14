import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api";

function EditAttendance() {
  const { id } = useParams();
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

  useEffect(() => {
    fetchAttendance();
    // eslint-disable-next-line react-hooks/exhaustive-deps
}, []);
  const fetchAttendance = async () => {
    try {
      const response = await api.get(`/api/attendance/${id}`);

      setFormData({
        employeeId: response.data.employeeId || "",
        employeeName: response.data.employeeName || "",
        date: response.data.date || "",
        checkIn: response.data.checkIn || "",
        checkOut: response.data.checkOut || "",
        workingHours: response.data.workingHours || "",
        status: response.data.status || "Present",
      });
    } catch (error) {
      console.error(error);
      alert("Failed to load attendance");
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
      await api.put(`/api/attendance/update/${id}`, formData);

      alert("Attendance updated successfully");
      navigate("/attendance");
    } catch (error) {
      console.error(error);
      alert("Failed to update attendance");
    }
  };

  return (
    <div className="form-container">
      <h2>Edit Attendance</h2>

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
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <input
          type="time"
          name="checkIn"
          value={formData.checkIn}
          onChange={handleChange}
        />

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

        <button type="submit">
          Update Attendance
        </button>
      </form>
    </div>
  );
}

export default EditAttendance;
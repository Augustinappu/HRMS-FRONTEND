import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

function AddPayroll() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    employeeId: "",
    employeeName: "",
    basicSalary: "",
    allowances: "",
    deductions: "",
    payMonth: "",
    paymentStatus: "Pending",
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
      basicSalary: Number(formData.basicSalary),
      allowances: Number(formData.allowances || 0),
      deductions: Number(formData.deductions || 0),
    };

    try {
      await api.post("/api/payroll/create", payload);

      alert("Payroll added successfully");
      navigate("/payroll");
    } catch (error) {
      console.error("Error adding payroll:", error);
      alert("Failed to add payroll");
    }
  };

  return (
    <div className="form-container">
      <h2>Add Payroll</h2>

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
          type="number"
          step="0.01"
          name="basicSalary"
          placeholder="Basic Salary"
          value={formData.basicSalary}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          step="0.01"
          name="allowances"
          placeholder="Allowances"
          value={formData.allowances}
          onChange={handleChange}
        />

        <input
          type="number"
          step="0.01"
          name="deductions"
          placeholder="Deductions"
          value={formData.deductions}
          onChange={handleChange}
        />

        <input
          type="text"
          name="payMonth"
          placeholder="Pay Month, for example July 2026"
          value={formData.payMonth}
          onChange={handleChange}
          required
        />

        <select
          name="paymentStatus"
          value={formData.paymentStatus}
          onChange={handleChange}
          required
        >
          <option value="Pending">Pending</option>
          <option value="Paid">Paid</option>
          <option value="Processing">Processing</option>
          <option value="Failed">Failed</option>
        </select>

        <button type="submit">Save Payroll</button>
      </form>
    </div>
  );
}

export default AddPayroll;
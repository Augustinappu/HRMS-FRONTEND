import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

function Payroll() {
  const [payrolls, setPayrolls] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPayrolls = async () => {
    try {
      const response = await api.get("/api/payroll/all");
      setPayrolls(response.data);
    } catch (error) {
      console.error("Error fetching payroll:", error);
      alert("Unable to load payroll records");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayrolls();
  }, []);

  const deletePayroll = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this payroll record?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await api.delete(`/api/payroll/delete/${id}`);

      setPayrolls((records) =>
        records.filter((record) => record.id !== id)
      );
    } catch (error) {
      console.error("Error deleting payroll:", error);
      alert("Unable to delete payroll record");
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Payroll Management</h1>
          <p>Manage employee salary and payment records</p>
        </div>

        <Link to="/add-payroll" className="primary-button">
          Add Payroll
        </Link>
      </div>

      {loading ? (
        <p>Loading payroll records...</p>
      ) : payrolls.length === 0 ? (
        <div className="empty-state">
          <h3>No payroll records found</h3>
          <p>Add the first payroll record.</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Employee</th>
                <th>Basic Salary</th>
                <th>Allowances</th>
                <th>Deductions</th>
                <th>Net Salary</th>
                <th>Pay Month</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {payrolls.map((payroll) => (
                <tr key={payroll.id}>
                  <td>{payroll.id}</td>

                  <td>
                    <strong>{payroll.employeeName}</strong>
                    <div>Employee ID: {payroll.employeeId}</div>
                  </td>

                  <td>₹{payroll.basicSalary ?? 0}</td>
                  <td>₹{payroll.allowances ?? 0}</td>
                  <td>₹{payroll.deductions ?? 0}</td>
                  <td>
                    <strong>₹{payroll.netSalary ?? 0}</strong>
                  </td>
                  <td>{payroll.payMonth}</td>

                  <td>
                    <span className="status-badge">
                      {payroll.paymentStatus}
                    </span>
                  </td>

                  <td>
                    <div className="action-buttons">
                      <Link
                        to={`/edit-payroll/${payroll.id}`}
                        className="edit-button"
                      >
                        Edit
                      </Link>

                      <button
                        type="button"
                        className="delete-button"
                        onClick={() => deletePayroll(payroll.id)}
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

export default Payroll;
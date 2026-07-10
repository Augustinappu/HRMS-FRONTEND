import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import api from "../api";

function Dashboard() {
  const [summary, setSummary] = useState({
    totalEmployees: 0,
    totalDepartments: 0,
    averageSalary: 0,
  });

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    setLoading(true);
    setMessage("");

    try {
      const [
        employeesResponse,
        departmentsResponse,
        salaryResponse,
      ] = await Promise.all([
        api.get("/dashboard/total-employees"),
        api.get("/dashboard/total-departments"),
        api.get("/dashboard/average-salary"),
      ]);

      setSummary({
        totalEmployees: employeesResponse.data,
        totalDepartments: departmentsResponse.data,
        averageSalary: salaryResponse.data,
      });
    } catch (error) {
      console.error("Dashboard error:", error);
      setMessage("Unable to load dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-content">
        <Navbar />

        <div className="page-content">
          <div className="page-header">
            <div>
              <h1>Dashboard</h1>
              <p>Welcome to NEXUS HRMS</p>
            </div>

            <button onClick={loadDashboard}>Refresh</button>
          </div>

          {message && <p className="error-message">{message}</p>}

          {loading ? (
            <p>Loading dashboard...</p>
          ) : (
            <div className="dashboard-cards">
              <div className="dashboard-card">
                <h3>Total Employees</h3>
                <h2>{summary.totalEmployees}</h2>
              </div>

              <div className="dashboard-card">
                <h3>Total Departments</h3>
                <h2>{summary.totalDepartments}</h2>
              </div>

              <div className="dashboard-card">
                <h3>Average Salary</h3>
                <h2>
                  ₹
                  {Number(summary.averageSalary || 0).toLocaleString(
                    "en-IN"
                  )}
                </h2>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import api from "../api";

function Dashboard() {
  const [summary, setSummary] = useState({
    totalEmployees: 0,
    totalDepartments: 0,
    averageSalary: 0,
    totalAttendanceRecords: 0,
    totalPayrollRecords: 0,
    totalPerformanceRecords: 0,
    totalPayrollAmount: 0,
    averagePerformanceRating: 0,
  });

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const loadDashboard = async () => {
    setLoading(true);
    setMessage("");

    try {
      const response = await api.get("/dashboard/summary");
      setSummary(response.data);
    } catch (error) {
      console.error("Dashboard error:", error);

      if (error.response?.status === 401) {
        setMessage("Your session has expired. Please log in again.");
      } else if (error.response?.status === 403) {
        setMessage("You do not have permission to access dashboard data.");
      } else if (error.code === "ERR_NETWORK") {
        setMessage("Backend is not reachable. Check whether Spring Boot is running.");
      } else {
        setMessage("Unable to load dashboard data.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const formatCurrency = (value) =>
    Number(value || 0).toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    });

  const formatRating = (value) => Number(value || 0).toFixed(1);

  const ratingPercentage = Math.min(
    (Number(summary.averagePerformanceRating || 0) / 5) * 100,
    100
  );

  const currentDate = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const dashboardCards = [
    {
      label: "Workforce",
      title: "Total Employees",
      value: summary.totalEmployees,
      icon: "👥",
      className: "employee-card",
      description: "Registered employees",
    },
    {
      label: "Organisation",
      title: "Departments",
      value: summary.totalDepartments,
      icon: "🏢",
      className: "department-card",
      description: "Active departments",
    },
    {
      label: "Compensation",
      title: "Average Salary",
      value: formatCurrency(summary.averageSalary),
      icon: "₹",
      className: "salary-card",
      description: "Average employee salary",
    },
    {
      label: "Attendance",
      title: "Attendance Records",
      value: summary.totalAttendanceRecords,
      icon: "✓",
      className: "attendance-card",
      description: "Total attendance entries",
    },
    {
      label: "Payroll",
      title: "Payroll Records",
      value: summary.totalPayrollRecords,
      icon: "💳",
      className: "payroll-card",
      description: "Processed payroll entries",
    },
    {
      label: "Performance",
      title: "Performance Reviews",
      value: summary.totalPerformanceRecords,
      icon: "★",
      className: "performance-card",
      description: "Employee review records",
    },
  ];

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Navbar />

        <section className="page-content dashboard-page">
          <div className="dashboard-title-row">
            <div>
              <p className="page-eyebrow">HRMS OVERVIEW</p>
              <h1>Dashboard</h1>
              <p className="page-description">
                Monitor your workforce, payroll, attendance and performance.
              </p>
            </div>

            <button
              type="button"
              className="refresh-button"
              onClick={loadDashboard}
              disabled={loading}
            >
              <span>{loading ? "⟳" : "↻"}</span>
              {loading ? "Refreshing..." : "Refresh Dashboard"}
            </button>
          </div>

          <section className="dashboard-welcome-banner">
            <div className="welcome-content">
              <span className="welcome-badge">WORKFORCE MANAGEMENT</span>
              <h2>Welcome to your HRMS workspace</h2>
              <p>
                Get a complete overview of employee records and important
                organisational information.
              </p>

              <span className="dashboard-date">{currentDate}</span>
            </div>

            <div className="welcome-visual">
              <div className="welcome-visual-circle">
                <span>HR</span>
              </div>
            </div>
          </section>

          {message && (
            <div className="dashboard-error-message">
              <div>
                <strong>Dashboard unavailable</strong>
                <p>{message}</p>
              </div>

              <button type="button" onClick={loadDashboard}>
                Retry
              </button>
            </div>
          )}

          {loading ? (
            <div className="dashboard-loading-grid">
              {Array.from({ length: 6 }).map((_, index) => (
                <div className="dashboard-skeleton" key={index}>
                  <div className="skeleton-icon"></div>
                  <div className="skeleton-line skeleton-short"></div>
                  <div className="skeleton-line skeleton-large"></div>
                  <div className="skeleton-line"></div>
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className="dashboard-section-heading">
                <div>
                  <p className="section-eyebrow">LIVE SUMMARY</p>
                  <h2>Organisation overview</h2>
                </div>

                <span className="summary-status">
                  <span className="status-dot"></span>
                  Data up to date
                </span>
              </div>

              <div className="dashboard-cards">
                {dashboardCards.map((card) => (
                  <article
                    className={`dashboard-card ${card.className}`}
                    key={card.title}
                  >
                    <div className="dashboard-card-top">
                      <div className="dashboard-card-icon">
                        {card.icon}
                      </div>

                      <span className="card-label">{card.label}</span>
                    </div>

                    <div className="dashboard-card-body">
                      <h2>{card.value}</h2>
                      <h3>{card.title}</h3>
                      <p>{card.description}</p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="dashboard-bottom-grid">
                <article className="dashboard-summary-panel payroll-summary-panel">
                  <div className="summary-panel-header">
                    <div>
                      <span className="summary-panel-label">
                        FINANCIAL OVERVIEW
                      </span>
                      <h3>Total Payroll Value</h3>
                    </div>

                    <div className="summary-panel-icon">₹</div>
                  </div>

                  <h2>{formatCurrency(summary.totalPayrollAmount)}</h2>

                  <p>
                    Combined net salary value available in payroll records.
                  </p>

                  <div className="summary-panel-footer">
                    <span>{summary.totalPayrollRecords} payroll records</span>
                    <span>Updated from HRMS</span>
                  </div>
                </article>

                <article className="dashboard-summary-panel rating-summary-panel">
                  <div className="summary-panel-header">
                    <div>
                      <span className="summary-panel-label">
                        EMPLOYEE PERFORMANCE
                      </span>
                      <h3>Average Rating</h3>
                    </div>

                    <div className="summary-panel-icon">★</div>
                  </div>

                  <div className="rating-value-row">
                    <h2>
                      {formatRating(summary.averagePerformanceRating)}
                      <small>/5</small>
                    </h2>

                    <span className="rating-stars">
                      {Number(summary.averagePerformanceRating || 0) >= 1
                        ? "★★★★★"
                        : "☆☆☆☆☆"}
                    </span>
                  </div>

                  <div className="rating-progress">
                    <div
                      className="rating-progress-fill"
                      style={{ width: `${ratingPercentage}%` }}
                    ></div>
                  </div>

                  <div className="summary-panel-footer">
                    <span>
                      {summary.totalPerformanceRecords} performance reviews
                    </span>
                    <span>{Math.round(ratingPercentage)}% score</span>
                  </div>
                </article>
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
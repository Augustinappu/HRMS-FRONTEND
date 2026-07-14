import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";
import "./AIInsights.css";

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function AIInsights() {
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchInsights = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await axios.get(
        "https://employee-service-production-6d16.up.railway.app/api/ai/insights",
      {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setInsights(response.data);
    } catch (error) {
      console.error("AI Insights API error:", error);

      if (error.response?.status === 401) {
        setError("Your login session has expired. Please log in again.");
      } else if (error.response?.status === 403) {
        setError("Access denied. JWT token was not accepted.");
      } else if (error.code === "ERR_NETWORK") {
        setError(
          "Backend is not reachable. Make sure Spring Boot is running on port 8082."
        );
      } else {
        setError("Unable to load AI insights.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInsights();
  }, []);

  const createBarChartData = (chartObject, label) => {
    const safeData = chartObject ?? {};

    return {
      labels: Object.keys(safeData),
      datasets: [
        {
          label,
          data: Object.values(safeData),
          backgroundColor: "rgba(37, 99, 235, 0.75)",
          borderColor: "rgba(37, 99, 235, 1)",
          borderWidth: 1,
          borderRadius: 8,
        },
      ],
    };
  };

  const createDoughnutChartData = (chartObject, label) => {
    const safeData = chartObject ?? {};

    return {
      labels: Object.keys(safeData),
      datasets: [
        {
          label,
          data: Object.values(safeData),
          backgroundColor: [
            "rgba(37, 99, 235, 0.8)",
            "rgba(16, 185, 129, 0.8)",
            "rgba(245, 158, 11, 0.8)",
            "rgba(239, 68, 68, 0.8)",
            "rgba(139, 92, 246, 0.8)",
            "rgba(6, 182, 212, 0.8)",
          ],
          borderWidth: 0,
        },
      ],
    };
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: true,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          precision: 0,
        },
        grid: {
          color: "rgba(148, 163, 184, 0.15)",
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "68%",
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          usePointStyle: true,
          padding: 18,
        },
      },
    },
  };

  if (loading) {
    return (
      <div className="ai-page">
        <div className="ai-status-card">
          <div className="ai-loader"></div>
          <h2>Loading AI Insights...</h2>
          <p>Analysing workforce information</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="ai-page">
        <div className="ai-error-card">
          <h2>AI Insights could not be loaded</h2>
          <p>{error}</p>

          <button type="button" onClick={fetchInsights}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const employeesByDepartment = createBarChartData(
    insights.employeesByDepartment,
    "Employees"
  );

  const attendanceByStatus = createDoughnutChartData(
    insights.attendanceByStatus,
    "Attendance"
  );

  const payrollByStatus = createDoughnutChartData(
    insights.payrollByStatus,
    "Payroll"
  );

  const performanceByStatus = createBarChartData(
    insights.performanceByStatus,
    "Performance Records"
  );

  return (
    <div className="ai-page">
      <div className="ai-header">
        <div>
          <p className="ai-label">WORKFORCE INTELLIGENCE</p>
          <h1>AI Insights</h1>
          <p>Smart analysis generated from your HRMS records.</p>
        </div>

        <button type="button" onClick={fetchInsights}>
          Refresh Insights
        </button>
      </div>

      <div className="ai-grid">
        <div className="ai-card">
          <span>Total Employees</span>
          <h2>{insights.totalEmployees ?? 0}</h2>
          <small>Active workforce records</small>
        </div>

        <div className="ai-card">
          <span>Departments</span>
          <h2>{insights.totalDepartments ?? 0}</h2>
          <small>Departments represented</small>
        </div>

        <div className="ai-card">
          <span>Average Salary</span>
          <h2>
            ₹
            {Number(insights.averageSalary ?? 0).toLocaleString("en-IN", {
              maximumFractionDigits: 2,
            })}
          </h2>
          <small>Average employee salary</small>
        </div>

        <div className="ai-card">
          <span>Attendance Records</span>
          <h2>{insights.totalAttendanceRecords ?? 0}</h2>
          <small>Total attendance entries</small>
        </div>

        <div className="ai-card">
          <span>Payroll Records</span>
          <h2>{insights.totalPayrollRecords ?? 0}</h2>
          <small>Total payroll entries</small>
        </div>

        <div className="ai-card">
          <span>Performance Records</span>
          <h2>{insights.totalPerformanceRecords ?? 0}</h2>
          <small>Total review entries</small>
        </div>
      </div>

      <div className="ai-chart-grid">
        <div className="ai-chart-card">
          <div className="ai-chart-heading">
            <div>
              <span>Workforce</span>
              <h3>Employees by Department</h3>
            </div>
          </div>

          <div className="ai-chart-container">
            {Object.keys(insights.employeesByDepartment ?? {}).length > 0 ? (
              <Bar data={employeesByDepartment} options={barOptions} />
            ) : (
              <div className="ai-empty-chart">No department data available</div>
            )}
          </div>
        </div>

        <div className="ai-chart-card">
          <div className="ai-chart-heading">
            <div>
              <span>Attendance</span>
              <h3>Attendance Status</h3>
            </div>
          </div>

          <div className="ai-chart-container">
            {Object.keys(insights.attendanceByStatus ?? {}).length > 0 ? (
              <Doughnut
                data={attendanceByStatus}
                options={doughnutOptions}
              />
            ) : (
              <div className="ai-empty-chart">No attendance data available</div>
            )}
          </div>
        </div>

        <div className="ai-chart-card">
          <div className="ai-chart-heading">
            <div>
              <span>Payroll</span>
              <h3>Payment Status</h3>
            </div>
          </div>

          <div className="ai-chart-container">
            {Object.keys(insights.payrollByStatus ?? {}).length > 0 ? (
              <Doughnut data={payrollByStatus} options={doughnutOptions} />
            ) : (
              <div className="ai-empty-chart">No payroll data available</div>
            )}
          </div>
        </div>

        <div className="ai-chart-card">
          <div className="ai-chart-heading">
            <div>
              <span>Performance</span>
              <h3>Performance Status</h3>
            </div>
          </div>

          <div className="ai-chart-container">
            {Object.keys(insights.performanceByStatus ?? {}).length > 0 ? (
              <Bar data={performanceByStatus} options={barOptions} />
            ) : (
              <div className="ai-empty-chart">No performance data available</div>
            )}
          </div>
        </div>
      </div>

      <div className="ai-insight-grid">
        <div className="ai-insight-card">
          <span className="ai-insight-tag">WORKFORCE</span>
          <h3>Workforce Insight</h3>
          <p>{insights.workforceInsight}</p>
        </div>

        <div className="ai-insight-card">
          <span className="ai-insight-tag">SALARY</span>
          <h3>Salary Insight</h3>
          <p>{insights.salaryInsight}</p>
        </div>

        <div className="ai-insight-card">
          <span className="ai-insight-tag">ATTENDANCE</span>
          <h3>Attendance Insight</h3>
          <p>{insights.attendanceInsight}</p>
        </div>

        <div className="ai-insight-card ai-recommendation">
          <span className="ai-insight-tag">RECOMMENDATION</span>
          <h3>AI Recommendation</h3>
          <p>{insights.recommendation}</p>
        </div>
      </div>
    </div>
  );
}

export default AIInsights;
import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import api from "../api";

function Employees() {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const [page, setPage] = useState(0);
  const [size] = useState(5);
  const [totalPages, setTotalPages] = useState(1);

  const loadEmployees = useCallback(async () => {
    setLoading(true);
    setMessage("");

    try {
      const response = await api.get("/employees", {
        params: {
          page,
          size,
        },
      });

      console.log("Employees response:", response.data);

      if (Array.isArray(response.data)) {
        setEmployees(response.data);
        setTotalPages(1);
      } else if (Array.isArray(response.data?.content)) {
        setEmployees(response.data.content);
        setTotalPages(
          response.data.totalPages && response.data.totalPages > 0
            ? response.data.totalPages
            : 1
        );
      } else {
        setEmployees([]);
        setTotalPages(1);
      }
    } catch (error) {
      console.error("Employee loading error:", error);

      if (error.response?.status === 401) {
        setMessage("Session expired. Please logout and login again.");
      } else if (error.response?.status === 403) {
        setMessage("Access denied. Please logout and login again as ADMIN.");
      } else if (error.response?.status === 404) {
        setMessage("Employee API endpoint not found.");
      } else {
        setMessage("Unable to load employees.");
      }

      setEmployees([]);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  }, [page, size]);

  useEffect(() => {
    loadEmployees();
  }, [loadEmployees]);

  const getEmployeeName = (employee) => {
    const fullName = `${employee.firstName || ""} ${
      employee.lastName || ""
    }`.trim();

    return fullName || "Not provided";
  };

  const deleteEmployee = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await api.delete(`/employees/${id}`);

      alert("Employee deleted successfully.");

      if (employees.length === 1 && page > 0) {
        setPage((currentPage) => currentPage - 1);
      } else {
        loadEmployees();
      }
    } catch (error) {
      console.error("Delete employee error:", error);

      const backendMessage =
        error.response?.data?.message ||
        error.response?.data ||
        "Unable to delete employee.";

      alert(String(backendMessage));
    }
  };

  const downloadFile = async (endpoint, filename) => {
    try {
      const response = await api.get(endpoint, {
        responseType: "blob",
      });

      const fileUrl = window.URL.createObjectURL(
        new Blob([response.data])
      );

      const link = document.createElement("a");

      link.href = fileUrl;
      link.download = filename;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(fileUrl);
    } catch (error) {
      console.error("Download error:", error);
      alert("Unable to download file.");
    }
  };

  const filteredEmployees = employees.filter((employee) => {
    const searchableText = `
      ${employee.id || ""}
      ${getEmployeeName(employee)}
      ${employee.email || ""}
      ${employee.department || ""}
      ${employee.salary || ""}
    `.toLowerCase();

    return searchableText.includes(searchText.toLowerCase());
  });

  const goToPreviousPage = () => {
    if (page > 0) {
      setPage((currentPage) => currentPage - 1);
    }
  };

  const goToNextPage = () => {
    if (page < totalPages - 1) {
      setPage((currentPage) => currentPage + 1);
    }
  };

  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-content">
        <Navbar />

        <main className="page-content">
          <div className="page-header">
            <div>
              <h1>Employees</h1>
              <p>Manage workforce records</p>
            </div>

            <button onClick={() => navigate("/add-employee")}>
              + Add Employee
            </button>
          </div>

          <div className="employee-toolbar">
            <input
              type="text"
              placeholder="Search employee..."
              value={searchText}
              onChange={(event) => {
                setSearchText(event.target.value);
              }}
            />

            <button
              onClick={() =>
                downloadFile(
                  "/employees/export/excel",
                  "employees.xlsx"
                )
              }
            >
              Export Excel
            </button>

            <button
              onClick={() =>
                downloadFile(
                  "/employees/export/pdf",
                  "employees.pdf"
                )
              }
            >
              Export PDF
            </button>

            <button onClick={loadEmployees}>Refresh</button>
          </div>

          {message && (
            <div className="error-message">
              {message}
            </div>
          )}

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Salary</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="6">Loading employees...</td>
                  </tr>
                ) : filteredEmployees.length === 0 ? (
                  <tr>
                    <td colSpan="6">No employees found.</td>
                  </tr>
                ) : (
                  filteredEmployees.map((employee) => (
                    <tr key={employee.id}>
                      <td>{employee.id}</td>

                      <td>{getEmployeeName(employee)}</td>

                      <td>
                        {employee.email || "Not provided"}
                      </td>

                      <td>
                        {employee.department || "Not provided"}
                      </td>

                      <td>
                        ₹
                        {Number(
                          employee.salary || 0
                        ).toLocaleString("en-IN")}
                      </td>

                      <td className="action-buttons">
                        <button
                          onClick={() =>
                            navigate(
                              `/edit-employee/${employee.id}`
                            )
                          }
                        >
                          Edit
                        </button>

                        <button
                          className="delete-button"
                          onClick={() =>
                            deleteEmployee(employee.id)
                          }
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <button
              onClick={goToPreviousPage}
              disabled={page === 0}
            >
              Previous
            </button>

            <span>
              Page {page + 1} of {totalPages}
            </span>

            <button
              onClick={goToNextPage}
              disabled={page >= totalPages - 1}
            >
              Next
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Employees;
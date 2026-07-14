import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import api from "../api";

function Employees() {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState("");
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

      if (Array.isArray(response.data)) {
        setEmployees(response.data);
        setTotalPages(1);
        return;
      }

      if (Array.isArray(response.data?.content)) {
        setEmployees(response.data.content);

        const backendTotalPages = Number(
          response.data.totalPages
        );

        setTotalPages(
          backendTotalPages > 0 ? backendTotalPages : 1
        );

        return;
      }

      setEmployees([]);
      setTotalPages(1);
    } catch (error) {
      console.error("Employee loading error:", error);

      if (error.response?.status === 401) {
        setMessage(
          "Your session has expired. Please log in again."
        );
      } else if (error.response?.status === 403) {
        setMessage(
          "Access denied. Please log in using an administrator account."
        );
      } else if (error.response?.status === 404) {
        setMessage("Employee API endpoint was not found.");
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
    const firstName = employee.firstName || "";
    const lastName = employee.lastName || "";

    const fullName = `${firstName} ${lastName}`.trim();

    return fullName || "Not provided";
  };

  const formatSalary = (salary) => {
    return Number(salary || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    });
  };

  const filteredEmployees = useMemo(() => {
    const normalizedSearch = searchText
      .trim()
      .toLowerCase();

    if (!normalizedSearch) {
      return employees;
    }

    return employees.filter((employee) => {
      const searchableText = [
        employee.id,
        getEmployeeName(employee),
        employee.email,
        employee.department,
        employee.salary,
      ]
        .filter(
          (value) =>
            value !== null && value !== undefined
        )
        .join(" ")
        .toLowerCase();

      return searchableText.includes(normalizedSearch);
    });
  }, [employees, searchText]);

  const deleteEmployee = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await api.delete(`/employees/${id}`);

      window.alert("Employee deleted successfully.");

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

      window.alert(String(backendMessage));
    }
  };

  const downloadFile = async (
    endpoint,
    filename,
    fileType
  ) => {
    setDownloading(fileType);

    try {
      const response = await api.get(endpoint, {
        responseType: "blob",
      });

      const fileBlob = new Blob([response.data]);
      const fileUrl =
        window.URL.createObjectURL(fileBlob);

      const link = document.createElement("a");

      link.href = fileUrl;
      link.download = filename;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(fileUrl);
    } catch (error) {
      console.error("Download error:", error);
      window.alert("Unable to download the file.");
    } finally {
      setDownloading("");
    }
  };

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

      <main className="main-content">
        <Navbar />

        <section className="page-content">
          <div className="page-header">
            <div>
              <p className="page-eyebrow">
                Employee Management
              </p>

              <h1>Employees</h1>

              <p className="page-description">
                Manage employee records, salaries and
                department information.
              </p>
            </div>

            <button
              type="button"
              className="primary-button"
              onClick={() =>
                navigate("/add-employee")
              }
            >
              + Add Employee
            </button>
          </div>

          <div className="employee-summary-bar">
            <div>
              <span className="employee-count-label">
                Employees on this page
              </span>

              <strong className="employee-count">
                {employees.length}
              </strong>
            </div>

            <span className="page-count-badge">
              Page {page + 1} of {totalPages}
            </span>
          </div>

          <div className="employee-toolbar">
            <div className="search-wrapper">
              <span className="search-icon">
                &#128269;
              </span>

              <input
                className="search-input"
                type="search"
                placeholder="Search by name, email or department..."
                value={searchText}
                onChange={(event) =>
                  setSearchText(event.target.value)
                }
              />
            </div>

            <div className="toolbar-buttons">
              <button
                type="button"
                className="secondary-button"
                disabled={downloading !== ""}
                onClick={() =>
                  downloadFile(
                    "/employees/export/excel",
                    "employees.xlsx",
                    "excel"
                  )
                }
              >
                {downloading === "excel"
                  ? "Downloading..."
                  : "Export Excel"}
              </button>

              <button
                type="button"
                className="secondary-button"
                disabled={downloading !== ""}
                onClick={() =>
                  downloadFile(
                    "/employees/export/pdf",
                    "employees.pdf",
                    "pdf"
                  )
                }
              >
                {downloading === "pdf"
                  ? "Downloading..."
                  : "Export PDF"}
              </button>

              <button
                type="button"
                className="refresh-button"
                onClick={loadEmployees}
                disabled={loading}
              >
                {loading ? "Refreshing..." : "Refresh"}
              </button>
            </div>
          </div>

          {message && (
            <div className="error-message">
              {message}
            </div>
          )}

          <div className="table-container">
            <table className="employee-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Employee</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Salary</th>
                  <th className="actions-heading">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td
                      className="table-status"
                      colSpan="6"
                    >
                      Loading employees...
                    </td>
                  </tr>
                ) : filteredEmployees.length === 0 ? (
                  <tr>
                    <td
                      className="table-status"
                      colSpan="6"
                    >
                      <div className="empty-state">
                        <h3>No employees found</h3>

                        <p>
                          Try another search or add a new
                          employee.
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredEmployees.map((employee) => (
                    <tr key={employee.id}>
                      <td>
                        <span className="employee-id">
                          #{employee.id}
                        </span>
                      </td>

                      <td>
                        <div className="employee-name-cell">
                          <div className="employee-avatar">
                            {getEmployeeName(employee)
                              .charAt(0)
                              .toUpperCase()}
                          </div>

                          <div>
                            <strong>
                              {getEmployeeName(employee)}
                            </strong>

                            <span>
                              Employee record
                            </span>
                          </div>
                        </div>
                      </td>

                      <td>
                        {employee.email ||
                          "Not provided"}
                      </td>

                      <td>
                        <span className="department-badge">
                          {employee.department ||
                            "Not provided"}
                        </span>
                      </td>

                      <td className="salary-cell">
                        ₹{formatSalary(employee.salary)}
                      </td>

                      <td>
                        <div className="action-buttons">
                          <button
                            type="button"
                            className="edit-button"
                            onClick={() =>
                              navigate(
                                `/edit-employee/${employee.id}`
                              )
                            }
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            className="delete-button"
                            onClick={() =>
                              deleteEmployee(employee.id)
                            }
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <button
              type="button"
              onClick={goToPreviousPage}
              disabled={page === 0 || loading}
            >
              Previous
            </button>

            <span>
              Page <strong>{page + 1}</strong> of{" "}
              <strong>{totalPages}</strong>
            </span>

            <button
              type="button"
              onClick={goToNextPage}
              disabled={
                page >= totalPages - 1 || loading
              }
            >
              Next
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Employees;
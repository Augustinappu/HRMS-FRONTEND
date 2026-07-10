import React from "react";
import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div>
        <div className="sidebar-logo">
          <div className="logo-icon">H</div>
          <h2>HRMS</h2>
        </div>

        <nav className="sidebar-menu">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              isActive ? "active" : ""
            }
          >
            <span>🏠</span>
            Dashboard
          </NavLink>

          <NavLink
            to="/employees"
            className={({ isActive }) =>
              isActive ? "active" : ""
            }
          >
            <span>👥</span>
            Employees
          </NavLink>

          <NavLink
            to="/add-employee"
            className={({ isActive }) =>
              isActive ? "active" : ""
            }
          >
            <span>➕</span>
            Add Employee
          </NavLink>
        </nav>
      </div>

      <div className="sidebar-footer">
        NEXUS HRMS • Admin Portal
      </div>
    </aside>
  );
}

export default Sidebar;
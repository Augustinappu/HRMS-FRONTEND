import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaUsers,
  FaUserPlus,
  FaUserCircle,
  FaCalendarCheck,
  FaMoneyBillWave,
  FaChartLine,
  FaRobot,
} from "react-icons/fa";

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>NEXUS HRMS</h2>
      </div>

      <nav className="sidebar-menu">

        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
          }
        >
          <FaHome />
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to="/employees"
          className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
          }
        >
          <FaUsers />
          <span>Employees</span>
        </NavLink>

        <NavLink
          to="/add-employee"
          className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
          }
        >
          <FaUserPlus />
          <span>Add Employee</span>
        </NavLink>

        <NavLink
          to="/profiles"
          className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
          }
        >
          <FaUserCircle />
          <span>User Profiles</span>
        </NavLink>

        <NavLink
          to="/attendance"
          className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
          }
        >
          <FaCalendarCheck />
          <span>Attendance</span>
        </NavLink>

        <NavLink
          to="/payroll"
          className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
          }
        >
          <FaMoneyBillWave />
          <span>Payroll</span>
        </NavLink>

        <NavLink
          to="/performance"
          className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
          }
        >
          <FaChartLine />
          <span>Performance</span>
        </NavLink>

        <NavLink
          to="/ai-insights"
          className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
          }
        >
          <FaRobot />
          <span>AI Insights</span>
        </NavLink>

      </nav>
    </div>
  );
}

export default Sidebar;
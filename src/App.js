import React from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

import Dashboard from "./pages/Dashboard";

import Employees from "./pages/Employees";
import AddEmployee from "./pages/AddEmployee";
import EditEmployee from "./pages/EditEmployee";

import UserProfiles from "./pages/UserProfiles";
import AddProfile from "./pages/AddProfile";
import EditProfile from "./pages/EditProfile";

import Attendance from "./pages/Attendance";
import AddAttendance from "./pages/AddAttendance";
import EditAttendance from "./pages/EditAttendance";

import Payroll from "./pages/Payroll";
import AddPayroll from "./pages/AddPayroll";
import EditPayroll from "./pages/EditPayroll";

import Performance from "./pages/Performance";
import AddPerformance from "./pages/AddPerformance";
import EditPerformance from "./pages/EditPerformance";
import AIInsights from "./pages/AIInsights";

import "./App.css";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  return token ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />
        <Route
          path="/reset-password"
          element={<ResetPassword />}
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/employees"
          element={
            <ProtectedRoute>
              <Employees />
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-employee"
          element={
            <ProtectedRoute>
              <AddEmployee />
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit-employee/:id"
          element={
            <ProtectedRoute>
              <EditEmployee />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profiles"
          element={
            <ProtectedRoute>
              <UserProfiles />
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-profile"
          element={
            <ProtectedRoute>
              <AddProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit-profile/:email"
          element={
            <ProtectedRoute>
              <EditProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/attendance"
          element={
            <ProtectedRoute>
              <Attendance />
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-attendance"
          element={
            <ProtectedRoute>
              <AddAttendance />
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit-attendance/:id"
          element={
            <ProtectedRoute>
              <EditAttendance />
            </ProtectedRoute>
          }
        />

        <Route
          path="/payroll"
          element={
            <ProtectedRoute>
              <Payroll />
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-payroll"
          element={
            <ProtectedRoute>
              <AddPayroll />
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit-payroll/:id"
          element={
            <ProtectedRoute>
              <EditPayroll />
            </ProtectedRoute>
          }
        />

        <Route
          path="/performance"
          element={
            <ProtectedRoute>
              <Performance />
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-performance"
          element={
            <ProtectedRoute>
              <AddPerformance />
            </ProtectedRoute>
          }
        />

        <Route
  path="/edit-performance/:id"
  element={
    <ProtectedRoute>
      <EditPerformance />
    </ProtectedRoute>
  }
/>

<Route
  path="/ai-insights"
  element={
    <ProtectedRoute>
      <AIInsights />
    </ProtectedRoute>
  }
/>

<Route
  path="*"
  element={<Navigate to="/dashboard" replace />}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
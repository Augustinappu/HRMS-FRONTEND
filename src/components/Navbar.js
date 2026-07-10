import React from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="navbar-left">
        <h1>NEXUS HRMS</h1>
        <p>Enterprise Workforce Intelligence</p>
      </div>

      <div className="navbar-user">
        <span>● Administrator</span>
        <button onClick={logout}>Logout</button>
      </div>
    </header>
  );
}

export default Navbar;
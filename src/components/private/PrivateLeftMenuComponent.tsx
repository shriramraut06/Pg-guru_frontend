import React from "react";
import { NavLink } from "react-router-dom";

const PrivateLeftMenuComponent: React.FC = () => {
  const linkStyle = ({ isActive }: { isActive: boolean }) => ({
    display: "block",
    padding: "0.5rem",
    marginBottom: "0.5rem",
    background: isActive ? "#ccc" : "#fff",
    textDecoration: "none",
    color: "black",
  });

  return (
    <aside style={{ width: "200px", background: "#f4f4f4", padding: "1rem" }}>
      <NavLink to="/dashboard" style={linkStyle}>
        Dashboard
      </NavLink>

      <NavLink to="/profile" style={linkStyle}>
        Profile
      </NavLink>

      <NavLink to="/settings" style={linkStyle}>
        Settings
      </NavLink>
    </aside>
  );
};

export default PrivateLeftMenuComponent;
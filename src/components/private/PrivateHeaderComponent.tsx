import React from "react";

const PrivateHeaderComponent: React.FC = () => {
  const handleLogout = () => {
    // later you can clear token / auth state
    console.log("Logout clicked");
  };

  return (
    <header
      style={{
        background: "#222",
        color: "white",
        padding: "1rem",
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <h2>Dashboard</h2>
      <div>
        <span style={{ marginRight: "1rem" }}>Welcome, User</span>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </header>
  );
};

export default PrivateHeaderComponent;
import React from "react";

const PrivateDashboardComponent: React.FC = () => {
  return (
    <div style={{ padding: "1rem" }}>
      <h1>Welcome to Sadhguru PG Dashboard</h1>

      {/* Quick Stats */}
      <div style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
        <div style={{ flex: 1, padding: "1rem", background: "#e0f7fa", borderRadius: "8px" }}>
          <h3>Total Residents</h3>
          <p>120</p>
        </div>
        <div style={{ flex: 1, padding: "1rem", background: "#fff3e0", borderRadius: "8px" }}>
          <h3>Available Rooms</h3>
          <p>15</p>
        </div>
        <div style={{ flex: 1, padding: "1rem", background: "#f3e5f5", borderRadius: "8px" }}>
          <h3>Pending Enquiries</h3>
          <p>8</p>
        </div>
      </div>

      {/* Recent Activity */}
      <div style={{ marginTop: "2rem" }}>
        <h2>Recent Activity</h2>
        <ul>
          <li>John Doe submitted an admission enquiry</li>
          <li>Room 202 has been vacated</li>
          <li>New payment received from Jane Smith</li>
        </ul>
      </div>

      {/* Optional: Action Buttons */}
      <div style={{ marginTop: "2rem", display: "flex", gap: "1rem" }}>
        <button>Add New Resident</button>
        <button>Manage Rooms</button>
        <button>View Enquiries</button>
      </div>
    </div>
  );
};

export default PrivateDashboardComponent;
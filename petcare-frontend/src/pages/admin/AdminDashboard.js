import React from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  const stats = [
    { label: "Total Pet Owners", count: "1,240", color: "#4facfe" },
    { label: "Verified Doctors", count: "85", color: "#4CAF50" },
    { label: "Pending Approvals", count: "12", color: "#f39c12" },
  ];

  return (
    <div style={styles.container}>
      <div style={styles.sidebar}>
        <h2 style={{ color: "#fff" }}>Admin Panel</h2>
        <p style={styles.navLink} onClick={() => navigate("/admin-dashboard")}>📊 Overview</p>
        <p style={styles.navLink} onClick={() => navigate("/admin/doctor-approval")}>🩺 Doctor Approvals</p>
        <p style={styles.navLink}>🛒 Order Management</p>
        <button className="btn-primary" style={{ marginTop: "auto", background: "#ff4d4d" }} onClick={() => navigate("/")}>Logout</button>
      </div>

      <div style={styles.content}>
        <h2>System Summary</h2>
        <div style={styles.statsGrid}>
          {stats.map((s, i) => (
            <div key={i} className="card" style={{ textAlign: "center" }}>
              <p style={{ color: "#666" }}>{s.label}</p>
              <h1 style={{ color: s.color }}>{s.count}</h1>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { display: "flex", height: "100vh" },
  sidebar: { width: "250px", background: "#2c3e50", padding: "30px", display: "flex", flexDirection: "column", gap: "20px" },
  navLink: { color: "#ecf0f1", cursor: "pointer", fontSize: "16px", padding: "10px", borderRadius: "5px" },
  content: { flex: 1, padding: "40px", background: "#f4f8fb" },
  statsGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px", marginTop: "20px" }
};

export default AdminDashboard;
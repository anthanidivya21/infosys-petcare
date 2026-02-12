import React, { useState, useEffect } from "react";

function DoctorAppointments() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    // LocalStorage nundi data lakkuntunnam (key: 'appointments')
    const data = JSON.parse(localStorage.getItem("appointments") || "[]");
    setRequests(data);
  }, []);

  const updateStatus = (id, newStatus) => {
    const updated = requests.map(r => r.id === id ? { ...r, status: newStatus } : r);
    setRequests(updated);
    localStorage.setItem("appointments", JSON.stringify(updated));
    alert(`Appointment ${newStatus}!`);
  };

  return (
    <div style={{ padding: "40px 5%", background: "#f8fafc", minHeight: "100vh" }}>
      <h2 style={{ marginBottom: "20px", color: "#1e293b" }}>🩺 Patient Requests</h2>
      
      {requests.length === 0 ? (
        <p style={{ color: "#64748b" }}>No requests found.</p>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "20px" }}>
          {requests.map(r => (
            <div key={r.id} style={styles.card}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <h3 style={{ margin: "0 0 10px 0", color: "#334155" }}>🐶 {r.petName}</h3>
                <span style={{ ...styles.badge, background: r.status === "Accepted" ? "#dcfce7" : r.status === "Rejected" ? "#fee2e2" : "#fef3c7", color: r.status === "Accepted" ? "#166534" : r.status === "Rejected" ? "#991b1b" : "#92400e" }}>
                  {r.status}
                </span>
              </div>

              <div style={styles.infoRow}>
                <p><strong>Species:</strong> {r.species}</p>
                <p><strong>Breed:</strong> {r.breed || "N/A"}</p>
              </div>

              <p style={styles.text}><strong>🗓️ Date:</strong> {r.date}</p>
              <p style={styles.text}><strong>📋 History:</strong> {r.petHistory || "No previous history"}</p>
              <p style={styles.text}><strong>⚠️ Problem:</strong> {r.problem}</p>

              {r.status === "Pending" && (
                <div style={{ gap: "10px", display: "flex", marginTop: "20px" }}>
                  <button 
                    onClick={() => updateStatus(r.id, "Accepted")} 
                    style={{ ...styles.btn, background: "#10b981" }}
                  >
                    Accept
                  </button>
                  <button 
                    onClick={() => updateStatus(r.id, "Rejected")} 
                    style={{ ...styles.btn, background: "#ef4444" }}
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  card: { 
    background: "#fff", 
    padding: "20px", 
    borderRadius: "15px", 
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)", 
    border: "1px solid #e2e8f0" 
  },
  infoRow: { 
    display: "flex", 
    justifyContent: "space-between", 
    fontSize: "14px", 
    color: "#64748b", 
    marginBottom: "10px",
    background: "#f1f5f9",
    padding: "8px",
    borderRadius: "8px"
  },
  text: { fontSize: "14px", margin: "5px 0", color: "#475569" },
  badge: { padding: "4px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: "bold" },
  btn: { flex: 1, color: "#fff", border: "none", padding: "10px", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" }
};

export default DoctorAppointments;
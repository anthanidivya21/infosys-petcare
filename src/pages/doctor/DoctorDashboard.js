import React, { useState, useEffect } from "react";

function DoctorDashboard() {
  const [requests, setRequests] = useState([]);
  const [confirmed, setConfirmed] = useState([]);
  
  // Login ayyi unna doctor name ikkada undali (e.g., "Kavitha")
  const doctorName = "Kavitha"; 

  useEffect(() => {
    const loadData = () => {
      const allApps = JSON.parse(localStorage.getItem("appointments") || "[]");
      
      // 1. New Requests (Pending and Unpaid)
      const newReqs = allApps.filter(app => 
        (app.doctorName.includes(doctorName)) && app.status === "Pending"
      );
      
      // 2. Confirmed (Accepted and Paid)
      const confirmedApps = allApps.filter(app => 
        (app.doctorName.includes(doctorName)) && app.status === "Accepted" && app.paymentStatus === "Paid"
      );

      setRequests(newReqs);
      setConfirmed(confirmedApps);
    };

    loadData();
    window.addEventListener("storage", loadData);
    return () => window.removeEventListener("storage", loadData);
  }, []);

  const handleAction = (id, newStatus) => {
    const allApps = JSON.parse(localStorage.getItem("appointments") || "[]");
    const updated = allApps.map(app => app.id === id ? { ...app, status: newStatus } : app);
    localStorage.setItem("appointments", JSON.stringify(updated));
    alert(`Appointment ${newStatus}!`);
    window.location.reload(); // Refresh to update lists
  };

  return (
    <div style={{ padding: "40px 10%", background: "#f8fafc", minHeight: "100vh" }}>
      <h1 style={{ color: "#1e293b" }}>👨‍⚕️ Welcome, Dr. {doctorName}</h1>
      <p style={{ color: "#64748b" }}>Doctor Appointment Control Center</p>

      <div style={{ marginTop: "40px" }}>
        <h2 style={{ color: "#3b82f6", borderBottom: "2px solid #e2e8f0", paddingBottom: "10px" }}>
          New Requests (Needs Approval)
        </h2>
        {requests.length === 0 ? (
          <p style={{ color: "#94a3b8", fontStyle: "italic", marginTop: "20px" }}>No new requests for you.</p>
        ) : (
          requests.map(req => (
            <div key={req.id} style={styles.card}>
              <p><strong>Pet:</strong> {req.petName} ({req.species})</p>
              <p><strong>Problem:</strong> {req.problem}</p>
              <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
                <button onClick={() => handleAction(req.id, "Accepted")} style={styles.acceptBtn}>Approve</button>
                <button onClick={() => handleAction(req.id, "Rejected")} style={styles.rejectBtn}>Reject</button>
              </div>
            </div>
          ))
        )}
      </div>

      <div style={{ marginTop: "50px" }}>
        <h2 style={{ color: "#10b981", borderBottom: "2px solid #e2e8f0", paddingBottom: "10px" }}>
          Confirmed Appointments (Payment Done)
        </h2>
        {confirmed.length === 0 ? (
          <p style={{ color: "#94a3b8", fontStyle: "italic", marginTop: "20px" }}>No confirmed appointments yet.</p>
        ) : (
          confirmed.map(app => (
            <div key={app.id} style={{ ...styles.card, borderLeft: "5px solid #10b981" }}>
              <p><strong>Pet:</strong> {app.petName}</p>
              <p><strong>Date:</strong> {app.date} | <strong>Status:</strong> Paid ✅</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  card: { background: "#fff", padding: "20px", borderRadius: "10px", boxShadow: "0 2px 10px rgba(0,0,0,0.05)", marginBottom: "15px" },
  acceptBtn: { padding: "8px 20px", background: "#10b981", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" },
  rejectBtn: { padding: "8px 20px", background: "#ef4444", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }
};

export default DoctorDashboard;
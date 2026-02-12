import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function DoctorHistory() {
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);

  useEffect(() => {
    // 1. Fetch all appointments from storage
    const allApps = JSON.parse(localStorage.getItem("petcare_appointments") || "[]");
    
    // 2. Filter for processed ones (anything not 'pending')
    const processed = allApps.filter(app => app.status !== "pending");
    
    // Sort by newest first
    setHistory(processed.reverse());
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.headerRow}>
        <button style={styles.backBtn} onClick={() => navigate("/doctor-dashboard")}>
          ← Back to Dashboard
        </button>
        <h2 style={styles.title}>Consultation History</h2>
      </div>

      {history.length === 0 ? (
        <div style={styles.emptyState}>
          <p>No past consultations found yet.</p>
        </div>
      ) : (
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr style={styles.tableHeader}>
                <th>Date</th>
                <th>Pet Name</th>
                <th>Species</th>
                <th>Issue</th>
                <th>Report</th>
                <th>Final Status</th>
              </tr>
            </thead>
            <tbody>
              {history.map((item) => (
                <tr key={item.id} style={styles.tableRow}>
                  <td>{item.date}</td>
                  <td style={styles.boldText}>{item.petName}</td>
                  <td>{item.species}</td>
                  <td style={styles.descriptionCol}>{item.description}</td>
                  <td>
                    {item.reportName ? (
                      <span style={styles.fileIcon}>📄 {item.reportName}</span>
                    ) : (
                      <span style={{color: '#ccc'}}>N/A</span>
                    )}
                  </td>
                  <td>
                    <span style={{
                      ...styles.statusBadge,
                      background: item.status === "Accepted" ? "#dcfce7" : "#fee2e2",
                      color: item.status === "Accepted" ? "#166534" : "#991b1b"
                    }}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { padding: "40px 8%", background: "#f8fafc", minHeight: "100vh" },
  headerRow: { display: "flex", alignItems: "center", gap: "20px", marginBottom: "30px" },
  backBtn: { padding: "8px 16px", background: "none", border: "1px solid #cbd5e1", borderRadius: "8px", cursor: "pointer", color: "#64748b" },
  title: { margin: 0, color: "#1e293b", fontSize: "24px" },
  emptyState: { textAlign: "center", padding: "50px", color: "#94a3b8", background: "#fff", borderRadius: "16px" },
  tableContainer: { background: "#fff", borderRadius: "16px", boxShadow: "0 4px 15px rgba(0,0,0,0.05)", overflow: "hidden" },
  table: { width: "100%", borderCollapse: "collapse", textAlign: "left" },
  tableHeader: { background: "#f1f5f9", color: "#475569", fontSize: "14px" },
  tableRow: { borderBottom: "1px solid #f1f5f9", fontSize: "14px", color: "#334155" },
  boldText: { fontWeight: "bold" },
  descriptionCol: { maxWidth: "250px", padding: "15px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  fileIcon: { color: "#4facfe", fontSize: "12px" },
  statusBadge: { padding: "4px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: "bold", textTransform: "uppercase" },
  /* Table cell padding */
  th: { padding: "15px" },
  td: { padding: "15px" }
};

// Simple CSS fix for table padding since we are using JS styles
styles.tableHeader.padding = "15px";

export default DoctorHistory;
import React, { useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function PaymentSuccess() {
  const location = useLocation();
  const navigate = useNavigate();

  const { 
    amount = 500, 
    doctorName = "Doctor", 
    appointmentId = "N/A", 
    petName = "Your Pet",
    date = new Date().toLocaleDateString(),
    paymentMethod = "CARD"
  } = location.state || {};

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.successIcon}>
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="3">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>

        <h1 style={styles.mainTitle}>Payment Done!</h1>
        <p style={styles.subTitle}>Your consultation has been successfully booked.</p>

        <div style={styles.receiptWrapper}>
          <div style={styles.receiptHeader}>
            <h3 style={{ margin: 0 }}>VET CARE RECEIPT</h3>
            <p style={{ fontSize: "12px", color: "#64748b" }}>ID: {appointmentId}</p>
          </div>
          <div style={styles.divider}></div>
          <div style={styles.infoRow}><span>Pet:</span><strong>{petName}</strong></div>
          <div style={styles.infoRow}><span>Doctor:</span><strong>Dr. {doctorName}</strong></div>
          <div style={styles.divider}></div>
          <div style={styles.totalRow}><span>Total Paid:</span><span style={{ color: "#10b981" }}>₹{amount}</span></div>
        </div>

        <div style={styles.btnGroup}>
          <button onClick={() => window.print()} style={styles.printBtn}>🖨️ Print Receipt</button>
          <button onClick={() => navigate("/user-dashboard")} style={styles.homeBtn}>Back to Dashboard</button>
        </div>
      </div>
    </div>
  );
}
const styles = {
  container: { display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", background: "#f0fdf4", padding: "20px" },
  card: { background: "white", padding: "40px", borderRadius: "30px", width: "100%", maxWidth: "450px", boxShadow: "0 20px 50px rgba(0,0,0,0.1)", textAlign: "center" },
  successIcon: { marginBottom: "20px", display: "inline-block", padding: "20px", background: "#dcfce7", borderRadius: "50%" },
  mainTitle: { fontSize: "32px", color: "#064e3b", margin: "0 0 10px 0" },
  subTitle: { color: "#374151", fontSize: "16px", marginBottom: "30px" },
  receiptWrapper: { background: "#f8fafc", padding: "25px", borderRadius: "20px", border: "1px solid #e2e8f0", textAlign: "left" },
  receiptHeader: { textAlign: "center", marginBottom: "20px" },
  divider: { height: "1px", borderTop: "2px dashed #cbd5e1", margin: "15px 0" },
  infoRow: { display: "flex", justifyContent: "space-between", marginBottom: "12px", fontSize: "15px", color: "#4b5563" },
  totalRow: { display: "flex", justifyContent: "space-between", fontWeight: "800", fontSize: "18px", marginTop: "10px", color: "#1e293b" },
  footerText: { textAlign: "center", fontSize: "12px", color: "#94a3b8", marginTop: "20px", fontStyle: "italic" },
  btnGroup: { marginTop: "30px", display: "flex", flexDirection: "column", gap: "10px" },
  printBtn: { padding: "14px", borderRadius: "12px", border: "2px solid #e2e8f0", background: "white", color: "#1e293b", fontWeight: "bold", cursor: "pointer" },
  homeBtn: { padding: "14px", borderRadius: "12px", border: "none", background: "#10b981", color: "white", fontWeight: "bold", cursor: "pointer", fontSize: "16px" }
};

export default PaymentSuccess;
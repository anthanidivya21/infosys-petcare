import React from "react";
import { useNavigate } from "react-router-dom";

function PaymentSuccess() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.iconCircle}>
          <span style={styles.tick}>✓</span>
        </div>
        <h2 style={styles.title}>Payment Successful!</h2>
        <p style={styles.message}>
          Your appointment has been confirmed. You can now view the details in your dashboard.
        </p>
        
        <div style={styles.infoBox}>
          <p><strong>Status:</strong> Confirmed</p>
          <p><strong>Payment:</strong> Received</p>
        </div>

        <button 
          onClick={() => navigate("/user-dashboard")} 
          style={styles.btn}
        >
          Go to My Dashboard
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: { 
    display: "flex", 
    justifyContent: "center", 
    alignItems: "center", 
    height: "100vh", 
    background: "#f4f7f6" 
  },
  card: { 
    background: "white", 
    padding: "40px", 
    borderRadius: "20px", 
    textAlign: "center", 
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    maxWidth: "400px",
    width: "100%"
  },
  iconCircle: {
    width: "80px",
    height: "80px",
    background: "#4CAF50",
    borderRadius: "50%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    margin: "0 auto 20px"
  },
  tick: {
    color: "white",
    fontSize: "40px",
    fontWeight: "bold"
  },
  title: { color: "#333", marginBottom: "10px" },
  message: { color: "#666", fontSize: "14px", marginBottom: "20px", lineHeight: "1.5" },
  infoBox: {
    background: "#f9f9f9",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "25px",
    textAlign: "left"
  },
  btn: {
    background: "#4facfe",
    color: "white",
    border: "none",
    padding: "12px 30px",
    borderRadius: "25px",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "16px",
    transition: "0.3s"
  }
};

export default PaymentSuccess;
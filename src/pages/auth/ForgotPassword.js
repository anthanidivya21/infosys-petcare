import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleReset = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const newPassword = e.target.password.value;

    const users = JSON.parse(localStorage.getItem("petcare_users") || "[]");
    const userIndex = users.findIndex(u => u.email === email);

    if (userIndex !== -1) {
      users[userIndex].password = newPassword;
      localStorage.setItem("petcare_users", JSON.stringify(users));
      alert("Password Reset Successful!");
      navigate("/"); // Go back to login
    } else {
      setError("No account found with this email!");
    }
  };

  return (
    <div style={styles.container}>
      <form style={styles.card} onSubmit={handleReset}>
        <h2 style={styles.title}>Reset Password</h2>
        {error && <div style={styles.errorBanner}>{error}</div>}
        
        <p style={{textAlign: 'center', color: '#64748b', fontSize: '14px', marginBottom: '20px'}}>
          Enter your registered email and a new password.
        </p>

        <input name="email" type="email" placeholder="Email Address" required style={styles.input}/>
        <input name="password" type="password" placeholder="New Password" required style={styles.input}/>
        
        <button type="submit" style={styles.loginBtn}>Update Password</button>
        
        <p style={{textAlign: 'center', marginTop: '20px'}}>
          <span style={styles.link} onClick={() => navigate("/")}>Back to Login</span>
        </p>
      </form>
    </div>
  );
}

// Styles match the Login page
const styles = {
  container: { height: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#f8fafc" },
  card: { width: "400px", padding: "40px", background: "#fff", borderRadius: "16px", boxShadow: "0 10px 25px rgba(0,0,0,0.05)" },
  title: { textAlign: "center", color: "#0f172a", marginBottom: "15px", fontSize: "26px", fontWeight: "bold" },
  input: { width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #e2e8f0", boxSizing: "border-box", fontSize: "15px", marginBottom: '15px' },
  loginBtn: { width: "100%", padding: "14px", background: "#4CAF50", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "16px", fontWeight: "bold" },
  errorBanner: { background: "#ffebee", color: "#c62828", padding: "10px", borderRadius: "8px", marginBottom: "20px", fontSize: "13px", textAlign: "center" },
  link: { color: "#4CAF50", cursor: "pointer", fontWeight: "bold", fontSize: '14px' }
};

export default ForgotPassword;
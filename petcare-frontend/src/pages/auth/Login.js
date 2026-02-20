import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      const response = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        const userData = await response.json(); 
        
        // ముఖ్యమైన మార్పు: 'currentUser' అనే కీ వాడుతున్నాం
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("currentUser", JSON.stringify(userData));

        alert("Login Successful! 🎉");

        if (userData.role === "ADMIN") {
          navigate("/admin-dashboard");
        } else if (userData.role === "DOCTOR" || userData.role === "VET") {
          navigate("/doctor-dashboard");
        } else {
          navigate("/user-dashboard");
        }
      } else {
        const errorMsg = await response.text();
        setError(errorMsg || "Invalid Email or Password");
      }
    } catch (err) {
      setError("Server connection failed! Please check if Backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <form style={styles.card} onSubmit={handleLogin}>
        <h2 style={styles.title}>PetCare Login</h2>
        {error && <div style={styles.errorBanner}>{error}</div>}
        <div style={styles.field}>
          <label style={styles.label}>Email Address</label>
          <input name="email" type="email" placeholder="Enter your email" required style={styles.input}/>
        </div>
        <div style={styles.field}>
          <label style={styles.label}>Password</label>
          <input name="password" type="password" placeholder="••••••••" required style={styles.input}/>
        </div>
        <button type="submit" style={styles.loginBtn} disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
        <div style={styles.registerSection}>
          <p style={styles.textGray}>New to PetCare?</p>
          <button type="button" style={styles.registerBtn} onClick={() => navigate("/register")}>
            Create an Account
          </button>
        </div>
      </form>
    </div>
  );
}

const styles = {
  container: { height: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#f8fafc" },
  card: { width: "400px", padding: "40px", background: "#fff", borderRadius: "16px", boxShadow: "0 10px 25px rgba(0,0,0,0.05)" },
  title: { textAlign: "center", color: "#0f172a", marginBottom: "30px", fontSize: "28px", fontWeight: "bold" },
  field: { marginBottom: "20px" },
  label: { display: "block", marginBottom: "8px", fontWeight: "500", color: "#475569", fontSize: "14px" },
  input: { width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #e2e8f0", boxSizing: "border-box" },
  loginBtn: { width: "100%", padding: "14px", background: "#4CAF50", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" },
  errorBanner: { background: "#ffebee", color: "#c62828", padding: "10px", borderRadius: "8px", marginBottom: "20px", textAlign: "center" },
  registerSection: { marginTop: "30px", borderTop: "1px solid #f1f5f9", paddingTop: "20px", textAlign: "center" },
  textGray: { color: "#64748b", fontSize: "14px" },
  registerBtn: { background: "none", border: "1px solid #4CAF50", color: "#4CAF50", padding: "10px", borderRadius: "8px", cursor: "pointer", width: "100%" }
};

export default Login;
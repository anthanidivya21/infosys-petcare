import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [role, setRole] = useState("petowner");
  const [error, setError] = useState("");
  const [certificateFile, setCertificateFile] = useState(null); // File state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    experience: "",
    password: "",
    confirmPassword: ""
  });

  const validate = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;
    const passwordRegex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])(?=.{8,})/;

    if (!formData.name) return "Full Name is required";
    if (!emailRegex.test(formData.email)) return "Invalid email format";
    if (!phoneRegex.test(formData.phone)) return "Phone must be 10 digits";
    
    if (role === "doctor") {
        if (!formData.experience || formData.experience < 0) return "Please enter valid years of experience";
        if (!certificateFile) return "Please upload your medical certificate";
    }

    if (!passwordRegex.test(formData.password)) 
      return "Password: 8+ chars, 1 Uppercase, 1 Number, 1 Special Char";
    if (formData.password !== formData.confirmPassword) return "Passwords do not match";
    return null;
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    const userRole = role === "doctor" ? "VET" : "OWNER";

    // --- MUKHYAMAINI CHANGE: FormData vaadali (JSON kadhu) ---
    const data = new FormData();
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("phone", formData.phone);
    data.append("password", formData.password);
    data.append("role", userRole);
    
    if (role === "doctor") {
      data.append("experience", formData.experience);
      data.append("certificate", certificateFile); // File ikkada add avthundi
    }

    try {
      const response = await fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        // Note: FormData vaadinappudu "Content-Type" header pettakudadhu
        body: data, 
      });

      if (response.ok) {
        alert(role === "doctor" ? "Registration Success! Admin approval pending." : "Registration Successful!");
        navigate("/"); 
      } else {
        const errorMsg = await response.text();
        setError(errorMsg || "Registration failed!");
      }
    } catch (err) {
      setError("Server connection failed!");
    }
  };

  return (
    <div style={styles.container}>
      <form style={styles.card} onSubmit={handleSignup}>
        <h2 style={styles.title}>Create Account</h2>
        {error && <div style={styles.errorBanner}>{error}</div>}

        <div style={styles.field}>
          <label style={styles.label}>Register as:</label>
          <select style={styles.input} value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="petowner">Pet Owner</option>
            <option value="doctor">Doctor</option>
          </select>
        </div>

        <input 
          style={styles.input} 
          placeholder="Full Name" 
          value={formData.name}
          onChange={(e)=>setFormData({...formData, name:e.target.value})} 
          required 
        />
        <input 
          style={styles.input} 
          placeholder="Email Address" 
          type="email" 
          value={formData.email}
          onChange={(e)=>setFormData({...formData, email:e.target.value})} 
          required 
        />
        <input 
          style={styles.input} 
          placeholder="10-Digit Phone" 
          value={formData.phone}
          onChange={(e)=>setFormData({...formData, phone:e.target.value})} 
          required 
        />

        {role === "doctor" && (
          <input 
            style={styles.input} 
            type="number"
            placeholder="Years of Experience" 
            value={formData.experience}
            onChange={(e)=>setFormData({...formData, experience:e.target.value})} 
            required 
          />
        )}

        <input 
          style={styles.input} 
          type="password" 
          placeholder="Strong Password" 
          value={formData.password}
          onChange={(e)=>setFormData({...formData, password:e.target.value})} 
          required 
        />
        <input 
          style={styles.input} 
          type="password" 
          placeholder="Confirm Password" 
          value={formData.confirmPassword}
          onChange={(e)=>setFormData({...formData, confirmPassword:e.target.value})} 
          required 
        />

        {role === "doctor" && (
          <div style={styles.uploadBox}>
            <label style={{ fontSize: "12px", color: "#64748b" }}>Upload Certificate (Required)</label>
            <input 
                type="file" 
                required 
                style={{ marginTop: "5px" }} 
                onChange={(e) => setCertificateFile(e.target.files[0])} // File pick logic
            />
          </div>
        )}

        <button type="submit" style={styles.btn}>Sign Up</button>
        
        <p style={styles.footerText}>
          Already have an account? <span style={styles.link} onClick={() => navigate("/")}>Login</span>
        </p>
      </form>
    </div>
  );
}

// ... styles remain same as your code ...
const styles = {
  container: { height: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#f8fafc" },
  card: { width: "450px", padding: "40px", background: "#fff", borderRadius: "16px", boxShadow: "0 10px 25px rgba(0,0,0,0.05)", maxHeight: "90vh", overflowY: "auto" },
  title: { textAlign: "center", color: "#0f172a", marginBottom: "30px", fontSize: "28px", fontWeight: "bold" },
  field: { marginBottom: "15px" },
  label: { display: "block", marginBottom: "8px", fontWeight: "500", color: "#475569", fontSize: "14px" },
  input: { width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #e2e8f0", boxSizing: "border-box", fontSize: "15px", marginBottom: "15px" },
  errorBanner: { background: "#ffebee", color: "#c62828", padding: "10px", borderRadius: "8px", marginBottom: "15px", fontSize: "13px", textAlign: "center" },
  uploadBox: { background: "#f1f5f9", padding: "15px", borderRadius: "8px", marginBottom: "20px", border: "1px dashed #cbd5e1" },
  btn: { width: "100%", padding: "14px", background: "#4CAF50", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "16px", fontWeight: "bold" },
  footerText: { textAlign: "center", marginTop: "20px", fontSize: "14px", color: "#64748b" },
  link: { color: "#4CAF50", cursor: "pointer", fontWeight: "bold" }
};

export default Register;
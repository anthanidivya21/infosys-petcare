import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function BookAppointment() {
  const navigate = useNavigate();
  const location = useLocation();
  const { doctor } = location.state || { doctor: { name: "Specialist" } };

  // Doctor name lo munde "Dr." unte double kakunda check chesthunnam
  const displayName = doctor.name.startsWith("Dr.") ? doctor.name : `Dr. ${doctor.name}`;

  const [formData, setFormData] = useState({
    petName: "", 
    species: "", 
    breed: "", 
    problem: "", 
    date: "",
    petHistory: "" 
  });
  const [report, setReport] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newRequest = {
      id: Date.now(),
      ...formData,
      reportName: report ? report.name : "No Report",
      doctorName: displayName, // Direct ga display name save chesthunnam
      status: "Pending",
      paymentStatus: "Unpaid",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const existing = JSON.parse(localStorage.getItem("appointments") || "[]");
    localStorage.setItem("appointments", JSON.stringify([...existing, newRequest]));

    alert("Request Sent Successfully! ✅");
    navigate("/user-dashboard");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {/* Title fix chesa - Ikkada double Dr. radu ippudu */}
        <h2 style={{ textAlign: 'center', color: '#1e293b', marginBottom: '5px' }}>Book Appointment</h2>
        <p style={{ textAlign: 'center', color: '#3b82f6', marginBottom: '25px', fontWeight: '600' }}>
          {displayName}
        </p>
        
        <form onSubmit={handleSubmit} style={styles.form}>
          <input 
            placeholder="Pet Name (Ex: Bruno, Tommy) *" 
            style={styles.input} 
            onChange={(e)=>setFormData({...formData, petName: e.target.value})} 
            required 
          />

          <div style={styles.row}>
            <select 
              style={{ ...styles.input, flex: 1 }} 
              onChange={(e)=>setFormData({...formData, species: e.target.value})} 
              required
            >
              <option value="">Species *</option>
              <option value="Dog">Dog </option>
              <option value="Cat">Cat </option>
              <option value="Bird">Bird </option>
              <option value="Rabbit">Rabbit </option>
              <option value="Other">Other</option>
            </select>

            <input 
              placeholder="Breed (Ex: Husky, Pug)" 
              style={{ ...styles.input, flex: 1.2 }} 
              onChange={(e)=>setFormData({...formData, breed: e.target.value})} 
            />
          </div>

          <textarea 
            placeholder="Pet History (Ex: Husky needs cold temp, Last vaccinated 2023)" 
            style={styles.textarea} 
            onChange={(e)=>setFormData({...formData, petHistory: e.target.value})} 
          />

          <textarea 
            placeholder="What is the problem? (Ex: Fever, Skin rashes) *" 
            style={{ ...styles.textarea, height: '60px' }} 
            onChange={(e)=>setFormData({...formData, problem: e.target.value})} 
            required 
          />

          <div style={styles.labelGroup}>
            <label>Previous Report (Optional)</label>
            <input 
              type="file" 
              style={styles.fileInput} 
              onChange={(e) => setReport(e.target.files[0])} 
            />
          </div>

          <div style={styles.labelGroup}>
            <label>Select Appointment Date *</label>
            <input 
              type="date" 
              style={styles.input} 
              onChange={(e)=>setFormData({...formData, date: e.target.value})} 
              required 
            />
          </div>

          <div style={styles.buttonGroup}>
            <button type="submit" style={styles.sendBtn}>Send Request</button>
            <button 
              type="button" 
              onClick={() => navigate("/user-dashboard")} 
              style={styles.cancelBtn}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: { display: "flex", justifyContent: "center", padding: "40px 5%", background: "#f0f2f5", minHeight: "100vh" },
  card: { background: "#fff", padding: "30px", borderRadius: "15px", width: "100%", maxWidth: "450px", boxShadow: "0 10px 25px rgba(0,0,0,0.1)" },
  form: { display: "flex", flexDirection: "column", gap: "15px" },
  row: { display: "flex", gap: "10px" },
  input: { padding: "12px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "14px", width: "100%", outline: "none" },
  textarea: { padding: "12px", borderRadius: "8px", border: "1px solid #ddd", height: "55px", fontSize: "14px", width: "100%", resize: "none", outline: "none" },
  labelGroup: { textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '13px', color: '#64748b' },
  fileInput: { fontSize: "12px" },
  buttonGroup: { display: "flex", gap: "10px", marginTop: "10px" },
  sendBtn: { flex: 2, padding: "14px", background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold", fontSize: "16px" },
  cancelBtn: { flex: 1, padding: "14px", background: "#fff", color: "#64748b", border: "1px solid #cbd5e1", borderRadius: "8px", cursor: "pointer", fontWeight: "bold", fontSize: "16px" }
};

export default BookAppointment;
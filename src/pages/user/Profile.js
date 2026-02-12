import React, { useState, useEffect } from "react";

function Profile() {
  const [user, setUser] = useState({ name: "", email: "", phone: "", role: "", address: "" });
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
    setUser(currentUser);
  }, []);

  const handleSave = () => {
    // 1. All users list lo update
    const allUsers = JSON.parse(localStorage.getItem("petcare_users") || "[]");
    const updatedUsers = allUsers.map(u => u.email === JSON.parse(localStorage.getItem("currentUser")).email ? user : u);
    
    localStorage.setItem("petcare_users", JSON.stringify(updatedUsers));
    // 2. Current session update
    localStorage.setItem("currentUser", JSON.stringify(user));
    
    setIsEditing(false);
    setMessage("✅ Profile Updated!");
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.avatar}>{user.name?.charAt(0).toUpperCase()}</div>
        <h2>{user.role?.toUpperCase()} PROFILE</h2>
        
        {message && <p style={{color: "green"}}>{message}</p>}

        <div style={styles.form}>
          <label style={styles.label}>Full Name</label>
          <input 
            style={isEditing ? styles.inputActive : styles.input} 
            disabled={!isEditing} 
            value={user.name} 
            onChange={(e) => setUser({...user, name: e.target.value})} 
          />

          <label style={styles.label}>Email Address</label>
          <input 
            style={isEditing ? styles.inputActive : styles.input} 
            disabled={!isEditing} 
            value={user.email} 
            onChange={(e) => setUser({...user, email: e.target.value})} 
          />

          <label style={styles.label}>Phone Number</label>
          <input 
            style={isEditing ? styles.inputActive : styles.input} 
            disabled={!isEditing} 
            value={user.phone} 
            onChange={(e) => setUser({...user, phone: e.target.value})} 
          />
        </div>

        {isEditing ? (
          <button onClick={handleSave} style={styles.saveBtn}>Save Changes</button>
        ) : (
          <button onClick={() => setIsEditing(true)} style={styles.editBtn}>Edit Profile</button>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "50px", display: "flex", justifyContent: "center", background: "#f8fafc", minHeight: "80vh" },
  card: { background: "#fff", padding: "30px", borderRadius: "15px", boxShadow: "0 5px 20px rgba(0,0,0,0.1)", width: "100%", maxWidth: "400px", textAlign: "center" },
  avatar: { width: "70px", height: "70px", background: "#4CAF50", color: "#fff", borderRadius: "50%", margin: "0 auto 15px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "28px", fontWeight: "bold" },
  form: { textAlign: "left", marginTop: "20px" },
  label: { fontSize: "12px", color: "#64748b", fontWeight: "bold" },
  input: { width: "100%", padding: "10px", margin: "5px 0 15px", border: "1px solid #eee", borderRadius: "8px", background: "#f1f5f9" },
  inputActive: { width: "100%", padding: "10px", margin: "5px 0 15px", border: "1px solid #4CAF50", borderRadius: "8px", outline: "none" },
  editBtn: { width: "100%", padding: "12px", background: "#4CAF50", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" },
  saveBtn: { width: "100%", padding: "12px", background: "#2ecc71", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" }
};

export default Profile;
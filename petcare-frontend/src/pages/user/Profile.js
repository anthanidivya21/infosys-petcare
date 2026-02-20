import React, { useState, useEffect } from "react";

function Profile() {
  const [currentUser, setCurrentUser] = useState(JSON.parse(localStorage.getItem("currentUser") || "{}"));
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ ...currentUser });

  // ఫోటో అప్‌లోడ్ హ్యాండ్లర్
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, img: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    // లోకల్ స్టోరేజ్ అప్‌డేట్
    localStorage.setItem("currentUser", JSON.stringify(formData));
    setCurrentUser(formData);
    setIsEditing(false);
    
    // Navbar కి కూడా తెలియజేయడానికి
    window.dispatchEvent(new Event("storage"));
    alert("Profile updated successfully! ✅");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.headerRow}>
          <h2>{isEditing ? "Edit Profile" : "My Profile"}</h2>
          {!isEditing && (
            <button style={styles.editToggleBtn} onClick={() => setIsEditing(true)}>
              ✏️ Edit
            </button>
          )}
        </div>

        {/* ప్రొఫైల్ ఫోటో సెక్షన్ */}
        <div style={styles.photoSection}>
          <div style={styles.imageWrapper}>
            {(isEditing ? formData.img : currentUser.img) ? (
              <img src={isEditing ? formData.img : currentUser.img} alt="Profile" style={styles.profileImg} />
            ) : (
              <div style={styles.placeholder}>{currentUser.name?.charAt(0).toUpperCase()}</div>
            )}
          </div>
          
          {isEditing && (
            <label htmlFor="upload-photo" style={styles.uploadBtn}>
              📷 Change Photo
              <input type="file" id="upload-photo" hidden accept="image/*" onChange={handleImageChange} />
            </label>
          )}
        </div>

        {/* వివరాల సెక్షన్ */}
        <div style={styles.infoSection}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Full Name</label>
            <input 
              type="text" name="name" 
              value={isEditing ? formData.name : currentUser.name} 
              onChange={handleInputChange}
              disabled={!isEditing}
              style={isEditing ? styles.inputActive : styles.inputDisabled}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <input 
              type="email" name="email" 
              value={isEditing ? formData.email : currentUser.email} 
              disabled={true} // Email సాధారణంగా మార్చనివ్వకూడదు
              style={styles.inputDisabled}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Phone Number</label>
            <input 
              type="text" name="phone" 
              placeholder="Enter your phone number"
              value={isEditing ? (formData.phone || "") : (currentUser.phone || "Not Added")} 
              onChange={handleInputChange}
              disabled={!isEditing}
              style={isEditing ? styles.inputActive : styles.inputDisabled}
            />
          </div>

          {currentUser.role === "VET" && (
            <div style={styles.inputGroup}>
              <label style={styles.label}>Experience (Years)</label>
              <input 
                type="number" name="experience" 
                value={isEditing ? (formData.experience || "") : (currentUser.experience || "0")} 
                onChange={handleInputChange}
                disabled={!isEditing}
                style={isEditing ? styles.inputActive : styles.inputDisabled}
              />
            </div>
          )}
        </div>

        {isEditing && (
          <div style={styles.buttonGroup}>
            <button style={styles.cancelBtn} onClick={() => { setIsEditing(false); setFormData({...currentUser}); }}>
              Cancel
            </button>
            <button style={styles.saveBtn} onClick={handleSave}>
              Save Changes
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { display: "flex", justifyContent: "center", padding: "50px 20px", background: "#f8fafc", minHeight: "100vh" },
  card: { background: "#fff", padding: "30px", borderRadius: "20px", boxShadow: "0 10px 25px rgba(0,0,0,0.05)", width: "100%", maxWidth: "450px" },
  headerRow: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" },
  editToggleBtn: { background: "#f1f5f9", border: "none", padding: "8px 15px", borderRadius: "10px", cursor: "pointer", fontWeight: "bold", color: "#475569" },
  photoSection: { marginBottom: "25px", display: "flex", flexDirection: "column", alignItems: "center" },
  imageWrapper: { width: "110px", height: "110px", borderRadius: "50%", overflow: "hidden", border: "4px solid #4CAF50", marginBottom: "12px" },
  profileImg: { width: "100%", height: "100%", objectFit: "cover" },
  placeholder: { width: "100%", height: "100%", background: "#4CAF50", color: "#fff", fontSize: "35px", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold" },
  uploadBtn: { fontSize: "13px", color: "#4CAF50", cursor: "pointer", fontWeight: "600", textDecoration: "underline" },
  infoSection: { textAlign: "left", marginBottom: "25px" },
  inputGroup: { marginBottom: "15px" },
  label: { display: "block", fontSize: "12px", color: "#94a3b8", fontWeight: "bold", marginBottom: "5px", textTransform: "uppercase" },
  inputActive: { width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #4CAF50", outline: "none", fontSize: "15px" },
  inputDisabled: { width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#f8fafc", color: "#64748b", fontSize: "15px" },
  buttonGroup: { display: "flex", gap: "10px" },
  cancelBtn: { flex: 1, padding: "12px", background: "#f1f5f9", color: "#475569", border: "none", borderRadius: "10px", cursor: "pointer", fontWeight: "bold" },
  saveBtn: { flex: 2, padding: "12px", background: "#4CAF50", color: "#fff", border: "none", borderRadius: "10px", cursor: "pointer", fontWeight: "bold" }
};

export default Profile;
import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";

function UserDashboard() {
  const navigate = useNavigate();
  const [currentUser] = useState(() => JSON.parse(localStorage.getItem("currentUser") || "null"));
  const [pets, setPets] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [showPetForm, setShowPetForm] = useState(false);
  const [showVault, setShowVault] = useState(false);
  const [selectedPet, setSelectedPet] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const initialFormState = { id: null, name: "", breed: "", age: "", weight: "", history: "", favFood: "" };
  const [petForm, setPetForm] = useState(initialFormState);

  const loadData = useCallback(async () => {
    if (!currentUser?.id) return;
    setLoading(true);
    try {
      const [petRes, appRes] = await Promise.all([
        fetch(`http://localhost:8080/api/pets/user/${currentUser.id}`),
        fetch(`http://localhost:8080/api/appointments/user/${currentUser.id}`)
      ]);
      if (petRes.ok) setPets(await petRes.json());
      if (appRes.ok) setAppointments(await appRes.json());
    } catch (err) { console.error("Error loading dashboard data:", err); } 
    finally { setLoading(false); }
  }, [currentUser?.id]);

  useEffect(() => {
    if (currentUser?.id) loadData();
    else navigate("/login");
  }, [loadData, currentUser?.id, navigate]);

  // ✅ Delete Pet Logic
  const handleDeletePet = async (petId) => {
    if (window.confirm("Are you sure you want to delete this pet? This action cannot be undone.")) {
      try {
        const res = await fetch(`http://localhost:8080/api/pets/delete/${petId}`, { method: "DELETE" });
        if (res.ok) {
          alert("Pet removed successfully.");
          loadData();
        }
      } catch (err) { alert("Failed to delete pet."); }
    }
  };

  const handleSavePet = async (e) => {
    e.preventDefault();
    const isEdit = !!petForm.id;
    const url = `http://localhost:8080/api/pets/${isEdit ? "update" : "add"}`;
    try {
      const res = await fetch(url, {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...petForm, ownerId: currentUser.id }),
      });
      if (res.ok) { setShowPetForm(false); loadData(); }
    } catch (err) { alert("Failed to save pet details."); }
  };

  return (
    <div style={styles.dashboardWrapper}>
      <header style={styles.header}>
        <div>
          <h1 style={styles.welcomeTitle}>Welcome, {currentUser?.name}! ✨</h1>
          <p style={{color:'#64748b', margin:0}}>Track your pet's health and consultations.</p>
        </div>
        <div style={{display:'flex', gap:'12px'}}>
          <button onClick={() => navigate("/doctors")} style={styles.bookBtn}>📅 Book Appointment</button>
          <button onClick={() => { setPetForm(initialFormState); setShowPetForm(true); }} style={styles.addPetBtn}>
            + Add New Pet
          </button>
        </div>
      </header>

      {/* --- 1. APPOINTMENT TRACKER --- */}
      <section style={styles.statusSection}>
        <h3 style={styles.sectionTitle}>📅 Consultation Status</h3>
        <div style={styles.statusGrid}>
          {appointments.length > 0 ? appointments.map((app) => (
            <div key={app.id} style={styles.statusCard}>
              <div style={{display:'flex', justifyContent:'space-between', alignItems: 'center'}}>
                <strong style={{fontSize: '15px'}}>Dr. {app.vetName}</strong>
                <span style={{
                  ...styles.badge, 
                  background: app.status === 'ACCEPTED' ? '#dcfce7' : (app.status === 'REJECTED' ? '#fee2e2' : '#fef9c3'),
                  color: app.status === 'ACCEPTED' ? '#10b981' : (app.status === 'REJECTED' ? '#ef4444' : '#f59e0b')
                }}>
                  {app.status}
                </span>
              </div>
              <p style={{fontSize:'13px', margin:'8px 0', color: '#475569'}}>Pet: <b>{app.petName}</b></p>
              
              {/* 🔥 REJECTION REASON SECTION 🔥 */}
              {app.status === "REJECTED" && (
                <div style={styles.rejectionNotice}>
                  <p style={{margin:0, fontSize:'11px'}}>
                    <strong>Reason:</strong> {app.reason || app.rejectionReason || "No reason specified."}
                  </p>
                </div>
              )}

              {!app.paid && app.status === "ACCEPTED" && (
                <button style={styles.payBtn} onClick={() => navigate("/product-payment", { state: { amount: 500, appointmentId: app.id } })}>
                  💳 Pay Consultation Fee
                </button>
              )}

              {app.paid && (
                app.prescription ? (
                  <div style={styles.prescriptionBox}>
                    <h4 style={{margin:'0 0 5px 0', fontSize:'12px', color: '#0369a1'}}>💊 Prescription:</h4>
                    <p style={{fontSize:'12px', fontStyle:'italic', color: '#334155'}}>"{app.prescription}"</p>
                    <button onClick={() => window.print()} style={styles.downloadBtn}>🖨️ Print</button>
                  </div>
                ) : (
                  <div style={styles.waitingBadge}>✅ Paid. Doctor is writing prescription...</div>
                )
              )}
            </div>
          )) : <p style={{fontSize:'14px', color:'#94a3b8'}}>No active appointments.</p>}
        </div>
      </section>

      {/* --- 2. MY PETS LIST --- */}
      <section style={{marginTop: "40px"}}>
        <h3 style={styles.sectionTitle}>🐾 Pets({pets.length})</h3>
        <div style={styles.grid}>
          {pets.map((pet) => (
            <div key={pet.id} style={styles.petCard}>
              <div style={styles.cardHeader}>
                <div style={styles.avatarContainer}>{pet.name?.charAt(0)}</div>
                <div style={{display:'flex', gap:'10px'}}>
                   <button onClick={() => { setPetForm(pet); setShowPetForm(true); }} style={styles.iconBtn}>✏️</button>
                   <button onClick={() => handleDeletePet(pet.id)} style={{...styles.iconBtn, color:'#ef4444'}}>🗑️</button>
                </div>
              </div>
              <div style={styles.cardBody}>
                <h3 style={styles.petNameText}>{pet.name}</h3>
                <p style={{fontSize:'13px', color: '#64748b'}}>{pet.breed} • {pet.age} Years Old</p>
                <button style={styles.viewBtn} onClick={() => { setSelectedPet(pet); setShowVault(true); }}>🏥 Open Health Vault</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- HEALTH VAULT MODAL --- */}
      {showVault && selectedPet && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
              <h2 style={{color:'#0ea5e9', margin:0}}>🏥 {selectedPet.name}'s Vault</h2>
              <button onClick={() => setShowVault(false)} style={styles.closeX}>✖</button>
            </div>
            <hr style={{opacity: 0.1, margin: '15px 0'}}/>
            <div style={styles.vaultDetails}>
              <div style={styles.vaultRow}><strong>Breed:</strong> <span>{selectedPet.breed}</span></div>
              <div style={styles.vaultRow}><strong>Age:</strong> <span>{selectedPet.age} Years</span></div>
              <div style={styles.vaultRow}><strong>Weight:</strong> <span>{selectedPet.weight || 'N/A'} kg</span></div>
              <div style={styles.vaultRow}><strong>😋 Favorite Food:</strong> <span style={{color: '#e11d48'}}>{selectedPet.favFood || "None"}</span></div>
              <div style={{marginTop:'15px', textAlign:'left'}}>
                <strong>📋 Medical History:</strong>
                <div style={styles.historyBox}>{selectedPet.history || "No records provided."}</div>
              </div>
            </div>
            <button onClick={() => setShowVault(false)} style={{...styles.saveBtn, marginTop: '20px'}}>Close Vault</button>
          </div>
        </div>
      )}

      {/* --- PET FORM MODAL --- */}
      {showPetForm && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <h2>{petForm.id ? "✏️ Update Pet" : "🐾 New Pet"}</h2>
            <form onSubmit={handleSavePet} style={styles.form}>
              <input type="text" placeholder="Pet Name" value={petForm.name} onChange={(e)=>setPetForm({...petForm, name:e.target.value})} style={styles.input} required />
              <input type="text" placeholder="Breed" value={petForm.breed} onChange={(e)=>setPetForm({...petForm, breed:e.target.value})} style={styles.input} />
              <div style={{display:'flex', gap:'10px'}}>
                <input type="number" placeholder="Age" value={petForm.age} onChange={(e)=>setPetForm({...petForm, age:e.target.value})} style={styles.input} />
                <input type="number" placeholder="Weight (kg)" value={petForm.weight} onChange={(e)=>setPetForm({...petForm, weight:e.target.value})} style={styles.input} />
              </div>
              <input type="text" placeholder="Favorite Treat/Food" value={petForm.favFood} onChange={(e)=>setPetForm({...petForm, favFood:e.target.value})} style={styles.input} />
              <textarea placeholder="Medical History / Allergies" value={petForm.history} onChange={(e)=>setPetForm({...petForm, history:e.target.value})} style={{...styles.input, height:'80px'}} />
              <button type="submit" style={styles.saveBtn}>Save Pet Details</button>
              <button type="button" onClick={() => setShowPetForm(false)} style={styles.cancelBtn}>Cancel</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  dashboardWrapper: { padding: "40px 6%", background: "#f8fafc", minHeight: "100vh", fontFamily: "'Inter', sans-serif" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "35px" },
  welcomeTitle: { fontSize: "28px", fontWeight: "800", margin: 0, color: '#1e293b' },
  bookBtn: { background: "#0f172a", color: "#fff", padding: "12px 24px", border: "none", borderRadius: "12px", cursor: 'pointer', fontWeight: '700' },
  addPetBtn: { background: "#0ea5e9", color: "#fff", padding: "12px 24px", border: "none", borderRadius: "12px", cursor: 'pointer', fontWeight: '700' },
  statusSection: { background: "#fff", padding: "25px", borderRadius: "24px", boxShadow: "0 4px 15px rgba(0,0,0,0.05)" },
  sectionTitle: { fontSize: "20px", fontWeight: "700", marginBottom: "20px", color: '#334155' },
  statusGrid: { display: "flex", gap: "20px", flexWrap: "wrap" },
  statusCard: { padding: "20px", border: "1px solid #f1f5f9", borderRadius: "18px", width: "280px", background: '#fafafa' },
  rejectionNotice: { marginTop: "10px", padding: "10px", background: "#fff1f2", borderLeft: "4px solid #ef4444", borderRadius: "8px", color: "#b91c1c" },
  payBtn: { width: "100%", background: "#10b981", color: "#fff", padding: "10px", border: "none", borderRadius: "10px", marginTop: "12px", cursor: 'pointer', fontWeight: '600' },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "25px" },
  petCard: { background: "#fff", borderRadius: "24px", border: "1px solid #e2e8f0", overflow: "hidden" },
  cardHeader: { background: "#f8fafc", padding: "15px 20px", display: "flex", justifyContent: "space-between", alignItems: 'center' },
  avatarContainer: { width: "40px", height: "40px", background: "#0ea5e9", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "12px", fontWeight: "bold" },
  cardBody: { padding: "20px" },
  petNameText: { margin: "0 0 5px 0", fontSize: "22px", color: "#1e293b", fontWeight: '700' },
  viewBtn: { width: "100%", marginTop: "15px", padding: "12px", borderRadius: "12px", border: "2px solid #0ea5e9", color: "#0ea5e9", cursor: "pointer", background: "transparent", fontWeight: '700' },
  iconBtn: { border:'none', background:'none', cursor:'pointer', fontSize:'18px' },
  overlay: { position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(15, 23, 42, 0.4)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000, backdropFilter: 'blur(4px)' },
  modal: { background: "#fff", padding: "30px", borderRadius: "28px", width: "400px", textAlign:'center', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' },
  vaultDetails: { textAlign:'left' },
  vaultRow: { display:'flex', justifyContent:'space-between', padding:'8px 0', borderBottom:'1px solid #f1f5f9' },
  historyBox: { background:'#f1f5f9', padding:'12px', borderRadius:'12px', marginTop:'8px', fontSize:'13px', minHeight:'60px' },
  form: { display: "flex", flexDirection: "column", gap: "12px", marginTop: '20px' },
  input: { padding: "12px", borderRadius: "10px", border: "1px solid #e2e8f0", outline: 'none', width:'100%', boxSizing:'border-box' },
  saveBtn: { background: "#0f172a", color: "#fff", padding: "12px", borderRadius: "12px", border: "none", cursor: 'pointer', fontWeight: '700', width:'100%' },
  cancelBtn: { background: "transparent", padding: "10px", color: '#64748b', border: "none", cursor: 'pointer' },
  prescriptionBox: { marginTop: "12px", padding: "12px", background: "#f0f9ff", border: "1px solid #0ea5e9", borderRadius: "12px" },
  downloadBtn: { background: "none", border: "none", color: "#0ea5e9", fontSize: "11px", cursor: "pointer", textDecoration: "underline", fontWeight: 'bold' },
  badge: { padding: '5px 10px', borderRadius: '8px', fontSize: '11px', fontWeight: '800' },
  waitingBadge: { marginTop:'10px', padding:'8px', background:'#f0fdf4', color:'#166534', borderRadius:'8px', fontSize:'11px', fontWeight:'700'},
  closeX: { background:'none', border:'none', fontSize:'20px', cursor:'pointer', color:'#94a3b8'}
};

export default UserDashboard;
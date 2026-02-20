import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";

function UserDashboard() {
  const navigate = useNavigate();
  const [currentUser] = useState(JSON.parse(localStorage.getItem("currentUser")) || {});
  const [pets, setPets] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [showPetForm, setShowPetForm] = useState(false);
  const [showVault, setShowVault] = useState(false);
  const [selectedPet, setSelectedPet] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const initialFormState = { id: null, name: "", breed: "", age: "", weight: "", favFood: "", history: "" };
  const [petForm, setPetForm] = useState(initialFormState);

  // 1. డేటా లోడ్ చేయడం (Pets & Appointments)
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
    } catch (err) { 
      console.error("Data load failed:", err); 
    } finally { 
      setLoading(false); 
    }
  }, [currentUser.id]);

  useEffect(() => { loadData(); }, [loadData]);

  // 2. పెట్ వివరాలు సేవ్ చేయడం
  const handleSavePet = async (e) => {
    e.preventDefault();
    const url = petForm.id ? `http://localhost:8080/api/pets/update` : `http://localhost:8080/api/pets/add`;
    
    const payload = {
      ...petForm,
      age: parseInt(petForm.age) || 0,
      ownerId: currentUser.id
    };

    try {
      const res = await fetch(url, {
        method: petForm.id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setPetForm(initialFormState);
        setShowPetForm(false);
        loadData();
      } else {
        alert("Action failed!");
      }
    } catch (err) { alert("Server connection failed!"); }
  };

  const handleDeletePet = async (petId) => {
    if (window.confirm("Are you sure? 🗑️")) {
      try {
        const res = await fetch(`http://localhost:8080/api/pets/delete/${petId}`, { method: "DELETE" });
        if (res.ok) loadData();
      } catch (err) { alert("Delete failed!"); }
    }
  };

  const openVault = (pet) => {
    setSelectedPet(pet);
    setShowVault(true);
  };

  return (
    <div style={styles.dashboardWrapper}>
      <header style={styles.header}>
        <div>
          <h1 style={styles.welcomeTitle}>Welcome, {currentUser.name}! ✨</h1>
          <p style={styles.subTitle}>Manage your pets and track health updates.</p>
        </div>
        <div style={styles.headerActions}>
          <button onClick={() => navigate("/doctors")} style={styles.bookBtn}>📅 Book Appointment</button>
          <button onClick={() => { setPetForm(initialFormState); setShowPetForm(true); }} style={styles.addPetBtn}>+ Add New Pet</button>
        </div>
      </header>

      {/* Appointment Tracker */}
      <section style={styles.statusSection}>
        <h3 style={styles.sectionTitle}>📅 Appointment Tracker</h3>
        <div style={styles.statusGrid}>
          {loading ? <p>Loading...</p> : appointments.length > 0 ? appointments.map(app => (
            <div key={app.id} style={styles.statusCard}>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <strong style={{fontSize:'14px'}}>Dr. {app.vetName}</strong>
                <span style={{...styles.badgeStatus, 
                  background: app.status === 'ACCEPTED' ? '#dcfce7' : app.status === 'REJECTED' ? '#fee2e2' : '#fef9c3',
                  color: app.status === 'ACCEPTED' ? '#166534' : app.status === 'REJECTED' ? '#991b1b' : '#854d0e'
                }}>{app.status}</span>
              </div>
              <p style={{fontSize:'12px', color:'#64748b', margin:'8px 0'}}>Pet: <b>{app.petName}</b></p>
              
              {/* పేమెంట్ లాజిక్ - Backend లో 'paid' ఫీల్డ్ ఉంటే దాన్ని వాడుతున్నాం */}
              {app.status === 'ACCEPTED' && !app.paid && (
                <button 
                  style={styles.payBtn} 
                  onClick={() => navigate("/product-payment", { 
                    state: { 
                      type: "DOCTOR_CONSULTATION", 
                      amount: app.fee || 500, 
                      doctorName: app.vetName, 
                      appointmentId: app.id, 
                      petName: app.petName 
                    } 
                  })}
                >
                  💳 Pay Fee (₹{app.fee || 500})
                </button>
              )}
              {app.paid && <div style={styles.paidBadge}>✅ Paid</div>}
            </div>
          )) : <p style={{color:'#94a3b8', fontSize:'14px'}}>No appointments yet.</p>}
        </div>
      </section>

      {/* Pets Grid */}
      <section style={{marginTop: "40px"}}>
        <h3 style={styles.sectionTitle}>🐾 My Pets ({pets.length})</h3>
        <div style={styles.grid}>
          {pets.map((pet) => (
            <div key={pet.id} style={styles.petCard}>
              <div style={styles.cardHeader}>
                <div style={styles.avatarContainer}>{pet.name?.charAt(0)}</div>
                <div style={styles.badge}>{pet.breed}</div>
              </div>
              <div style={styles.cardBody}>
                <h3 style={styles.petName}>{pet.name}</h3>
                <p style={{fontSize:'13px', color:'#64748b'}}>Age: {pet.age} Yrs | Weight: {pet.weight}kg</p>
                <button onClick={() => openVault(pet)} style={styles.viewBtn}>🏥 Health Vault</button>
              </div>
              <div style={styles.cardFooter}>
                <button onClick={() => { setPetForm(pet); setShowPetForm(true); }} style={styles.editBtn}>✏️ Edit</button>
                <button onClick={() => handleDeletePet(pet.id)} style={styles.deleteBtn}>🗑️ Delete</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Health Vault Modal */}
      {showVault && selectedPet && (
        <div style={styles.overlay}>
          <div style={{...styles.modal, maxWidth: "500px"}}>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', borderBottom:'1px solid #eee', paddingBottom:'10px'}}>
               <h2 style={{margin:0}}>🏥 {selectedPet.name}'s Health Vault</h2>
               <button onClick={() => setShowVault(false)} style={{background:'none', border:'none', fontSize:'24px', cursor:'pointer', color:'#94a3b8'}}>×</button>
            </div>
            <div style={{marginTop:'20px', textAlign:'left'}}>
               <p><strong>Breed:</strong> {selectedPet.breed}</p>
               <p><strong>Age:</strong> {selectedPet.age} Years</p>
               <p><strong>Weight:</strong> {selectedPet.weight} kg</p>
               <div style={{background: "#f8fafc", padding: "15px", borderRadius: "12px", border: "1px solid #e2e8f0", marginTop: "15px"}}>
                  <strong>📜 Medical History:</strong>
                  <p style={{fontSize:'14px', color:'#475569', lineHeight:'1.5', marginTop:'8px'}}>
                    {selectedPet.history || "No medical history recorded yet."}
                  </p>
               </div>
            </div>
            <button onClick={() => setShowVault(false)} style={{...styles.saveBtn, marginTop:'20px', width:'100%'}}>Close Vault</button>
          </div>
        </div>
      )}

      {/* Pet Form Modal */}
      {showPetForm && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <h2 style={{marginTop:0}}>{petForm.id ? "✏️ Edit Pet" : "🐾 Add New Pet"}</h2>
            <form onSubmit={handleSavePet} style={styles.form}>
              <input type="text" placeholder="Pet Name" value={petForm.name} onChange={(e)=>setPetForm({...petForm, name:e.target.value})} style={styles.input} required />
              <input type="text" placeholder="Breed" value={petForm.breed} onChange={(e)=>setPetForm({...petForm, breed:e.target.value})} style={styles.input} />
              <div style={{display:'flex', gap:'10px'}}>
                <input type="number" placeholder="Age" value={petForm.age} onChange={(e)=>setPetForm({...petForm, age:e.target.value})} style={styles.input} />
                <input type="text" placeholder="Weight (kg)" value={petForm.weight} onChange={(e)=>setPetForm({...petForm, weight:e.target.value})} style={styles.input} />
              </div>
              <textarea placeholder="Medical History" value={petForm.history} onChange={(e)=>setPetForm({...petForm, history:e.target.value})} style={styles.textarea} />
              <div style={styles.modalActions}>
                <button type="submit" style={styles.saveBtn}>Save Pet</button>
                <button type="button" onClick={() => setShowPetForm(false)} style={styles.cancelBtn}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// Styles remain same...
const styles = {
    dashboardWrapper: { padding: "40px 6%", background: "#f8fafc", minHeight: "100vh" },
    header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "35px" },
    welcomeTitle: { fontSize: "28px", color: "#0f172a", margin: 0, fontWeight: "800" },
    subTitle: { color: "#64748b", margin: "5px 0 0 0" },
    headerActions: { display: "flex", gap: "15px" },
    bookBtn: { padding: "12px 20px", borderRadius: "12px", border: "1px solid #e2e8f0", background: "#fff", cursor: "pointer", fontWeight: "600" },
    addPetBtn: { padding: "12px 20px", borderRadius: "12px", background: "#0ea5e9", color: "#fff", border: "#0ea5e9", cursor: "pointer", fontWeight: "600" },
    statusSection: { background: "#fff", padding: "25px", borderRadius: "24px", border: "1px solid #f1f5f9", boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)" },
    sectionTitle: { fontSize: "18px", color: "#1e293b", marginBottom: "20px", fontWeight: "700" },
    statusGrid: { display: "flex", gap: "15px", flexWrap: "wrap" },
    statusCard: { padding: "15px", background: "#fff", borderRadius: "16px", width: "280px", border: "1px solid #f1f5f9" },
    badgeStatus: { padding: "4px 10px", borderRadius: "20px", fontSize: "10px", fontWeight: "bold" },
    payBtn: { marginTop: "12px", width: "100%", padding: "10px", background: "#10b981", color: "#fff", border: "none", borderRadius: "10px", cursor: "pointer", fontWeight: "bold" },
    paidBadge: { marginTop: "10px", textAlign: "center", fontSize: "12px", color: "#10b981", fontWeight: "bold", background: "#dcfce7", padding: "8px", borderRadius: "8px" },
    grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "25px" },
    petCard: { background: "#fff", borderRadius: "24px", border: "1px solid #e2e8f0", overflow: "hidden" },
    cardHeader: { background: "#f8fafc", padding: "15px", display: "flex", justifyContent: "space-between" },
    avatarContainer: { width: "45px", height: "45px", background: "#0ea5e9", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "14px", fontWeight: "bold" },
    badge: { fontSize: "11px", fontWeight: "bold", color: "#64748b" },
    cardBody: { padding: "20px" },
    petName: { margin: "0", fontSize: "22px", color: "#1e293b" },
    viewBtn: { width: "100%", marginTop: "15px", padding: "12px", borderRadius: "12px", border: "1px solid #0ea5e9", color: "#0ea5e9", cursor: "pointer", background: "none", fontWeight: "600" },
    cardFooter: { display: "flex", gap: "10px", padding: "15px", background: "#f8fafc" },
    editBtn: { flex: 1, padding: "10px", cursor: "pointer", background: "#fff", border: "1px solid #e2e8f0", borderRadius: "10px" },
    deleteBtn: { flex: 1, padding: "10px", cursor: "pointer", background: "#fff", border: "1px solid #fee2e2", borderRadius: "10px", color: "#ef4444" },
    overlay: { position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.3)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000, backdropFilter: "blur(5px)" },
    modal: { background: "#fff", padding: "30px", borderRadius: "24px", width: "400px" },
    form: { display: "flex", flexDirection: "column", gap: "12px" },
    input: { padding: "12px", borderRadius: "10px", border: "1px solid #e2e8f0" },
    textarea: { padding: "12px", borderRadius: "10px", border: "1px solid #e2e8f0", height: "80px" },
    modalActions: { display: "flex", gap: "10px" },
    saveBtn: { flex: 1, padding: "12px", background: "#0f172a", color: "#fff", borderRadius: "10px", border: "none" },
    cancelBtn: { flex: 1, padding: "12px", background: "#f1f5f9", borderRadius: "10px", border: "none" }
};

export default UserDashboard;
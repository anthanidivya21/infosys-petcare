import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function UserDashboard() {
  const navigate = useNavigate();
  
  const [pets, setPets] = useState([]);
  const [appointments, setAppointments] = useState([]);
  
  // Pet Form States
  const [showPetForm, setShowPetForm] = useState(false);
  const [editingPetId, setEditingPetId] = useState(null);
  const [petForm, setPetForm] = useState({
    name: "", weight: "", size: "", history: "", likes: ""
  });

  useEffect(() => {
    // Data load chese logic
    const loadData = () => {
      const savedPets = JSON.parse(localStorage.getItem("my_pets") || "[]");
      const savedApps = JSON.parse(localStorage.getItem("appointments") || "[]");
      setPets(savedPets);
      setAppointments(savedApps);
    };

    loadData();

    // Vere page nundi storage update ayinappudu ee dashboard refresh avvadaniki listener
    window.addEventListener("storage", loadData);
    return () => window.removeEventListener("storage", loadData);
  }, []);

  // Form Reset
  const resetForm = () => {
    setPetForm({ name: "", weight: "", size: "", history: "", likes: "" });
    setShowPetForm(false);
    setEditingPetId(null);
  };

  // Add or Update Pet Logic
  const handleSavePet = (e) => {
    e.preventDefault();
    let updatedPets;

    if (editingPetId) {
      // Edit existing pet
      updatedPets = pets.map((p) => (p.id === editingPetId ? { ...petForm, id: editingPetId } : p));
      alert("Pet details updated!");
    } else {
      // Add new pet
      const newPetEntry = { ...petForm, id: Date.now() };
      updatedPets = [...pets, newPetEntry];
      alert("New pet added successfully!");
    }

    setPets(updatedPets);
    localStorage.setItem("my_pets", JSON.stringify(updatedPets));
    resetForm();
  };

  // Edit Button Click
  const handleEditClick = (pet) => {
    setPetForm(pet);
    setEditingPetId(pet.id);
    setShowPetForm(true);
  };

  // Delete Pet
  const handleDeletePet = (id) => {
    if (window.confirm("Are you sure you want to remove this pet?")) {
      const filteredPets = pets.filter((p) => p.id !== id);
      setPets(filteredPets);
      localStorage.setItem("my_pets", JSON.stringify(filteredPets));
    }
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1>🐾 Pet Owner Dashboard</h1>
        <button onClick={() => navigate("/doctors")} style={styles.bookBtn}>+ Book New Appointment</button>
      </header>

      {/* --- MY PETS SECTION --- */}
      <section style={styles.section}>
        <div style={styles.sectionHeader}>
          <h2>My Pets ({pets.length})</h2>
          <button onClick={() => { if(showPetForm) resetForm(); else setShowPetForm(true); }} style={styles.addBtn}>
            {showPetForm ? "Close Form" : "+ Add Pet Details"}
          </button>
        </div>

        {showPetForm && (
          <form onSubmit={handleSavePet} style={styles.form}>
            <h3>{editingPetId ? "📝 Edit Pet Details" : "➕ Add New Pet"}</h3>
            <div style={styles.formGrid}>
              <input type="text" placeholder="Pet Name (e.g. Juicy)" required value={petForm.name} onChange={(e) => setPetForm({...petForm, name: e.target.value})} style={styles.input} />
              <input type="text" placeholder="Weight (kg)" value={petForm.weight} onChange={(e) => setPetForm({...petForm, weight: e.target.value})} style={styles.input} />
              <input type="text" placeholder="Size (Small/Med/Large)" value={petForm.size} onChange={(e) => setPetForm({...petForm, size: e.target.value})} style={styles.input} />
              <input type="text" placeholder="What does it like?" value={petForm.likes} onChange={(e) => setPetForm({...petForm, likes: e.target.value})} style={styles.input} />
            </div>
            <textarea placeholder="Medical History / Notes" value={petForm.history} onChange={(e) => setPetForm({...petForm, history: e.target.value})} style={styles.textarea} />
            <div style={{ display: "flex", gap: "10px" }}>
              <button type="submit" style={styles.submitBtn}>{editingPetId ? "Update Pet" : "Save Pet Details"}</button>
              <button type="button" onClick={resetForm} style={styles.cancelBtn}>Cancel</button>
            </div>
          </form>
        )}

        <div style={styles.grid}>
          {pets.map(pet => (
            <div key={pet.id} style={styles.petCard}>
              <h3>🐶 {pet.name}</h3>
              <p>⚖️ <strong>Weight:</strong> {pet.weight} kg</p>
              <p>📏 <strong>Size:</strong> {pet.size}</p>
              <p>📜 <strong>History:</strong> {pet.history}</p>
              <p>❤️ <strong>Likes:</strong> {pet.likes}</p>
              <div style={styles.cardActions}>
                <button onClick={() => handleEditClick(pet)} style={styles.editBtn}>Edit</button>
                <button onClick={() => handleDeletePet(pet.id)} style={styles.deleteBtn}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr style={styles.hr} />

      {/* --- MY APPOINTMENTS SECTION --- */}
      <section style={styles.section}>
        <h2>📅 My Booked Appointments</h2>
        {appointments.length === 0 ? (
          <p style={{ color: "#64748b" }}>No appointments booked yet.</p>
        ) : (
          <div style={styles.grid}>
            {appointments.map(app => (
              <div key={app.id} style={styles.appCard}>
                <div style={styles.statusBadge}>{app.status || "Pending"}</div>
                <h4>Dr. {app.doctorName}</h4>
                <p>📅 {app.date} at {app.time}</p>
                <p>🐾 Pet: <strong>{app.petName}</strong></p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

const styles = {
  container: { padding: "30px 5%", background: "#f8fafc", minHeight: "100vh" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px" },
  bookBtn: { padding: "12px 20px", background: "#3b82f6", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" },
  section: { marginBottom: "40px" },
  sectionHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" },
  addBtn: { padding: "8px 15px", background: "#10b981", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" },
  form: { background: "#fff", padding: "20px", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", marginBottom: "30px" },
  formGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "10px" },
  input: { padding: "12px", borderRadius: "6px", border: "1px solid #e2e8f0", fontSize: "14px" },
  textarea: { padding: "12px", borderRadius: "6px", border: "1px solid #e2e8f0", height: "80px", width: "100%", marginTop: "10px", marginBottom: "10px" },
  submitBtn: { flex: 2, padding: "12px", background: "#1e293b", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" },
  cancelBtn: { flex: 1, padding: "12px", background: "#cbd5e1", color: "#1e293b", border: "none", borderRadius: "6px", cursor: "pointer" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" },
  petCard: { padding: "20px", background: "#fff", borderRadius: "15px", border: "1px solid #e2e8f0", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" },
  cardActions: { marginTop: "15px", display: "flex", gap: "10px" },
  editBtn: { flex: 1, padding: "8px", background: "#eff6ff", color: "#3b82f6", border: "1px solid #3b82f6", borderRadius: "6px", cursor: "pointer" },
  deleteBtn: { flex: 1, padding: "8px", background: "#fff5f5", color: "#ef4444", border: "1px solid #fee2e2", borderRadius: "6px", cursor: "pointer" },
  appCard: { padding: "20px", background: "#fff", borderRadius: "15px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", border: "1px solid #e2e8f0", position: "relative" },
  statusBadge: { position: "absolute", top: "15px", right: "15px", background: "#fef3c7", color: "#92400e", padding: "4px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: "bold" },
  hr: { margin: "40px 0", border: "0", borderTop: "2px solid #e2e8f0" }
};

export default UserDashboard;
import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function BookAppointment() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // పంపిన డాక్టర్ డేటా తెచ్చుకోవడం (లేకపోతే డెఫాల్ట్ ఐడి 1)
  const { doctor } = location.state || { doctor: { id: 1, name: "Specialist" } };

  const [currentUser] = useState(JSON.parse(localStorage.getItem("currentUser")) || {});
  const [pets, setPets] = useState([]);
  
  const displayName = doctor.name.startsWith("Dr.") ? doctor.name : `Dr. ${doctor.name}`;

  const [formData, setFormData] = useState({
    petId: "",
    petName: "",
    problem: "",
    date: "",
    petHistory: "",
    timeSlot: "10:00 AM"
  });

  // యూజర్ యొక్క పెట్స్ ని లోడ్ చేయడం
  useEffect(() => {
    const fetchPets = async () => {
      try {
        const res = await fetch(`http://localhost:8080/api/pets/user/${currentUser.id}`);
        if (res.ok) {
          const data = await res.json();
          setPets(data);
        }
      } catch (err) { console.error("Error fetching pets", err); }
    };
    if (currentUser.id) fetchPets();
  }, [currentUser.id]);

  // పెట్ సెలెక్ట్ చేసినప్పుడు డేటా అప్‌డేట్ చేయడం
  const handlePetChange = (e) => {
    const pId = e.target.value;
    const selectedPet = pets.find(p => p.id === parseInt(pId));
    if (selectedPet) {
      setFormData({
        ...formData,
        petId: selectedPet.id,
        petName: selectedPet.name,
        petHistory: selectedPet.medicalHistory || selectedPet.history || "No previous history found."
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🔥 ఫిక్స్: ఇక్కడ 'selectedDoctor.id' బదులు 'doctor.id' వాడాలి
    const payload = {
      ownerId: currentUser.id,
      userName: currentUser.name, // ఓనర్ పేరు కూడా ఉండాలి
      petId: parseInt(formData.petId),
      petName: formData.petName,
      vetId: doctor.id, // ఇక్కడ doctor.id వాడాలి
      vetName: displayName,
      date: formData.date,
      timeSlot: formData.timeSlot || "10:00 AM",
      reason: formData.problem,
      petHistory: formData.petHistory,
      status: "PENDING",
      paid: false,
      fee: 500.0
    };

    console.log("Sending Payload:", payload); // చెక్ చేయడానికి

    try {
      const res = await fetch("http://localhost:8080/api/appointments/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        alert("Appointment Request Sent Successfully! ✅");
        navigate("/user-dashboard");
      } else {
        const errorText = await res.text();
        console.error("Backend Error:", errorText);
        alert(`Action failed! Server says: ${errorText}`);
      }
    } catch (err) { 
      alert("Server Error! Check if Backend is running."); 
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Book Appointment</h2>
        <p style={styles.subtitle}>{displayName} (ID: {doctor.id})</p>
        
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.labelGroup}>
            <label>Select Your Pet *</label>
            <select 
              style={styles.input} 
              onChange={handlePetChange} 
              required
            >
              <option value="">-- Select Pet --</option>
              {pets.map(pet => (
                <option key={pet.id} value={pet.id}>{pet.name} ({pet.breed})</option>
              ))}
            </select>
          </div>

          <div style={styles.labelGroup}>
            <label>Previous Medical History (Read Only)</label>
            <textarea style={styles.readonlyText} value={formData.petHistory} readOnly />
          </div>

          <div style={styles.labelGroup}>
            <label>Current Problem *</label>
            <textarea 
              placeholder="Ex: Fever, Vomiting..." 
              style={styles.textarea} 
              value={formData.problem}
              onChange={(e)=>setFormData({...formData, problem: e.target.value})} 
              required 
            />
          </div>

          <div style={styles.labelGroup}>
            <label>Select Date *</label>
            <input 
              type="date" 
              style={styles.input} 
              value={formData.date}
              onChange={(e)=>setFormData({...formData, date: e.target.value})} 
              required 
            />
          </div>

          <div style={styles.buttonGroup}>
            <button type="submit" style={styles.sendBtn}>Send Request</button>
            <button type="button" onClick={() => navigate("/user-dashboard")} style={styles.cancelBtn}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: { display: "flex", justifyContent: "center", padding: "40px 5%", background: "#f8fafc", minHeight: "100vh" },
  card: { background: "#fff", padding: "30px", borderRadius: "15px", width: "100%", maxWidth: "450px", boxShadow: "0 4px 15px rgba(0,0,0,0.05)" },
  title: { textAlign: 'center', color: '#1e293b', margin: '0' },
  subtitle: { textAlign: 'center', color: '#3b82f6', marginBottom: '20px', fontWeight: 'bold' },
  form: { display: "flex", flexDirection: "column", gap: "15px" },
  labelGroup: { display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '13px', color: '#64748b', fontWeight: 'bold' },
  input: { padding: "12px", borderRadius: "8px", border: "1px solid #e2e8f0", outline: "none" },
  textarea: { padding: "12px", borderRadius: "8px", border: "1px solid #e2e8f0", height: "70px", resize: "none" },
  readonlyText: { padding: "12px", borderRadius: "8px", border: "1px solid #e2e8f0", height: "60px", background: "#f1f5f9", color: "#475569", resize: "none" },
  buttonGroup: { display: "flex", gap: "10px", marginTop: "10px" },
  sendBtn: { flex: 2, padding: "14px", background: "#0ea5e9", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" },
  cancelBtn: { flex: 1, padding: "14px", background: "#fff", color: "#64748b", border: "1px solid #cbd5e1", borderRadius: "8px", cursor: "pointer" }
};

export default BookAppointment;
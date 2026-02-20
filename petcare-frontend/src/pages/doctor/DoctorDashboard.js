import React, { useState, useEffect, useCallback, useMemo } from "react";

function DoctorDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  
  // Modals for Prescription
  const [showModal, setShowModal] = useState(false);
  const [selectedApp, setSelectedApp] = useState(null);
  const [prescriptionText, setPrescriptionText] = useState("");

  // 🔥 NEW: Modals for Rejection Reason
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const [appToReject, setAppToReject] = useState(null);

  const currentUser = useMemo(() => JSON.parse(localStorage.getItem("currentUser") || "{}"), []);
  const doctorId = currentUser?.id;

  const fetchAppointments = useCallback(async () => {
    if (!doctorId) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:8080/api/appointments/doctor/${doctorId}`);
      if (response.ok) {
        const data = await response.json();
        setAppointments(data);
      }
    } catch (error) { console.error("Fetch Error:", error); }
    finally { setLoading(false); }
  }, [doctorId]);

  useEffect(() => { fetchAppointments(); }, [fetchAppointments]);

  // Status Update (Accept logic)
  const handleUpdateStatus = async (appId, status) => {
    try {
      const response = await fetch(`http://localhost:8080/api/appointments/update-status/${appId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (response.ok) fetchAppointments();
    } catch (error) { console.error("Update Error:", error); }
  };

  // 🔥 NEW: Reject Submit with Reason
  const handleRejectSubmit = async () => {
    if (!rejectionReason.trim()) return alert("Please enter a reason!");
    try {
      const response = await fetch(`http://localhost:8080/api/appointments/update-status/${appToReject.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          status: "REJECTED", 
          reason: rejectionReason // Backend లో 'reason' గా వెళ్తుంది
        }),
      });
      if (response.ok) {
        alert("Rejection reason sent! ❌");
        setShowRejectModal(false);
        setRejectionReason("");
        fetchAppointments();
      }
    } catch (error) { alert("Error sending rejection"); }
  };

  const handlePrescriptionSubmit = async () => {
    if (!prescriptionText.trim()) return alert("Please enter prescription!");
    try {
      const response = await fetch(`http://localhost:8080/api/appointments/add-prescription/${selectedApp.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prescription: prescriptionText }), 
      });
      if (response.ok) {
        alert("Prescription sent! ✅");
        setShowModal(false);
        setPrescriptionText("");
        fetchAppointments(); 
      }
    } catch (error) { alert("Error sending prescription"); }
  };

  const stats = useMemo(() => ({
    total: appointments.length,
    pending: appointments.filter(a => a.status === 'PENDING').length,
    accepted: appointments.filter(a => a.status === 'ACCEPTED').length,
  }), [appointments]);

  const filteredApps = appointments.filter(app => 
    app.petName?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    app.userName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={styles.dashboardWrapper}>
      <header style={styles.header}>
        <div>
          <h1 style={styles.welcomeTitle}>Welcome, Dr. {currentUser?.name || "Rahul"}! 🩺</h1>
          <p style={{color:'#64748b', margin:0}}>Doctor ID: {doctorId}</p>
        </div>
        <button onClick={fetchAppointments} style={styles.bookBtn}>🔄 Refresh List</button>
      </header>

      {/* Stats Grid */}
      <div style={styles.statsGrid}>
        <div style={{...styles.statCard, borderLeft: '5px solid #0ea5e9'}}><span style={styles.statLabel}>Total</span><h2>{stats.total}</h2></div>
        <div style={{...styles.statCard, borderLeft: '5px solid #f59e0b'}}><span style={styles.statLabel}>Pending</span><h2>{stats.pending}</h2></div>
        <div style={{...styles.statCard, borderLeft: '5px solid #10b981'}}><span style={styles.statLabel}>Completed</span><h2>{stats.accepted}</h2></div>
      </div>

      <div style={styles.searchContainer}>
        <input type="text" placeholder="🔍 Search patient..." style={styles.searchInput} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
      </div>

      <section style={styles.grid}>
        {filteredApps.map((app) => (
          <div key={app.id} style={styles.petCard}>
            <div style={styles.cardHeader}>
              <div style={styles.avatarContainer}>{app.petName?.charAt(0)}</div>
              <span style={{...styles.badge, 
                background: app.status === 'ACCEPTED' ? '#dcfce7' : (app.status === 'REJECTED' ? '#fee2e2' : '#fef9c3'),
                color: app.status === 'ACCEPTED' ? '#10b981' : (app.status === 'REJECTED' ? '#ef4444' : '#f59e0b')
              }}>{app.status}</span>
            </div>
            <div style={styles.cardBody}>
              <h3 style={styles.petNameText}>🐾 {app.petName}</h3>
              <p style={styles.infoLine}>👤 <b>Owner:</b> {app.userName}</p>
              
              <div style={styles.actionBox}>
                {app.status === "PENDING" && (
                  <div style={{display:'flex', gap:'10px'}}>
                    <button onClick={() => handleUpdateStatus(app.id, "ACCEPTED")} style={styles.acceptBtn}>Accept</button>
                    {/* 🔥 Updated Reject Button to open Modal */}
                    <button onClick={() => { setAppToReject(app); setShowRejectModal(true); }} style={styles.rejectBtn}>Reject</button>
                  </div>
                )}
                {app.paid && !app.prescription && app.status === "ACCEPTED" && (
                  <button onClick={() => { setSelectedApp(app); setShowModal(true); }} style={styles.viewBtn}>✍️ Write Prescription</button>
                )}
                {app.prescription && <div style={styles.prescriptionSuccess}>✅ Prescription Sent</div>}
                {app.status === "REJECTED" && <div style={{color:'#ef4444', fontSize:'12px', marginTop:'5px'}}>Reason: {app.reason || app.rejectionReason}</div>}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* --- MODALS --- */}

      {/* Prescription Modal */}
      {showModal && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <h2>💊 Send Prescription</h2>
            <textarea value={prescriptionText} onChange={(e)=>setPrescriptionText(e.target.value)} style={styles.input} placeholder="Enter medicine details..." />
            <button onClick={handlePrescriptionSubmit} style={styles.saveBtn}>Send Prescription</button>
            <button onClick={() => setShowModal(false)} style={styles.cancelBtn}>Cancel</button>
          </div>
        </div>
      )}

      {/* 🔥 NEW: Rejection Reason Modal */}
      {showRejectModal && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <h2 style={{color: '#ef4444'}}>❌ Reject Appointment</h2>
            <p>Please provide a reason for the owner:</p>
            <textarea 
              value={rejectionReason} 
              onChange={(e)=>setRejectionReason(e.target.value)} 
              style={{...styles.input, borderColor: '#ef4444'}} 
              placeholder="Ex: Doctor not available, clinic closed..." 
            />
            <button onClick={handleRejectSubmit} style={{...styles.saveBtn, background: '#ef4444'}}>Send Reason & Reject</button>
            <button onClick={() => setShowRejectModal(false)} style={styles.cancelBtn}>Go Back</button>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  dashboardWrapper: { padding: "40px 6%", background: "#f1f5f9", minHeight: "100vh" },
  header: { display: "flex", justifyContent: "space-between", marginBottom: "30px" },
  welcomeTitle: { fontSize: "28px", fontWeight: "800", margin: 0 },
  bookBtn: { background: "#fff", padding: "10px 20px", borderRadius: "10px", cursor: 'pointer', border: '1px solid #ddd' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '30px' },
  statCard: { background: '#fff', padding: '20px', borderRadius: '16px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' },
  statLabel: { fontSize: '12px', color: '#64748b', fontWeight: 'bold' },
  searchContainer: { marginBottom: '25px' },
  searchInput: { width: '100%', padding: '14px', borderRadius: '14px', border: '1px solid #ddd' },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" },
  petCard: { background: "#fff", borderRadius: "20px", border: "1px solid #eee", overflow: "hidden" },
  cardHeader: { padding: "15px", display: "flex", justifyContent: "space-between", background: '#fafafa' },
  avatarContainer: { width: "35px", height: "35px", background: "#0ea5e9", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "10px" },
  cardBody: { padding: "20px" },
  petNameText: { margin: "0 0 10px 0" },
  infoLine: { fontSize:'14px', color: '#475569' },
  actionBox: { marginTop: '15px' },
  viewBtn: { width: "100%", padding: "10px", borderRadius: "10px", border: "1px solid #0ea5e9", color: "#0ea5e9", background:'none', cursor: "pointer" },
  acceptBtn: { flex:1, background: "#10b981", color: "#fff", padding: "10px", border: "none", borderRadius: "10px", cursor: 'pointer' },
  rejectBtn: { flex:1, background: "#ef4444", color: "#fff", padding: "10px", border: "none", borderRadius: "10px", cursor: 'pointer' },
  overlay: { position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.6)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000 },
  modal: { background: "#fff", padding: "30px", borderRadius: "20px", width: "400px", textAlign:'center' },
  input: { width:'100%', height:'80px', margin:'15px 0', padding:'10px', borderRadius:'8px', border:'1px solid #ddd' },
  saveBtn: { background: "#0f172a", color: "#fff", padding: "12px", width:'100%', borderRadius: "10px", border: "none", cursor: 'pointer', fontWeight:'bold' },
  cancelBtn: { background: "none", border: "none", marginTop:'10px', cursor: 'pointer', color:'#64748b' },
  badge: { padding: '4px 8px', borderRadius: '6px', fontSize: '10px', fontWeight:'bold' },
  prescriptionSuccess: { color: '#10b981', fontWeight: 'bold', textAlign: 'center' }
};

export default DoctorDashboard;
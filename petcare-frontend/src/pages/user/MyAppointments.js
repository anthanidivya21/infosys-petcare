import React, { useState, useEffect } from "react";

function MyAppointments() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    // 1. Dashboard lo data kanipisthundi kabatti, browser lo unna anni keys check cheddam
    const storedAppointments = JSON.parse(localStorage.getItem("appointments") || "[]");
    const storedBookings = JSON.parse(localStorage.getItem("my_bookings") || "[]");
    
    // Rendu keys lo ekkada data unna set chesthunnam
    if (storedAppointments.length > 0) {
      setBookings(storedAppointments);
    } else if (storedBookings.length > 0) {
      setBookings(storedBookings);
    }
  }, []);

  const handleCancel = (id) => {
    if (window.confirm("Are you sure?")) {
      const updated = bookings.filter(b => b.id !== id);
      // Rendu keys ni clear chesthunnam safety kosam
      localStorage.setItem("appointments", JSON.stringify(updated));
      localStorage.setItem("my_bookings", JSON.stringify(updated));
      setBookings(updated);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>📅 My Appointments</h2>
      <p style={styles.subtitle}>Track your pet's upcoming visits and history.</p>

      {bookings.length === 0 ? (
        <div style={styles.noData}>
          <p>No appointments found in My Appointments page. Check your dashboard!</p>
        </div>
      ) : (
        <div style={styles.grid}>
          {bookings.map((booking, index) => (
            <div key={index} style={styles.card}>
              <div style={styles.cardHeader}>
                <span style={{
                  ...styles.statusBadge,
                  background: booking.status === "Pending" ? "#fef3c7" : "#dcfce7",
                  color: booking.status === "Pending" ? "#92400e" : "#166534"
                }}>
                  {booking.status || "Pending"}
                </span>
                <p style={styles.date}>{booking.date || "Scheduled"}</p>
              </div>
              <h3 style={styles.docName}>{booking.doctorName || booking.doctor || "Dr. Kavitha"}</h3>
              <p style={styles.petText}>Pet: <strong>{booking.petName || booking.pet || "Juicy"}</strong></p>
              <hr style={styles.hr} />
              <p style={styles.waitingText}>⏳ Waiting for Doctor's Approval...</p>
              <button 
                style={styles.cancelBtn} 
                onClick={() => handleCancel(booking.id)}
              >
                Cancel Appointment
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { padding: "40px 5%", background: "#f8fafc", minHeight: "90vh" },
  title: { fontSize: "28px", color: "#1e293b", fontWeight: "bold" },
  subtitle: { color: "#64748b", marginBottom: "30px" },
  noData: { textAlign: "center", padding: "50px", background: "#fff", borderRadius: "15px", color: "#94a3b8", boxShadow: "0 2px 10px rgba(0,0,0,0.05)" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" },
  card: { background: "#fff", padding: "25px", borderRadius: "15px", boxShadow: "0 4px 15px rgba(0,0,0,0.05)", border: "1px solid #e2e8f0" },
  cardHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px" },
  statusBadge: { padding: "4px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: "bold" },
  date: { fontSize: "13px", color: "#64748b" },
  docName: { margin: "0", fontSize: "18px", color: "#3b82f6" },
  petText: { fontSize: "15px", color: "#1e293b", marginTop: "8px" },
  hr: { border: "0", borderTop: "1px solid #f1f5f9", margin: "15px 0" },
  waitingText: { fontSize: "13px", color: "#64748b", fontStyle: "italic", marginBottom: "15px" },
  cancelBtn: { width: "100%", padding: "10px", background: "#fff", color: "#ef4444", border: "1px solid #fee2e2", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" }
};

export default MyAppointments;
import React, { useEffect, useState, useCallback } from "react";

const AdminApprovedDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // 1. Fetch Approved Doctors
  const fetchApprovedDoctors = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8080/api/admin/approved-doctors");
      if (!res.ok) throw new Error("Failed to fetch data");
      const data = await res.json();
      setDoctors(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchApprovedDoctors();
  }, [fetchApprovedDoctors]);

  // 2. Search Logic (Filtering)
  const filteredDoctors = doctors.filter(doc =>
    doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.specialization?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <div style={styles.headerArea}>
        <h2>✅ Approved Specialists</h2>
        <input
          type="text"
          placeholder="Search by name or specialty..."
          style={styles.searchInput}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {loading ? (
        <div style={styles.loader}>Fetching verified doctors...</div>
      ) : filteredDoctors.length === 0 ? (
        <div style={styles.noData}>No doctors found.</div>
      ) : (
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr style={styles.theadTr}>
                <th>Profile</th>
                <th>Doctor Name</th>
                <th>Specialization</th>
                <th>Experience</th>
                <th>Contact info</th>
                <th>Clinic/Address</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredDoctors.map((doc) => (
                <tr key={doc.id} style={styles.tbodyTr}>
                  <td style={styles.td}>
                    <img 
                      src={doc.profilePic ? `http://localhost:8080/uploads/${doc.profilePic}` : "https://via.placeholder.com/40"} 
                      alt="profile" 
                      style={styles.profileImg} 
                    />
                  </td>
                  <td style={styles.td}>
                    <div style={styles.boldText}>{doc.name}</div>
                    <div style={styles.subText}>ID: #{doc.id}</div>
                  </td>
                  <td style={styles.td}>{doc.specialization || "General"}</td>
                  <td style={styles.td}>
                    <span style={styles.expBadge}>{doc.experience} Years</span>
                  </td>
                  <td style={styles.td}>
                    <div>📧 {doc.email}</div>
                    <div style={styles.subText}>📞 {doc.phone || "N/A"}</div>
                  </td>
                  <td style={styles.td}>{doc.address || "Not Provided"}</td>
                  <td style={styles.td}>
                    <span style={styles.activeStatus}>● Verified</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

// --- STYLES ---
const styles = {
  container: { padding: "20px", backgroundColor: "#fff", borderRadius: "12px", boxShadow: "0 2px 12px rgba(0,0,0,0.05)" },
  headerArea: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" },
  searchInput: { padding: "10px 15px", width: "300px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "14px" },
  tableWrapper: { overflowX: "auto" },
  table: { width: "100%", borderCollapse: "collapse", minWidth: "900px" },
  theadTr: { backgroundColor: "#f8f9fa", textAlign: "left", borderBottom: "2px solid #edf2f7" },
  tbodyTr: { borderBottom: "1px solid #edf2f7", transition: "0.2s" },
  td: { padding: "15px", fontSize: "14px", color: "#4a5568" },
  profileImg: { width: "40px", height: "40px", borderRadius: "50%", objectFit: "cover", border: "1px solid #eee" },
  boldText: { fontWeight: "bold", color: "#2d3748" },
  subText: { fontSize: "12px", color: "#718096" },
  expBadge: { backgroundColor: "#ebf8ff", color: "#3182ce", padding: "4px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: "bold" },
  activeStatus: { color: "#38a169", fontWeight: "bold", fontSize: "13px" },
  loader: { textAlign: "center", padding: "40px", color: "#718096" },
  noData: { textAlign: "center", padding: "40px", color: "#e53e3e", fontWeight: "bold" }
};

export default AdminApprovedDoctors;
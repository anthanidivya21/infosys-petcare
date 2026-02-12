import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function AdminDoctorApproval() {
  const [pendingDocs, setPendingDocs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("petcare_users") || "[]");
    const pending = users.filter(u => u.role === "doctor" && u.status === "pending");
    setPendingDocs(pending);
  }, []);

  const approve = (email) => {
    const users = JSON.parse(localStorage.getItem("petcare_users") || "[]");
    const updatedUsers = users.map(u => u.email === email ? { ...u, status: "approved" } : u);
    
    localStorage.setItem("petcare_users", JSON.stringify(updatedUsers));
    setPendingDocs(updatedUsers.filter(u => u.role === "doctor" && u.status === "pending"));
    alert("Doctor Approved!");
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Doctor Approval Requests</h2>
      {pendingDocs.length === 0 ? <p>No pending requests.</p> : 
        pendingDocs.map(doc => (
          <div key={doc.email} className="card" style={{display: 'flex', justifyContent: 'space-between', marginBottom: '10px'}}>
            <span>{doc.name} ({doc.email})</span>
            <button className="btn-primary" style={{width: '100px'}} onClick={() => approve(doc.email)}>Approve</button>
          </div>
        ))
      }
      <button onClick={() => navigate("/admin-dashboard")} className="btn-primary" style={{background: '#666', marginTop: '20px'}}>Back</button>
    </div>
  );
}

export default AdminDoctorApproval;
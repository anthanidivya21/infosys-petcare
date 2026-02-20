import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function DoctorList() {
  const navigate = useNavigate();
  
  // డాక్టర్ల డేటా - లొకేషన్ వివరాలతో
  const doctors = [
    { id: 1, name: "Dr. Kavitha", specialty: "General Physician", fee: 500, location: "Kukatpally, Hyderabad", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYaD3Rmk1xFF5Hxy5Vba17zQ_wvufQA6csrQ&s" },
    { id: 2, name: "Dr. Rahul", specialty: "Eye Specialist", fee: 550, location: "Banjara Hills, Hyderabad", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVwacbCFa1xy-5hVPiU73IvexOOApK__W6MA&s" },
    { id: 3, name: "Dr. Ramesh", specialty: "Vet Surgeon", fee: 500, location: "Madhapur, Hyderabad", img: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=400&h=400&fit=crop" },
    { id: 4, name: "Dr. Suresh", specialty: "Pet Nutrition", fee: 400, location: "Gachibowli, Hyderabad", img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=400&h=400&fit=crop" },
    { id: 5, name: "Dr. Anita", specialty: "Dental Specialist", fee: 600, location: "Jubilee Hills, Hyderabad", img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=400&h=400&fit=crop" },
    { id: 6, name: "Dr. Vikram", specialty: "Skin Specialist", fee: 450, location: "Secunderabad, Hyderabad", img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=400&h=400&fit=crop"},
  ];

  const [showAll, setShowAll] = useState(false);
  const visibleDoctors = showAll ? doctors : doctors.slice(0, 3);

  // అపాయింట్‌మెంట్ పేజీకి డాక్టర్ వివరాలను పంపే ఫంక్షన్
  const handleConsult = (doc) => {
    navigate("/book-appointment", { 
      state: { 
        doctor: doc 
      } 
    });
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
         <h2 style={styles.title}>Our Veterinary Experts</h2>
         <p style={styles.subTitle}>Find the best care for your furry friends at your nearest location.</p>
      </header>
      
      <div style={styles.grid}>
        {visibleDoctors.map((doc) => (
          <div key={doc.id} style={styles.card}>
            <div style={styles.imgWrapper}>
              <img src={doc.img} alt={doc.name} style={styles.img} />
            </div>
            
            <div style={styles.cardContent}>
              <h4 style={styles.docName}>{doc.name}</h4>
              <p style={styles.spec}>{doc.specialty}</p>
              
              {/* Location Badge */}
              <div style={styles.locationContainer}>
                 <span style={styles.pinIcon}>📍</span>
                 <span style={styles.locationText}>{doc.location}</span>
              </div>
              
              <div style={styles.feeRow}>
                <span style={styles.feeLabel}>Consultation Fee:</span>
                <span style={styles.feeValue}>₹{doc.fee}</span>
              </div>
              
              <button style={styles.btn} onClick={() => handleConsult(doc)}>
                Book Appointment
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <button style={styles.moreBtn} onClick={() => setShowAll(!showAll)}>
          {showAll ? "Show Less ↑" : "View More Doctors ↓"}
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "60px 8%", backgroundColor: "#f8fafc", minHeight: "100vh", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" },
  header: { textAlign: "center", marginBottom: "50px" },
  title: { color: "#0f172a", fontSize: "36px", fontWeight: "800", margin: "0 0 10px 0" },
  subTitle: { color: "#64748b", fontSize: "16px" },
  
  grid: { 
    display: "grid", 
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", 
    gap: "35px" 
  },
  card: { 
    background: "#fff", 
    borderRadius: "24px", 
    overflow: "hidden",
    boxShadow: "0 10px 30px rgba(0,0,0,0.04)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    border: "1px solid #f1f5f9",
    display: "flex",
    flexDirection: "column"
  },
  imgWrapper: {
    width: "100%",
    height: "250px",
    position: "relative",
    overflow: "hidden",
  },
  img: { 
    width: "100%", 
    height: "100%", 
    objectFit: "cover", 
    transition: "transform 0.5s ease"
  },
  cardContent: {
    padding: "25px",
    textAlign: "left"
  },
  docName: { margin: "0 0 5px 0", fontSize: "22px", color: "#1e293b", fontWeight: "700" },
  spec: { color: "#0ea5e9", fontSize: "14px", fontWeight: "700", marginBottom: "15px", textTransform: "uppercase", letterSpacing: "0.5px" },
  
  locationContainer: {
    display: "flex",
    alignItems: "center",
    margin: "12px 0",
    color: "#475569",
    fontSize: "14px",
    background: "#f1f5f9",
    padding: "8px 12px",
    borderRadius: "12px"
  },
  pinIcon: { marginRight: "8px" },
  locationText: { fontWeight: "500" },

  feeRow: { display: "flex", justifyContent: "space-between", alignItems: "center", margin: "20px 0", borderTop: "1px solid #f1f5f9", paddingTop: "15px" },
  feeLabel: { color: "#64748b", fontSize: "14px" },
  feeValue: { fontWeight: "800", color: "#0f172a", fontSize: "18px" },

  btn: { 
    background: "linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)", 
    color: "white", 
    border: "none", 
    padding: "14px", 
    borderRadius: "14px", 
    cursor: "pointer", 
    fontWeight: "bold",
    width: "100%",
    fontSize: "16px",
    boxShadow: "0 4px 15px rgba(37, 99, 235, 0.2)",
    transition: "all 0.2s"
  },
  moreBtn: { 
    background: "#0f172a", 
    color: "white", 
    border: "none", 
    padding: "16px 45px", 
    borderRadius: "50px", 
    cursor: "pointer", 
    fontWeight: "bold",
    fontSize: "16px",
    boxShadow: "0 10px 25px rgba(15, 23, 42, 0.15)"
  }
};

export default DoctorList;
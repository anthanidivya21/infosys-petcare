import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function DoctorList() {
  const navigate = useNavigate();
  
  const doctors = [
     { id: 1, name: "Dr. Kavitha", specialty: "General Physician", fee: 500, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYaD3Rmk1xFF5Hxy5Vba17zQ_wvufQA6csrQ&s" },
    { id: 2, name: "Dr. Rahul", specialty: "Eye Specialist", fee: 550, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVwacbCFa1xy-5hVPiU73IvexOOApK__W6MA&s" },
    { id: 3, name: "Dr. Ramesh", specialty: "Vet Surgeon", fee: 500, img: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=400&h=400&fit=crop" },
    { id: 4, name: "Dr. Suresh", specialty: "Pet Nutrition", fee: 400, img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=400&h=400&fit=crop" },
    { id: 5, name: "Dr. Anita", specialty: "Dental Specialist", fee: 600, img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=400&h=400&fit=crop" },
    { id: 6, name: "Dr. Vikram", specialty: "Skin Specialist", fee: 450, img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=400&h=400&fit=crop"},
  ];

  const [showAll, setShowAll] = useState(false);
  const visibleDoctors = showAll ? doctors : doctors.slice(0, 3);

  // FIXED LOGIC: Payment ki kadu, Book Appointment Form ki pampali
  const handleConsult = (doc) => {
    navigate("/book-appointment", { 
      state: { 
        doctor: doc // Mothom doctor details ni pampali
      } 
    });
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Our Veterinary Experts</h2>
      
      <div style={styles.grid}>
        {visibleDoctors.map((doc) => (
          <div key={doc.id} style={styles.card}>
            <div style={styles.imgWrapper}>
              <img src={doc.img} alt={doc.name} style={styles.img} />
            </div>
            <h4 style={{ margin: "15px 0 5px 0" }}>{doc.name}</h4>
            <p style={styles.spec}>{doc.specialty}</p>
            <p style={styles.fee}>Consultation Fee: ₹{doc.fee}</p>
            {/* Button click chesthe handleConsult call avthundi */}
            <button style={styles.btn} onClick={() => handleConsult(doc)}>
              Book Appointment
            </button>
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <button style={styles.moreBtn} onClick={() => setShowAll(!showAll)}>
          {showAll ? "Show Less ↑" : "View More Doctors ↓"}
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "50px 10%", backgroundColor: "#fcfcfc", minHeight: "100vh" },
  title: { textAlign: "center", marginBottom: "40px", color: "#001f3f", fontSize: "28px" },
  grid: { 
    display: "grid", 
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", 
    gap: "25px" 
  },
  card: { 
    background: "#fff", 
    padding: "15px", 
    borderRadius: "12px", 
    textAlign: "center", 
    boxShadow: "0 8px 20px rgba(0,0,0,0.06)",
    transition: "transform 0.2s"
  },
  imgWrapper: {
    width: "100%",
    paddingBottom: "100%", 
    position: "relative",
    overflow: "hidden",
    borderRadius: "10px",
  },
  img: { 
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%", 
    height: "100%", 
    objectFit: "cover", 
  },
  spec: { color: "#555", fontSize: "14px", marginBottom: "10px" },
  fee: { fontWeight: "bold", color: "#2d3436", marginBottom: "15px", fontSize: "16px" },
  btn: { 
    background: "#4facfe", 
    color: "white", 
    border: "none", 
    padding: "12px 20px", 
    borderRadius: "8px", 
    cursor: "pointer", 
    fontWeight: "bold",
    width: "100%"
  },
  moreBtn: { 
    background: "#001f3f", 
    color: "white", 
    border: "none", 
    padding: "14px 35px", 
    borderRadius: "30px", 
    cursor: "pointer", 
    fontWeight: "bold",
    boxShadow: "0 4px 10px rgba(0,31,63,0.3)"
  }
};

export default DoctorList;
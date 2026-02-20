import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    const user = JSON.parse(localStorage.getItem("currentUser") || "null");

    if (isLoggedIn && user) {
      // Role ని బట్టి నావిగేషన్ (Case-insensitive check)
      const role = user.role ? user.role.toLowerCase() : "";

      if (role === "admin") {
        navigate("/admin-dashboard");
      } else if (role === "doctor" || role === "vet") {
        navigate("/doctor-dashboard");
      } else {
        navigate("/user-dashboard");
      }
    } else {
      // లాగిన్ అవ్వకపోతే లాగిన్ పేజీకి
      navigate("/login"); 
    }
  };

  return (
    <div style={homeStyles.container}>
      <div style={homeStyles.hero}>
        <h1 style={homeStyles.title}>Welcome to PetCare</h1>
        <p style={homeStyles.subtitle}>
          Your one-stop destination for pet health, doctors, and supplies.
        </p>
        <button 
          style={homeStyles.heroBtn} 
          onClick={handleGetStarted}
          onMouseOver={(e) => e.target.style.background = "#45a049"}
          onMouseOut={(e) => e.target.style.background = "#4CAF50"}
        >
          Get Started
        </button>
      </div>
    </div>
  );
}

const homeStyles = {
  container: { minHeight: "100vh", background: "#fff" },
  hero: { 
    height: "100vh", 
    display: "flex", 
    flexDirection: "column", 
    justifyContent: "center", 
    alignItems: "center",
    backgroundImage: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=1500')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    textAlign: "center",
    padding: "0 20px"
  },
  title: { fontSize: "4rem", color: "#FFFFFF", fontWeight: "bold", textShadow: "2px 4px 10px rgba(0,0,0,0.5)" },
  subtitle: { fontSize: "1.4rem", color: "#F1F5F9", maxWidth: "600px", opacity: "0.9", marginBottom: "30px" },
  heroBtn: { width: "220px", height: "55px", fontSize: "18px", borderRadius: "30px", background: "#4CAF50", color: "#fff", border: "none", cursor: "pointer", fontWeight: "bold", transition: "0.3s" }
};

export default Home;
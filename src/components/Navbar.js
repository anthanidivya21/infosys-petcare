import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";
import CartOverlay from "./CartOverlay";

function Navbar() {
  const navigate = useNavigate();
  const [showProfile, setShowProfile] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Storage nundi fresh data
  const [currentUser, setCurrentUser] = useState(JSON.parse(localStorage.getItem("currentUser") || "{}"));

  const { cart } = useCart();
  const totalItems = cart ? cart.reduce((acc, item) => acc + item.quantity, 0) : 0;

  // Roles match cheyadaniki normalization
  const userRole = currentUser.role ? currentUser.role.toUpperCase() : "";

  useEffect(() => {
    const handleStorageChange = () => {
      setCurrentUser(JSON.parse(localStorage.getItem("currentUser") || "{}"));
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setCurrentUser({});
    navigate("/");
  };

  return (
    <>
      <nav style={styles.nav}>
        <div style={styles.logo} onClick={() => navigate("/")}>🐾 PetCare</div>
        
        <ul style={styles.navLinks}>
          {/* PET OWNER / USER LINKS */}
          {userRole === "OWNER" && (
            <>
              <li><Link to="/" style={styles.link}>Home</Link></li>
              <li><Link to="/user-dashboard" style={styles.link}>Dashboard</Link></li>
              <li><Link to="/doctors" style={styles.link}>Vets</Link></li>
              <li><Link to="/products" style={styles.link}>Shop</Link></li>
              <li style={styles.cartBtn} onClick={() => setIsCartOpen(true)}>
                🛒 My Cart <span style={styles.cartBadge}>{totalItems}</span>
              </li>
            </>
          )}

          {/* DOCTOR / VET LINKS */}
          {userRole === "VET" && (
            <>
              <li><Link to="/" style={styles.link}>Home</Link></li>
              <li><Link to="/doctor-dashboard" style={styles.link}>Dashboard</Link></li>
              <li><Link to="/appointments" style={styles.link}>Appointments</Link></li>
            </>
          )}

          {/* PROFILE SECTION */}
          {currentUser.name && (
            <li style={{ position: "relative" }}>
              <div style={styles.avatar} onClick={() => setShowProfile(!showProfile)}>
                {currentUser.name.charAt(0).toUpperCase()}
              </div>

              {showProfile && (
                <div style={styles.profileCard}>
                  <p style={styles.roleLabel}>{userRole}</p>
                  <h3 style={styles.userName}>{currentUser.name}</h3>
                  
                  <div style={styles.userDetails}>
                    <p><strong>Email:</strong> {currentUser.email}</p>
                    <p><strong>Phone:</strong> {currentUser.phone || "Not Updated"}</p>
                    {userRole === "VET" && (
                      <p><strong>Exp:</strong> {currentUser.experience} Years</p>
                    )}
                  </div>

                  <hr style={{margin: "10px 0", border: "0.5px solid #eee"}} />
                  
                  <button 
                    style={styles.profileBtn} 
                    onClick={() => { navigate("/profile"); setShowProfile(false); }}
                  >
                    👤 View / Edit Profile
                  </button>

                  <button style={styles.logoutBtn} onClick={handleLogout}>Logout</button>
                </div>
              )}
            </li>
          )}
        </ul>
      </nav>

      {isCartOpen && <CartOverlay onClose={() => setIsCartOpen(false)} />}
    </>
  );
}

const styles = {
  nav: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 5%", background: "#fff", boxShadow: "0 2px 10px rgba(0,0,0,0.05)", position: "sticky", top: 0, zIndex: 1000 },
  logo: { fontSize: "22px", fontWeight: "bold", color: "#4CAF50", cursor: "pointer" },
  navLinks: { display: "flex", listStyle: "none", gap: "25px", alignItems: "center", margin: 0 },
  link: { textDecoration: "none", color: "#475569", fontWeight: "600", fontSize: "14px" },
  cartBtn: { background: "#4CAF50", color: "#fff", padding: "8px 15px", borderRadius: "20px", cursor: "pointer", fontWeight: "bold", fontSize: "12px", display: "flex", alignItems: "center", gap: "5px" },
  cartBadge: { background: "#fff", color: "#4CAF50", borderRadius: "50%", padding: "2px 6px", fontSize: "10px" },
  avatar: { width: "40px", height: "40px", background: "#4CAF50", color: "#fff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontWeight: "bold", fontSize: "18px" },
  profileCard: { position: "absolute", top: "55px", right: "0", width: "240px", background: "#fff", padding: "20px", borderRadius: "15px", boxShadow: "0 10px 30px rgba(0,0,0,0.15)", zIndex: 1001, textAlign: "left" },
  roleLabel: { color: "#4CAF50", fontSize: "10px", fontWeight: "bold", margin: "0", letterSpacing: "1px" },
  userName: { margin: "5px 0", color: "#1e293b", fontSize: "18px", textTransform: "capitalize" },
  userDetails: { fontSize: "12px", color: "#64748b", margin: "10px 0" },
  profileBtn: { width: "100%", padding: "10px", background: "#f1f5f9", color: "#334155", border: "none", borderRadius: "8px", cursor: "pointer", marginBottom: "8px", fontWeight: "bold", fontSize: "13px", textAlign: "center", display: "block" },
  logoutBtn: { width: "100%", padding: "10px", background: "#ef4444", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold", fontSize: "13px" }
};

export default Navbar;
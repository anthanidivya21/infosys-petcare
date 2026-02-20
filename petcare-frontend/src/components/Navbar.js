import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";
import CartOverlay from "./CartOverlay";

function Navbar() {
  const navigate = useNavigate();
  const [showProfile, setShowProfile] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(JSON.parse(localStorage.getItem("currentUser") || "{}"));

  const { cart } = useCart();
  const totalItems = cart ? cart.reduce((acc, item) => acc + item.quantity, 0) : 0;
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
          {/* OWNER LINKS */}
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

          {/* VET LINKS */}
          {userRole === "VET" && (
            <>
              <li><Link to="/" style={styles.link}>Home</Link></li>
              <li><Link to="/doctor-dashboard" style={styles.link}>Dashboard</Link></li>
              <li><Link to="/appointments" style={styles.link}>Appointments</Link></li>
            </>
          )}

          {/* ADMIN LINKS */}
         {userRole === "ADMIN" && (
  <>
    <li><Link to="/" style={styles.link}>Home</Link></li>
    <li><Link to="/admin-dashboard" style={styles.link}>👑 Admin Dashboard</Link></li>
    {/* Update this line below */}
  </>
)}

          {currentUser.name && (
            <li style={{ position: "relative" }}>
              <div style={styles.avatarContainer} onClick={() => setShowProfile(!showProfile)}>
                {currentUser.img ? (
                  <img src={currentUser.img} alt="Profile" style={styles.profileImg} />
                ) : (
                  <div style={styles.avatarFallback}>{currentUser.name.charAt(0).toUpperCase()}</div>
                )}
              </div>
              {showProfile && (
                <div style={styles.profileCard}>
                  <p style={styles.roleLabel}>{userRole}</p>
                  <div style={styles.cardHeader}>
                    <div>
                       <h3 style={styles.userName}>{currentUser.name}</h3>
                       <p style={styles.userEmail}>{currentUser.email}</p>
                    </div>
                  </div>
                  <hr style={{margin: "10px 0", border: "0.5px solid #eee"}} />
                  <button style={styles.profileBtn} onClick={() => navigate("/profile")}>👤 Profile</button>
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
  nav: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 5%", background: "#fff", boxShadow: "0 2px 10px rgba(0,0,0,0.05)", position: "sticky", top: 0, zIndex: 1000, fontFamily: "sans-serif" },
  logo: { fontSize: "22px", fontWeight: "bold", color: "#4CAF50", cursor: "pointer" },
  navLinks: { display: "flex", listStyle: "none", gap: "25px", alignItems: "center", margin: 0 },
  link: { textDecoration: "none", color: "#475569", fontWeight: "600", fontSize: "14px" },
  cartBtn: { background: "#4CAF50", color: "#fff", padding: "8px 15px", borderRadius: "20px", cursor: "pointer", fontWeight: "bold", fontSize: "12px", display: "flex", alignItems: "center", gap: "5px" },
  cartBadge: { background: "#fff", color: "#4CAF50", borderRadius: "50%", padding: "2px 6px", fontSize: "10px" },
  avatarContainer: { width: "40px", height: "40px", cursor: "pointer", borderRadius: "50%", overflow: "hidden", border: "2px solid #4CAF50" },
  profileImg: { width: "100%", height: "100%", objectFit: "cover" },
  avatarFallback: { width: "100%", height: "100%", background: "#4CAF50", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", fontSize: "18px" },
  profileCard: { position: "absolute", top: "55px", right: "0", width: "220px", background: "#fff", padding: "15px", borderRadius: "10px", boxShadow: "0 10px 30px rgba(0,0,0,0.15)", zIndex: 1001 },
  roleLabel: { color: "#4CAF50", fontSize: "10px", fontWeight: "bold", margin: "0" },
  userName: { margin: "0", fontSize: "16px" },
  userEmail: { fontSize: "11px", color: "#64748b" },
  profileBtn: { width: "100%", padding: "8px", background: "#f1f5f9", border: "none", borderRadius: "5px", cursor: "pointer", marginBottom: "5px" },
  logoutBtn: { width: "100%", padding: "8px", background: "#ef4444", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }
};

export default Navbar;
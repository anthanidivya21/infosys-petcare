import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function ProductPayment() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Destructuring appointmentId to track which appointment is being paid
  const { type, items, amount, product, doctorName, appointmentId } = location.state || {};
  
  const isConsultation = type === "DOCTOR_CONSULTATION";
  const finalAmount = amount || product?.price || 0;

  const [paymentMethod, setPaymentMethod] = useState("stripe"); 
  const [upiId, setUpiId] = useState(""); 
  const [shippingInfo, setShippingInfo] = useState({
    fullName: "",
    phone: "",
    pincode: "",
    address: ""
  });

  const handleInputChange = (e) => {
    setShippingInfo({ ...shippingInfo, [e.target.name]: e.target.value });
  };

  const handlePayment = () => {
    // Delivery check for products
    if (!isConsultation) {
      if (!shippingInfo.fullName || !shippingInfo.phone || !shippingInfo.pincode || !shippingInfo.address) {
        alert("Please enter all delivery details!");
        return;
      }
    }

    // UPI ID check for PayPal
    if (paymentMethod === "paypal" && !upiId) {
      alert("Please enter your UPI ID for PayPal!");
      return;
    }
    
    alert(`Processing ${paymentMethod.toUpperCase()} Payment for ₹${finalAmount}...`);
    
    // --- UPDATED SUCCESS LOGIC ---
    setTimeout(() => {
      // 1. Consultation ayithe storage lo update cheyyali
      if (isConsultation && appointmentId) {
        const allAppts = JSON.parse(localStorage.getItem("allAppointments") || "[]");
        
        const updatedAppts = allAppts.map(ap => {
          if (ap.id === appointmentId) {
            // Status and PaymentStatus update chestunnam
            return { ...ap, paymentStatus: "Paid", status: "Confirmed" };
          }
          return ap;
        });

        localStorage.setItem("allAppointments", JSON.stringify(updatedAppts));
      }

      alert("Success! Your transaction is complete.");
      navigate("/payment-success"); // Dashboard ki velle mundu success page
    }, 2000);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Secure Checkout</h2>
        <div style={styles.divider}></div>

        {/* --- SECTION 1: DELIVERY (Only for Shop products) --- */}
        {!isConsultation && (
          <div style={styles.section}>
            <div style={styles.sectionTitle}>🚚 Delivery Details</div>
            <div style={styles.formGroup}>
              <input name="fullName" placeholder="Full Name" style={styles.input} onChange={handleInputChange} />
              <div style={{ display: "flex", gap: "10px" }}>
                <input name="phone" placeholder="Phone Number" style={{...styles.input, flex: 2}} onChange={handleInputChange} />
                <input name="pincode" placeholder="Pincode" style={{...styles.input, flex: 1}} onChange={handleInputChange} />
              </div>
              <textarea name="address" placeholder="Complete Address" style={{...styles.input, height: "60px", resize: "none"}} onChange={handleInputChange}></textarea>
            </div>
          </div>
        )}

        {/* --- SECTION 2: SUMMARY --- */}
        <div style={styles.summaryBox}>
          <p style={{ fontWeight: "bold", marginBottom: "8px" }}>
            {isConsultation ? "Appointment Summary:" : "Order Summary:"}
          </p>
          {isConsultation ? (
            <div style={styles.row}>
              <span>Consultation with Dr. {doctorName}</span>
              <span>₹{amount}</span>
            </div>
          ) : (
            <>
              {items && items.length > 0 ? (
                items.map((item, idx) => (
                  <div key={idx} style={styles.row}>
                    <span>{item.name} (x{item.quantity})</span>
                    <span>₹{item.price * item.quantity}</span>
                  </div>
                ))
              ) : (
                <div style={styles.row}>
                  <span>{product?.name || "Product Name"}</span>
                  <span>₹{product?.price || 0}</span>
                </div>
              )}
            </>
          )}
          <div style={styles.totalRow}>
            <span>Total Payable:</span>
            <span>₹{finalAmount}</span>
          </div>
        </div>

        {/* --- SECTION 3: PAYMENT --- */}
        <div style={styles.section}>
          <p style={{ fontWeight: "bold", marginBottom: "12px" }}>Select Payment Provider:</p>
          <div style={styles.gatewayRow}>
            <div 
              style={paymentMethod === "stripe" ? styles.activeGateway : styles.gatewayBox} 
              onClick={() => setPaymentMethod("stripe")}
            >
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg" width="50" alt="Stripe" />
            </div>
            <div 
              style={paymentMethod === "paypal" ? styles.activeGateway : styles.gatewayBox} 
              onClick={() => {
                setPaymentMethod("paypal");
                setUpiId(""); 
              }}
            >
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" width="50" alt="PayPal" />
            </div>

            {!isConsultation && (
              <div 
                style={paymentMethod === "cod" ? styles.activeGateway : styles.gatewayBox} 
                onClick={() => setPaymentMethod("cod")}
              >
                <span style={{fontWeight: 'bold', fontSize: '12px'}}>COD</span>
              </div>
            )}
          </div>

          <div style={{ marginTop: "15px" }}>
            {paymentMethod === "stripe" && (
              <div style={styles.formGroup}>
                <input placeholder="Card Number" style={styles.input} />
                <div style={{ display: "flex", gap: "10px" }}>
                  <input placeholder="MM/YY" style={{...styles.input, flex: 1}} />
                  <input placeholder="CVC" style={{...styles.input, flex: 1}} />
                </div>
              </div>
            )}

            {paymentMethod === "paypal" && (
              <div style={styles.formGroup}>
                <p style={{...styles.infoText, marginBottom: "5px", color: "#1e293b", fontWeight: "600"}}>Enter UPI ID for PayPal</p>
                <input 
                  placeholder="example@upi" 
                  style={styles.input} 
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                />
                <p style={styles.infoText}>You will be redirected to complete the payment.</p>
              </div>
            )}

            {paymentMethod === "cod" && !isConsultation && <p style={styles.infoText}>✅ Pay cash at your doorstep.</p>}
          </div>
        </div>

        <button style={styles.payBtn} onClick={handlePayment}>
          {isConsultation ? "Confirm Appointment" : (paymentMethod === "cod" ? "Place Order" : "Pay Now")} (₹{finalAmount})
        </button>

        <p style={styles.cancelLink} onClick={() => navigate(-1)}>Cancel</p>
      </div>
    </div>
  );
}

const styles = {
  container: { display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", background: "#f8fafc", padding: "20px" },
  card: { background: "white", padding: "30px", borderRadius: "20px", width: "100%", maxWidth: "480px", boxShadow: "0 10px 30px rgba(0,0,0,0.1)", textAlign: "center" },
  title: { fontSize: "24px", color: "#1e293b", marginBottom: "20px" },
  divider: { height: "1px", background: "#eee", marginBottom: "20px" },
  section: { textAlign: "left", marginBottom: "20px" },
  sectionTitle: { fontWeight: "bold", fontSize: "15px", marginBottom: "10px", color: "#64748b" },
  formGroup: { display: "flex", flexDirection: "column", gap: "10px" },
  input: { width: "100%", padding: "12px", border: "1px solid #e2e8f0", borderRadius: "10px", fontSize: "14px", boxSizing: "border-box" },
  summaryBox: { background: "#f1f5f9", padding: "15px", borderRadius: "12px", textAlign: "left", marginBottom: "20px" },
  row: { display: "flex", justifyContent: "space-between", marginBottom: "5px", fontSize: "14px" },
  totalRow: { display: "flex", justifyContent: "space-between", marginTop: "10px", paddingTop: "10px", borderTop: "2px solid #cbd5e1", fontWeight: "bold" },
  gatewayRow: { display: "flex", gap: "10px" },
  gatewayBox: { flex: 1, padding: "10px", border: "1px solid #ddd", borderRadius: "10px", cursor: "pointer", textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center" },
  activeGateway: { flex: 1, padding: "10px", border: "2px solid #4facfe", background: "#f0f9ff", borderRadius: "10px", cursor: "pointer", textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center" },
  infoText: { fontSize: "12px", color: "#64748b", marginTop: "10px" },
  payBtn: { width: "100%", background: "#4facfe", color: "white", border: "none", padding: "15px", borderRadius: "12px", fontWeight: "bold", cursor: "pointer", fontSize: "16px" },
  cancelLink: { color: "#ef4444", marginTop: "15px", cursor: "pointer", fontSize: "14px", fontWeight: "600" }
};

export default ProductPayment;
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function ProductPayment() {
  const location = useLocation();
  const navigate = useNavigate();
  const { amount, doctorName, appointmentId } = location.state || {};
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMode, setPaymentMode] = useState("CARD");

  const [formData, setFormData] = useState({
    cardNumber: "",
    expiry: "",
    cvv: "",
    upiId: ""
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 const handlePayment = async (e) => {
  e.preventDefault();
  setIsProcessing(true);
  try {
    const response = await fetch(`http://localhost:8080/api/appointments/update-status/${appointmentId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        paid: true,        // నీ Java ఫీల్డ్ పేరు 'paid' కాబట్టి ఇదే ఉండాలి
        status: 'ACCEPTED' 
      })
    });

    if (response.ok) {
      alert("Payment Successful! ✅");
      // navigate బదులు window.location వాడటం వల్ల డేటా ఫ్రెష్ గా లోడ్ అవుతుంది
      window.location.href = "/user-dashboard"; 
    } else {
      alert("Payment failed at server update.");
    }
  } catch (err) {
    alert("Connection Error!");
  } finally {
    setIsProcessing(false);
  }
};

  return (
    <div style={styles.container}>
      <div style={styles.paymentBox}>
        <h2 style={{ marginBottom: "20px", textAlign: 'center' }}>🔒 Secure Payment</h2>
        
        <div style={styles.summary}>
          <p>Consultation with: <b>Dr. {doctorName}</b></p>
          <h3 style={{ color: "#10b981", margin: "10px 0" }}>Total: ₹{amount}</h3>
        </div>

        <div style={styles.tabGroup}>
          <button onClick={() => setPaymentMode("CARD")} 
            style={{...styles.tab, borderBottom: paymentMode === "CARD" ? "3px solid #000" : "none"}}>💳 Card</button>
          <button onClick={() => setPaymentMode("UPI")} 
            style={{...styles.tab, borderBottom: paymentMode === "UPI" ? "3px solid #000" : "none"}}>📱 UPI</button>
        </div>

        <form onSubmit={handlePayment} style={styles.form}>
          {paymentMode === "CARD" ? (
            <>
              <input type="text" name="cardNumber" placeholder="Card Number" maxLength="16" onChange={handleInputChange} required style={styles.input} />
              <div style={{ display: "flex", gap: "10px" }}>
                <input type="text" name="expiry" placeholder="MM/YY" onChange={handleInputChange} required style={styles.input} />
                <input type="password" name="cvv" placeholder="CVV" maxLength="3" onChange={handleInputChange} required style={styles.input} />
              </div>
            </>
          ) : (
            <input type="text" name="upiId" placeholder="example@upi" onChange={handleInputChange} required style={styles.input} />
          )}

          <button type="submit" disabled={isProcessing} style={styles.payBtn}>
            {isProcessing ? "Processing..." : `Pay ₹${amount} Now`}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: { display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", background: "#f1f5f9", fontFamily: "sans-serif" },
  paymentBox: { background: "#fff", padding: "40px", borderRadius: "20px", boxShadow: "0 10px 30px rgba(0,0,0,0.1)", width: "100%", maxWidth: "400px" },
  summary: { background: "#f8fafc", padding: "15px", borderRadius: "10px", marginBottom: "20px", textAlign: "center" },
  tabGroup: { display: "flex", justifyContent: "space-around", marginBottom: "20px" },
  tab: { padding: "10px 20px", background: "none", border: "none", cursor: "pointer", fontWeight: "bold" },
  form: { display: "flex", flexDirection: "column", gap: "15px" },
  input: { padding: "12px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "16px", width: "100%", boxSizing: "border-box" },
  payBtn: { padding: "15px", borderRadius: "10px", border: "none", background: "#000", color: "#fff", fontSize: "16px", fontWeight: "bold", cursor: "pointer", marginTop: "10px" }
};

export default ProductPayment;
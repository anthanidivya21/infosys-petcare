import React from "react";
import { useCart } from "./CartContext";
import { useNavigate } from "react-router-dom";

function CartOverlay({ onClose }) {
  const { cart, addToCart, removeFromCart } = useCart();
  const navigate = useNavigate();
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleCheckout = () => {
    onClose();
    navigate("/product-payment", { 
      state: { type: "PRODUCT_PURCHASE", items: cart, amount: totalPrice } 
    });
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.drawer}>
        <div style={styles.header}>
          <h3>Your Cart</h3>
          <button onClick={onClose} style={styles.closeBtn}>×</button>
        </div>

        <div style={styles.itemList}>
          {cart.length === 0 ? <p style={{textAlign: "center", marginTop: "20px"}}>Cart is empty!</p> : cart.map((item) => (
            <div key={item.id} style={styles.item}>
              <div>
                <p style={{fontWeight: "bold", margin: 0}}>{item.name}</p>
                <p style={{fontSize: "12px"}}>₹{item.price}</p>
              </div>
              <div style={styles.controls}>
                <button onClick={() => removeFromCart(item.id)} style={styles.qtyBtn}>-</button>
                <span style={{margin: "0 10px"}}>{item.quantity}</span>
                <button onClick={() => addToCart(item)} style={styles.qtyBtn}>+</button>
              </div>
            </div>
          ))}
        </div>

        {cart.length > 0 && (
          <div style={styles.footer}>
            <div style={{display: "flex", justifyContent: "space-between"}}>
                <h4>Total:</h4>
                <h4>₹{totalPrice}</h4>
            </div>
            <button onClick={handleCheckout} style={styles.checkoutBtn}>Buy Now</button>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  overlay: { position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.5)", zIndex: 1000 },
  drawer: { position: "absolute", right: 0, top: 0, width: "350px", height: "100%", background: "white", padding: "20px", boxShadow: "-5px 0 15px rgba(0,0,0,0.2)" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #eee", paddingBottom: "10px" },
  closeBtn: { border: "none", background: "none", fontSize: "24px", cursor: "pointer" },
  itemList: { height: "calc(100% - 150px)", overflowY: "auto" },
  item: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "15px 0", borderBottom: "1px solid #f9f9f9" },
  controls: { display: "flex", alignItems: "center" },
  qtyBtn: { background: "#eee", border: "none", width: "25px", height: "25px", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" },
  footer: { position: "absolute", bottom: 0, left: 0, width: "100%", padding: "20px", background: "#fff", borderTop: "2px solid #eee", boxSizing: "border-box" },
  checkoutBtn: { width: "100%", padding: "15px", background: "#4facfe", color: "white", border: "none", borderRadius: "10px", fontWeight: "bold", cursor: "pointer", marginTop: "10px" }
};

export default CartOverlay;
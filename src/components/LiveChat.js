import React, { useState } from "react";

function LiveChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi there! How can we help your pet today?", sender: "bot" }
  ]);
  const [input, setInput] = useState("");

  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    setMessages([...messages, { text: input, sender: "user" }]);
    setInput("");
    
    // Simulate a quick bot response
    setTimeout(() => {
      setMessages(prev => [...prev, { text: "A support agent will be with you shortly! 🐾", sender: "bot" }]);
    }, 1000);
  };

  return (
    <div style={styles.chatWrapper}>
      {isOpen && (
        <div style={styles.chatWindow}>
          <div style={styles.chatHeader}>
            <span>PetCare Support</span>
            <button onClick={() => setIsOpen(false)} style={styles.closeBtn}>×</button>
          </div>
          <div style={styles.messageArea}>
            {messages.map((msg, i) => (
              <div key={i} style={{
                ...styles.bubble, 
                alignSelf: msg.sender === "user" ? "flex-end" : "flex-start",
                background: msg.sender === "user" ? "#4facfe" : "#f1f0f0",
                color: msg.sender === "user" ? "#fff" : "#333"
              }}>
                {msg.text}
              </div>
            ))}
          </div>
          <form onSubmit={sendMessage} style={styles.inputArea}>
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..." 
              style={styles.chatInput} 
            />
          </form>
        </div>
      )}
      <button style={styles.launcher} onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? "↓" : "💬"}
      </button>
    </div>
  );
}

const styles = {
  chatWrapper: { position: "fixed", bottom: "30px", right: "30px", zIndex: 9999, fontFamily: "sans-serif" },
  launcher: { width: "60px", height: "60px", borderRadius: "50%", background: "#4facfe", color: "#fff", border: "none", fontSize: "24px", cursor: "pointer", boxShadow: "0 10px 25px rgba(79,172,254,0.4)" },
  chatWindow: { width: "320px", height: "450px", background: "#fff", borderRadius: "20px", boxShadow: "0 15px 50px rgba(0,0,0,0.2)", marginBottom: "20px", display: "flex", flexDirection: "column", overflow: "hidden" },
  chatHeader: { background: "#4facfe", padding: "15px", color: "#fff", display: "flex", justifyContent: "space-between", fontWeight: "bold" },
  closeBtn: { background: "none", border: "none", color: "#fff", fontSize: "20px", cursor: "pointer" },
  messageArea: { flex: 1, padding: "15px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "10px" },
  bubble: { padding: "10px 15px", borderRadius: "15px", maxWidth: "80%", fontSize: "14px" },
  inputArea: { padding: "15px", borderTop: "1px solid #eee" },
  chatInput: { width: "100%", padding: "10px", borderRadius: "20px", border: "1px solid #ddd", outline: "none" }
};

export default LiveChat;
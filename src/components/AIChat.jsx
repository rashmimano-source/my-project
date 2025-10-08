// src/components/AIChatFloating.jsx
import React, { useState } from "react";

function AIChatFloating({ tasks, completedTasks }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(["🤖 Hello! I'm your Task AI."]);

  const sendMessage = (msg) => {
    if (!msg) return;
    const taskSummary = `You have ${tasks.length} pending tasks and ${completedTasks.length} completed tasks.`;
    setMessages([...messages, `🧑 You: ${msg}`, `🤖 AI: ${taskSummary}`]);
  };

  const startVoiceInput = () => {
    if (!("webkitSpeechRecognition" in window)) {
      alert("Voice input not supported in this browser!");
      return;
    }
    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = "en-US";
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      sendMessage(transcript);
    };
    recognition.start();
  };

  return (
    <div style={{ position: "fixed", bottom: "20px", right: "20px", zIndex: 1000 }}>
      {/* Floating AI button */}
      {!open && (
        <div
          onClick={() => setOpen(true)}
          style={{
            width: "60px",
            height: "60px",
            background: "#ffe0b2",
            borderRadius: "50%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            cursor: "pointer",
            fontSize: "2rem",
            boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
          }}
        >
          🤖
        </div>
      )}

      {/* Chat popup */}
      {open && (
        <div
          style={{
            width: "280px",
            height: "360px",
            background: "#fff8e1",
            border: "2px solid #ffb74d",
            borderRadius: "12px",
            padding: "10px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
            <span style={{ fontWeight: "bold" }}>AI Chat 🤖</span>
            <button
              onClick={() => setOpen(false)}
              style={{
                background: "#ff8080",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                color: "white",
                padding: "0 6px",
              }}
            >
              X
            </button>
          </div>

          <div style={{ flex: 1, overflowY: "auto", marginBottom: "5px" }}>
            {messages.map((m, i) => (
              <div key={i} style={{ margin: "2px 0" }}>{m}</div>
            ))}
          </div>

          <input
            type="text"
            placeholder="Type a message..."
            style={{ width: "100%", padding: "5px", borderRadius: "6px", marginBottom: "5px" }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage(e.target.value);
                e.target.value = "";
              }
            }}
          />
          <button
            onClick={startVoiceInput}
            style={{
              width: "100%",
              padding: "5px",
              background: "#4caf50",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            🎤 Voice Input
          </button>
        </div>
      )}
    </div>
  );
}

export default AIChatFloating;









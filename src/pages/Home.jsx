import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #fbc2eb, #a6c1ee)", // soft gradient
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "20px",
      }}
    >
      <h2 style={{ fontSize: "36px", marginBottom: "16px" }}>
        ✏️ Welcome to Task Tracker
      </h2>
      <p style={{ fontSize: "18px", marginBottom: "30px" }}>
        Organize your Work 💼, Study 📚, and Personal 🏠 tasks easily!
      </p>
      <Link to="/tasks">
        <button
          style={{
            padding: "12px 24px",
            fontSize: "16px",
            fontWeight: "bold",
            borderRadius: "8px",
            border: "none",
            background: "#ff80ab",
            color: "white",
            cursor: "pointer",
            transition: "background 0.3s",
          }}
          onMouseOver={(e) => (e.target.style.background = "#ff4d6d")}
          onMouseOut={(e) => (e.target.style.background = "#ff80ab")}
        >
          🚀 Start Tracking
        </button>
      </Link>
    </div>
  );
}

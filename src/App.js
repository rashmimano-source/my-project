import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import TaskPage from "./pages/TaskPage";

function App() {
  return (
    <BrowserRouter>
      <div>
        <nav className="nav" style={{padding: "10px 20px", background: "#fff", boxShadow: "0 2px 5px rgba(0,0,0,0.1)"}}>
          <h1 style={{display: "inline-block", marginRight: "20px"}}>🌸 Task Tracker</h1>
          <div style={{display: "inline-block"}}>
            <Link to="/" style={{marginRight: "10px"}}>Home</Link>
            <Link to="/tasks">Tasks</Link>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tasks" element={<TaskPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

import React, { useState } from "react";

function TaskPage() {
  const [tasks, setTasks] = useState([]);
  const [taskText, setTaskText] = useState("");
  const [filter, setFilter] = useState("all");

  const addTask = () => {
    if (taskText.trim() === "") return;
    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setTaskText("");
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  const buttonStyle = {
    margin: "0 5px",
    padding: "8px 15px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "all 0.2s ease-in-out",
    fontSize: "1rem",
  };

  return (
    <div
      style={{
        background: "linear-gradient(to right, #f9e0ff, #e0f7ff)",
        minHeight: "100vh",
        padding: "30px",
        textAlign: "center",
      }}
    >
      <h2 style={{ fontSize: "2rem", marginBottom: "20px" }}>✏️ My Task Tracker</h2>

      <div>
        <input
          type="text"
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
          placeholder="📝 Enter your task..."
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #aaa",
            width: "60%",
          }}
        />
        <button
          onClick={addTask}
          style={{
            marginLeft: "10px",
            padding: "10px 20px",
            border: "none",
            borderRadius: "8px",
            background: "#ff90b3",
            color: "white",
            cursor: "pointer",
            transition: "all 0.2s ease-in-out",
          }}
          onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
          onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
        >
          ➕ Add Task
        </button>
      </div>

      <div style={{ marginTop: "20px" }}>
        <button
          onClick={() => setFilter("all")}
          style={{
            ...buttonStyle,
            background: filter === "all" ? "#b39ddb" : "#e1bee7",
          }}
          onMouseOver={(e) => {
            e.target.style.background = "#9575cd";
            e.target.style.transform = "scale(1.1)";
          }}
          onMouseOut={(e) => {
            e.target.style.background =
              filter === "all" ? "#b39ddb" : "#e1bee7";
            e.target.style.transform = "scale(1)";
          }}
        >
          🌼 All
        </button>

        <button
          onClick={() => setFilter("completed")}
          style={{
            ...buttonStyle,
            background: filter === "completed" ? "#a5d6a7" : "#c8e6c9",
          }}
          onMouseOver={(e) => {
            e.target.style.background = "#81c784";
            e.target.style.transform = "scale(1.1)";
          }}
          onMouseOut={(e) => {
            e.target.style.background =
              filter === "completed" ? "#a5d6a7" : "#c8e6c9";
            e.target.style.transform = "scale(1)";
          }}
        >
          ✅ Completed
        </button>

        <button
          onClick={() => setFilter("pending")}
          style={{
            ...buttonStyle,
            background: filter === "pending" ? "#fff59d" : "#fff9c4",
          }}
          onMouseOver={(e) => {
            e.target.style.background = "#fff176";
            e.target.style.transform = "scale(1.1)";
          }}
          onMouseOut={(e) => {
            e.target.style.background =
              filter === "pending" ? "#fff59d" : "#fff9c4";
            e.target.style.transform = "scale(1)";
          }}
        >
          ⏳ Pending
        </button>
      </div>

      <ul style={{ listStyle: "none", padding: 0, marginTop: "30px" }}>
        {filteredTasks.map((task) => (
          <li
            key={task.id}
            style={{
              background: "#fff",
              padding: "10px 15px",
              margin: "10px auto",
              borderRadius: "10px",
              width: "60%",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
              textDecoration: task.completed ? "line-through" : "none",
            }}
          >
            <span>{task.text}</span>
            <div>
              <button
                onClick={() => toggleComplete(task.id)}
                style={{
                  marginRight: "10px",
                  background: task.completed ? "#8efc8e" : "#ffec8b",
                  border: "none",
                  padding: "5px 10px",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                {task.completed ? "✅ Done" : "⏳ Mark Done"}
              </button>
              <button
                onClick={() => deleteTask(task.id)}
                style={{
                  background: "#ff8080",
                  border: "none",
                  padding: "5px 10px",
                  borderRadius: "8px",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                ❌ Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskPage;

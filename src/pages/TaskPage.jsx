import React, { useState, useEffect } from "react";
import AIChat from "../components/AIChat";

function TaskPage() {
  const [tasks, setTasks] = useState([]);
  const [completedTasks, setCompletedTasks] = useState([]);
  const [taskText, setTaskText] = useState("");
  const [dueDateInput, setDueDateInput] = useState("");
  const [filter, setFilter] = useState("all");

  // Browser notifications
  useEffect(() => {
    if ("Notification" in window && Notification.permission !== "granted") {
      Notification.requestPermission();
    }

    const interval = setInterval(() => {
      const now = new Date();
      tasks.forEach((task) => {
        if (!task.completed && task.dueDate) {
          const due = new Date(task.dueDate);
          const diff = due - now;
          if (diff > 0 && diff < 2 * 60 * 1000) {
            new Notification("⏰ Task Reminder!", {
              body: `${task.text} is due now!`,
            });
          }
        }
      });
    }, 60000);

    return () => clearInterval(interval);
  }, [tasks]);

  const addTask = () => {
    if (!taskText.trim()) return;
    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
      dueDate: dueDateInput,
    };
    setTasks([...tasks, newTask]);
    setTaskText("");
    setDueDateInput("");
  };

  const toggleComplete = (id) => {
    const completedTask = tasks.find((task) => task.id === id);
    if (completedTask) {
      completedTask.completed = true;
      setCompletedTasks([...completedTasks, completedTask]);
      setTasks(tasks.filter((task) => task.id !== id));
    }
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  // Priority badge
  const getPriority = (task) => {
    if (!task.dueDate) return null;
    const diff = new Date(task.dueDate) - new Date();
    if (diff < 2 * 3600 * 1000) return "🔥 High";
    if (diff < 24 * 3600 * 1000) return "⚡ Medium";
    return "✅ Normal";
  };

  // Smart summarys
  const generateSmartSuggestion = () => {
    if (tasks.length === 0 && completedTasks.length === 0)
      return "✨ Add your first task to get started!";
    if (tasks.length > 0 && completedTasks.length === 0)
      return "⚡ Keep pushing, some tasks are pending!";
    if (completedTasks.length > 0)
      return `🎉 You completed ${completedTasks.length} tasks today, ${tasks.length} pending!`;
  };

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
          style={{ padding: "10px", borderRadius: "8px", border: "1px solid #aaa", width: "40%" }}
        />
        <input
          type="datetime-local"
          value={dueDateInput}
          onChange={(e) => setDueDateInput(e.target.value)}
          style={{ marginLeft: "10px", padding: "10px", borderRadius: "8px", border: "1px solid #aaa" }}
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
          style={{ ...buttonStyle, background: filter === "all" ? "#b39ddb" : "#e1bee7" }}
        >
          🌼 All
        </button>
        <button
          onClick={() => setFilter("pending")}
          style={{ ...buttonStyle, background: filter === "pending" ? "#fff59d" : "#fff9c4" }}
        >
          ⏳ Pending
        </button>
        <button
          onClick={() => setFilter("completed")}
          style={{ ...buttonStyle, background: filter === "completed" ? "#a5d6a7" : "#c8e6c9" }}
        >
          ✅ Completed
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
            <span>
              {task.text}
              {task.dueDate && (
                <span style={{ fontSize: "0.8rem", color: "#777" }}>
                  {" "}
                  (Due: {new Date(task.dueDate).toLocaleString()})
                </span>
              )}
              {getPriority(task) && (
                <span style={{ marginLeft: "10px", color: "red", fontWeight: "bold" }}>
                  {getPriority(task)}
                </span>
              )}
            </span>

            <div>
              <button
                onClick={() => toggleComplete(task.id)}
                style={{
                  marginRight: "10px",
                  background: "#ffec8b",
                  border: "none",
                  padding: "5px 10px",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                ⏳ Mark Done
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

      <div style={{ marginTop: "20px", fontWeight: "bold", color: "#555" }}>
        {generateSmartSuggestion()}
      </div>

      <AIChat tasks={tasks} completedTasks={completedTasks} />
    </div>
  );
}

export default TaskPage;


import React from "react";

export default function TaskItem({ task, toggleTask, deleteTask }) {
  return (
    <li style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "10px",
      background: "#fff",
      marginBottom: "10px",
      borderRadius: "5px",
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
    }}>
      <span
        onClick={() => toggleTask(task.id)}
        style={{textDecoration: task.completed ? "line-through" : "none", cursor: "pointer"}}
      >
        {task.name} ({task.category})
      </span>
      <button onClick={() => deleteTask(task.id)} style={{color: "red"}}>❌</button>
    </li>
  );
}


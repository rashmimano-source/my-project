import React, { useState } from "react";

export default function TaskForm({ addTask }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Work 💼");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    addTask(name, category);
    setName("");
  };

  return (
    <form onSubmit={handleSubmit} style={{display: "flex", gap: "10px", marginTop: "10px"}}>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Enter task..."
        style={{flex: 1, padding: "5px"}}
      />
      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option>Work 💼</option>
        <option>Study 📚</option>
        <option>Personal 🏠</option>
      </select>
      <button>Add</button>
    </form>
  );
}

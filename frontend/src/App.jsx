import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [health, setHealth] = useState("checking...");

  async function loadTasks() {
    try {
      const response = await fetch("/api/tasks");
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error("Failed to load tasks:", error);
    }
  }

  async function checkHealth() {
    try {
      const response = await fetch("/api/health");
      const data = await response.json();
      setHealth(`${data.status} - database ${data.database}`);
    } catch (error) {
      setHealth("API unreachable");
    }
  }

  async function addTask(event) {
    event.preventDefault();

    if (!title.trim()) return;

    await fetch("/api/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ title })
    });

    setTitle("");
    loadTasks();
  }

  async function deleteTask(id) {
    await fetch(`/api/tasks/${id}`, {
      method: "DELETE"
    });

    loadTasks();
  }

  useEffect(() => {
    checkHealth();
    loadTasks();
  }, []);

  return (
    <main className="page">
      <section className="card">
        <p className="eyebrow">Cloud Full-Stack Deployment</p>

        <h1>CloudTask Manager</h1>

        <p className="subtitle">
          React + Node.js + PostgreSQL + Docker + Nginx + CI/CD + Monitoring
        </p>

        <div className="status">
          API Status: <strong>{health}</strong>
        </div>

        <form onSubmit={addTask} className="form">
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Add deployment task..."
          />
          <button type="submit">Add Task</button>
        </form>

        <ul className="tasks">
          {tasks.length === 0 ? (
            <li className="empty">No tasks yet. Add your first task.</li>
          ) : (
            tasks.map((task) => (
              <li key={task.id}>
                <span>{task.title}</span>
                <button onClick={() => deleteTask(task.id)}>Delete</button>
              </li>
            ))
          )}
        </ul>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);

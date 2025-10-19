import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const navigate = useNavigate();

  const API_BASE = "https://task-server-cb3s.onrender.com/api";

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [projectRes, taskRes] = await Promise.all([
        axios.get(`${API_BASE}/projects`),
        axios.get(`${API_BASE}/tasks`),
      ]);
      setProjects(projectRes.data);
      setTasks(taskRes.data);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    }
  };

  const deleteProject = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;
    try {
      await axios.delete(`${API_BASE}/projects/${id}`);
      setProjects(projects.filter((p) => p._id !== id));
    } catch (error) {
      console.error("Error deleting project:", error);
    }
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await axios.delete(`${API_BASE}/tasks/${id}`);
      setTasks(tasks.filter((t) => t._id !== id));
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>📊 Project Dashboard</h2>

      <div style={styles.buttonRow}>
        <button onClick={() => navigate("/createproject")} style={styles.btnPrimary}>
          ➕ Create Project
        </button>
        <button onClick={() => navigate("/createtask")} style={styles.btnSecondary}>
          📝 Create Task
        </button>
      </div>

      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>📁 Projects</h3>
        <div style={styles.grid}>
          {projects.length === 0 ? (
            <p style={styles.empty}>No projects found.</p>
          ) : (
            projects.map((project) => (
              <div key={project._id} style={styles.card}>
                <div style={styles.cardHeader}>
                  <h4 style={styles.cardTitle}>📌 {project.title}</h4>
                  <span style={styles.badge}>Project</span>
                </div>
                <p style={styles.desc}>{project.description}</p>
                <p><strong>Deadline:</strong> {new Date(project.deadline).toLocaleDateString()}</p>

                <div style={styles.cardActions}>
                  <button
                    style={styles.editBtn}
                    onClick={() => navigate(`/editproject/${project._id}`)}
                  >
                    ✏️ Edit
                  </button>
                  <button
                    style={styles.deleteBtn}
                    onClick={() => deleteProject(project._id)}
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>✅ Tasks</h3>
        <div style={styles.grid}>
          {tasks.length === 0 ? (
            <p style={styles.empty}>No tasks found.</p>
          ) : (
            tasks.map((task) => (
              <div key={task._id} style={styles.taskCard}>
                <div style={styles.cardHeader}>
                  <h4 style={styles.cardTitle}>📝 {task.title}</h4>
                  <span style={styles.badgeTask}>{task.status}</span>
                </div>
                <p style={styles.desc}>{task.description}</p>
                <p><strong>Deadline:</strong> {new Date(task.deadline).toLocaleDateString()}</p>
                <p><strong>Assigned To:</strong> {task.assignedTo}</p>

                <div style={styles.cardActions}>
                  <button
                    style={styles.editBtn}
                    onClick={() => navigate(`/edittask/${task._id}`)}
                  >
                    ✏️ Edit
                  </button>
                  <button
                    style={styles.deleteBtn}
                    onClick={() => deleteTask(task._id)}
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "50px 25px",
    fontFamily: "'Poppins', sans-serif",
    maxWidth: "1300px",
    margin: "auto",
    backgroundColor: "#f9fbfd",
    minHeight: "100vh",
  },
  title: {
    fontSize: "36px",
    marginBottom: "35px",
    textAlign: "center",
    color: "#1e293b",
    letterSpacing: "0.5px",
  },
  buttonRow: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginBottom: "50px",
  },
  btnPrimary: {
    padding: "12px 26px",
    background: "linear-gradient(90deg, #4f46e5, #3b82f6)",
    color: "#fff",
    fontWeight: "600",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    boxShadow: "0 4px 15px rgba(59, 130, 246, 0.3)",
    transition: "0.3s",
  },
  btnSecondary: {
    padding: "12px 26px",
    background: "linear-gradient(90deg, #10b981, #3b82f6)",
    color: "#fff",
    fontWeight: "600",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    boxShadow: "0 4px 15px rgba(16, 185, 129, 0.3)",
    transition: "0.3s",
  },
  section: {
    marginBottom: "60px",
  },
  sectionTitle: {
    fontSize: "28px",
    marginBottom: "25px",
    color: "#374151",
    borderBottom: "2px solid #e5e7eb",
    paddingBottom: "10px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "24px",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "24px",
    borderRadius: "14px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
    transition: "all 0.3s ease",
    borderLeft: "6px solid #4f46e5",
  },
  taskCard: {
    backgroundColor: "#f0faff",
    padding: "24px",
    borderRadius: "14px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
    transition: "all 0.3s ease",
    borderLeft: "6px solid #10b981",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "12px",
  },
  cardTitle: {
    fontSize: "20px",
    color: "#4f46e5",
    fontWeight: "600",
  },
  badge: {
    backgroundColor: "#4f46e5",
    color: "#fff",
    padding: "4px 10px",
    borderRadius: "8px",
    fontSize: "12px",
    fontWeight: "600",
  },
  badgeTask: {
    backgroundColor: "#10b981",
    color: "#fff",
    padding: "4px 10px",
    borderRadius: "8px",
    fontSize: "12px",
    fontWeight: "600",
    textTransform: "uppercase",
  },
  desc: {
    color: "#4b5563",
    marginBottom: "12px",
    lineHeight: "1.5",
  },
  cardActions: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "15px",
  },
  editBtn: {
    backgroundColor: "#facc15",
    color: "#1f2937",
    border: "none",
    padding: "8px 18px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "0.3s",
  },
  deleteBtn: {
    backgroundColor: "#ef4444",
    color: "#fff",
    border: "none",
    padding: "8px 18px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "0.3s",
  },
  empty: {
    textAlign: "center",
    color: "#6b7280",
    fontStyle: "italic",
  },
};

export default Dashboard;

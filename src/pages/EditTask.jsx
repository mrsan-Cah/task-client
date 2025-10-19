import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const EditTask = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState({
    title: "",
    description: "",
    deadline: "",
    status: "",
    assignedTo: "",
  });

  const API_BASE = "https://task-server-cb3s.onrender.com/api";

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const res = await axios.get(`${API_BASE}/tasks/${id}`);
        setTask({
          title: res.data.title,
          description: res.data.description,
          deadline: new Date(res.data.deadline).toISOString().split("T")[0],
          status: res.data.status,
          assignedTo: res.data.assignedTo,
        });
      } catch (error) {
        console.error("Error fetching task:", error);
      }
    };
    fetchTask();
  }, [id]);

  const handleChange = (e) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${API_BASE}/tasks/${id}`, task);
      navigate("/dashboard");
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>✏️ Edit Task</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          name="title"
          placeholder="Task Title"
          value={task.title}
          onChange={handleChange}
          style={styles.input}
          required
        />
        <textarea
          name="description"
          placeholder="Task Description"
          value={task.description}
          onChange={handleChange}
          style={styles.textarea}
          required
        />
        <input
          type="date"
          name="deadline"
          value={task.deadline}
          onChange={handleChange}
          style={styles.input}
          required
        />
        <input
          type="text"
          name="status"
          placeholder="Status (Pending/In Progress/Done)"
          value={task.status}
          onChange={handleChange}
          style={styles.input}
          required
        />
        <input
          type="text"
          name="assignedTo"
          placeholder="Assigned To"
          value={task.assignedTo}
          onChange={handleChange}
          style={styles.input}
          required
        />
        <button type="submit" style={styles.btn}>
          Update Task
        </button>
      </form>
    </div>
  );
};

const styles = {
  container: { padding: "40px", maxWidth: "600px", margin: "auto" },
  title: { textAlign: "center", marginBottom: "30px", color: "#1e293b" },
  form: { display: "flex", flexDirection: "column", gap: "15px" },
  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "16px",
  },
  textarea: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "16px",
    resize: "vertical",
    minHeight: "100px",
  },
  btn: {
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    backgroundColor: "#10b981",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
  },
};

export default EditTask;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const CreateProject = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    deadline: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const API_BASE = "https://task-server-cb3s.onrender.com/api";

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.deadline) {
      setError("Title and deadline are required.");
      return;
    }
    try {
      await axios.post(`${API_BASE}/projects`, form);
      navigate("/dashboard");
    } catch (err) {
      setError("Failed to create project.");
    }
  };

  return (
    <div style={styles.container}>
      <h2>Create New Project</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        {error && <p style={styles.error}>{error}</p>}

        <label style={styles.label}>Title*</label>
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <label style={styles.label}>Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          style={{ ...styles.input, height: "80px" }}
        />

        <label style={styles.label}>Deadline*</label>
        <input
          type="date"
          name="deadline"
          value={form.deadline}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <button type="submit" style={styles.button}>
          Create Project
        </button>
      </form>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "500px",
    margin: "30px auto",
    padding: "20px",
    backgroundColor: "#f4f6f8",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  label: {
    fontWeight: "600",
    fontSize: "14px",
    color: "#333",
  },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "16px",
    outline: "none",
    resize: "vertical",
  },
  button: {
    backgroundColor: "#007bff",
    color: "#fff",
    padding: "12px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    fontWeight: "600",
    transition: "background-color 0.3s ease",
  },
  error: {
    color: "red",
    fontWeight: "600",
  },
};

export default CreateProject;

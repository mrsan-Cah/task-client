import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const CreateTask = () => {
  const navigate = useNavigate();
  const { projectId } = useParams();

  const [form, setForm] = useState({
    title: '',
    description: '',
    deadline: '',
    assignedTo: '',
    progress: 0,
    projectId: projectId || '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Adjust the URL according to your backend
      await axios.post("https://task-server-cb3s.onrender.com/api/tasks", form);

      // Redirect to dashboard after success
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create task.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Create New Task</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <label style={styles.label}>
          Title
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </label>

        <label style={styles.label}>
          Description
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            required
            rows="4"
            style={styles.textarea}
          />
        </label>

        <label style={styles.label}>
          Deadline
          <input
            type="date"
            name="deadline"
            value={form.deadline}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </label>

        <label style={styles.label}>
          Assigned To
          <input
            type="text"
            name="assignedTo"
            value={form.assignedTo}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </label>

        <label style={styles.label}>
          Progress (%)
          <input
            type="number"
            name="progress"
            value={form.progress}
            onChange={handleChange}
            min="0"
            max="100"
            style={styles.input}
          />
        </label>

        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? 'Creating...' : 'Create Task'}
        </button>

        {error && <p style={styles.error}>{error}</p>}
      </form>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '600px',
    margin: '40px auto',
    backgroundColor: '#fff',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
  },
  heading: {
    fontSize: '28px',
    marginBottom: '25px',
    color: '#282c34',
    textAlign: 'center',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    marginBottom: '15px',
    fontWeight: '600',
    color: '#333',
    display: 'flex',
    flexDirection: 'column',
    fontSize: '16px',
  },
  input: {
    marginTop: '6px',
    padding: '10px',
    fontSize: '16px',
    borderRadius: '6px',
    border: '1.5px solid #ccc',
    outline: 'none',
    transition: 'border-color 0.3s',
  },
  textarea: {
    marginTop: '6px',
    padding: '10px',
    fontSize: '16px',
    borderRadius: '6px',
    border: '1.5px solid #ccc',
    outline: 'none',
    resize: 'vertical',
    transition: 'border-color 0.3s',
  },
  button: {
    marginTop: '20px',
    padding: '12px',
    backgroundColor: '#61dafb',
    border: 'none',
    borderRadius: '8px',
    fontWeight: '700',
    fontSize: '18px',
    cursor: 'pointer',
    color: '#000',
    transition: 'background-color 0.3s',
  },
  error: {
    marginTop: '15px',
    color: 'red',
    fontWeight: '600',
    textAlign: 'center',
  },
};

export default CreateTask;

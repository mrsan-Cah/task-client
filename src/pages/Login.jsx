import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { UserContext } from "../context/UserContext"; // adjust path as needed

const backgroundImages = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1470&q=80",
  "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=1470&q=80",
  "https://images.unsplash.com/photo-1468071174046-657d9d351a40?auto=format&fit=crop&w=1470&q=80",
];

const Login = () => {
  const { login } = useContext(UserContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [currentBgIndex, setCurrentBgIndex] = useState(0);
  const [btnHover, setBtnHover] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("https://task-server-cb3s.onrender.com/api/users/login", form);
      login(res.data.user);
      alert("Login successful!");
      navigate("/home");
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Login failed";
      alert(message);
    }
  };

  const styles = {
    background: {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      backgroundImage: `url(${backgroundImages[currentBgIndex]})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      filter: "brightness(0.6)",
      transition: "background-image 1s ease-in-out",
      zIndex: -1,
    },
    container: {
      position: "relative",
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },
    form: {
      backgroundColor: "rgba(255, 255, 255, 0.95)",
      borderRadius: "12px",
      padding: "30px 40px",
      boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
      maxWidth: "400px",
      width: "100%",
      color: "#333",
    },
    title: {
      marginBottom: "20px",
      fontSize: "1.8rem",
      textAlign: "center",
      color: "#0f4c5c",
    },
    label: {
      display: "block",
      marginBottom: "6px",
      fontWeight: "600",
      color: "#0f4c5c",
    },
    input: {
      width: "100%",
      padding: "10px",
      marginBottom: "18px",
      borderRadius: "6px",
      border: "1.5px solid #0f4c5c",
      fontSize: "1rem",
      outline: "none",
      transition: "border-color 0.3s ease",
    },
    button: {
      width: "100%",
      padding: "12px",
      borderRadius: "8px",
      border: "none",
      backgroundColor: "#0f4c5c",
      color: "white",
      fontSize: "1.1rem",
      cursor: "pointer",
      fontWeight: "700",
      transition: "background-color 0.3s ease",
    },
    buttonHover: {
      backgroundColor: "#12868f",
    },
    footerText: {
      textAlign: "center",
      marginTop: "15px",
      color: "#0f4c5c",
      fontSize: "0.95rem",
    },
    registerLink: {
      color: "#0f4c5c",
      fontWeight: "600",
      textDecoration: "underline",
      marginLeft: "5px",
    },
  };

  return (
    <>
      <div style={styles.background}></div>
      <div style={styles.container}>
        <form style={styles.form} onSubmit={handleSubmit}>
          <h2 style={styles.title}>Login</h2>

          <label style={styles.label} htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="your.email@example.com"
            style={styles.input}
            value={form.email}
            onChange={handleChange}
            required
          />

          <label style={styles.label} htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Enter password"
            style={styles.input}
            value={form.password}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            style={btnHover ? { ...styles.button, ...styles.buttonHover } : styles.button}
            onMouseEnter={() => setBtnHover(true)}
            onMouseLeave={() => setBtnHover(false)}
          >
            Login
          </button>

          <div style={styles.footerText}>
            Don't have an account?
            <Link to="/register" style={styles.registerLink}>Register here</Link>
          </div>
        </form>
      </div>
    </>
  );
};

export default Login;

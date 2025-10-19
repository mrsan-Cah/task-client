import React, { useState } from "react";
import { FaFacebook, FaTwitter, FaLinkedin, FaGithub } from "react-icons/fa";

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      alert(`Subscribed with: ${email}`);
      setEmail("");
    }
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        {/* Left Column: App Info */}
        <div style={styles.section}>
          <h3 style={styles.heading}>Project Manager</h3>
          <p style={styles.text}>
            A modern tool to help you manage your team, tasks, and time effectively.
          </p>
        </div>

        {/* Right Column: Newsletter + Follow Us Side by Side */}
        <div style={styles.section}>
          <h4 style={styles.subHeading}>Stay Connected</h4>
          <div style={styles.subscribeFollowContainer}>
            <div style={styles.icons}>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" style={styles.icon}><FaFacebook /></a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" style={styles.icon}><FaTwitter /></a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" style={styles.icon}><FaLinkedin /></a>
              <a href="https://github.com" target="_blank" rel="noreferrer" style={styles.icon}><FaGithub /></a>
            </div>

            <form onSubmit={handleSubscribe} style={styles.newsletterForm}>
              <input
                type="email"
                placeholder="Your email"
                style={styles.newsletterInput}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" style={styles.subscribeButton}>Subscribe</button>
            </form>
          </div>
        </div>
      </div>

      <p style={styles.copy}>&copy; {new Date().getFullYear()} Project Manager. All rights reserved.</p>
    </footer>
  );
};

const styles = {
  footer: {
    background: "linear-gradient(90deg, #0f4c5c, #187e88)",
    color: "#fff",
    padding: "30px 20px 15px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  container: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: "30px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  section: {
    flex: "1 1 280px",
    minWidth: "260px",
  },
  heading: {
    fontSize: "1.8rem",
    marginBottom: "8px",
    color: "#a7e3d0",
  },
  subHeading: {
    fontSize: "1.2rem",
    marginBottom: "10px",
    borderBottom: "1px solid #fff",
    display: "inline-block",
  },
  text: {
    fontSize: "0.95rem",
    lineHeight: "1.5",
  },
  subscribeFollowContainer: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    flexWrap: "wrap",
  },
  icons: {
    display: "flex",
    gap: "14px",
    fontSize: "1.4rem",
  },
  icon: {
    color: "#fff",
    transition: "color 0.3s",
  },
  newsletterForm: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
  },
  newsletterInput: {
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "0.95rem",
    outline: "none",
    minWidth: "180px",
  },
  subscribeButton: {
    padding: "8px 14px",
    backgroundColor: "#66c0ba",
    color: "#0f4c5c",
    border: "none",
    borderRadius: "6px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background-color 0.3s",
  },
  copy: {
    textAlign: "center",
    marginTop: "30px",
    fontSize: "0.9rem",
    color: "#ddd",
  },
};

export default Footer;

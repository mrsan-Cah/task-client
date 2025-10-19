import React, { useState } from 'react';

const Home = () => {
  const [feedback, setFeedback] = useState({
    name: '',
    phone: '',
    message: ''
  });

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    const msg = `Hello, here's my feedback:%0AName: ${feedback.name}%0AWhatsApp: ${feedback.phone}%0AMessage: ${feedback.message}`;
    window.open(`https://wa.me/919361663265?text=${msg}`, '_blank');
    setFeedback({ name: '', phone: '', message: '' });
  };

  return (
    <div style={styles.container}>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroOverlay}>
          <h1 style={styles.title}>📋 Task Manager</h1>
          <p style={styles.subtitle}>
            Manage your tasks, collaborate with your team, and stay productive — all in one place.
          </p>
          <a href="/dashboard" style={styles.button}>🚀 Go the Dashboard Page...</a>
        </div>
      </section>

      {/* Let's Connect Section */}
      <section style={styles.connectSection}>
        <h2 style={styles.sectionTitle}>🤝 Let’s Connect</h2>
        <div style={styles.connectContainer}>
          {/* Contact Us */}
          <div style={styles.contactBox}>
            <h3 style={styles.subTitle}>📞 Contact Us</h3>
            <p><strong>Email:</strong> santhanaezhilanp@gmail.com</p>
            <p><strong>Phone:</strong> +91-9361663265</p>
            <p><strong>Address:</strong> No.41, Project Lane, Productivity City</p>
          </div>

          {/* Share Your Feedback */}
          <div style={styles.feedbackBox}>
            <h3 style={styles.subTitle}>💬 Share Your Feedback</h3>
            <form onSubmit={handleFeedbackSubmit} style={styles.feedbackForm}>
              <input
                type="text"
                placeholder="Your Name"
                required
                value={feedback.name}
                onChange={(e) => setFeedback({ ...feedback, name: e.target.value })}
                style={styles.input}
              />
              <input
                type="tel"
                placeholder="Your WhatsApp Number"
                required
                value={feedback.phone}
                onChange={(e) => setFeedback({ ...feedback, phone: e.target.value })}
                style={styles.input}
              />
              <textarea
                placeholder="Your Message"
                required
                value={feedback.message}
                onChange={(e) => setFeedback({ ...feedback, message: e.target.value })}
                style={styles.textarea}
              />
              <button type="submit" style={styles.submitButton}>📤 Send to WhatsApp</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

const styles = {
  container: {
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#ffffff',
    minHeight: '100vh',
    paddingBottom: '50px',
  },
  hero: {
    backgroundImage: 'url("https://images.unsplash.com/photo-1556761175-4b46a572b786")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    padding: '100px 20px',
    color: '#fff',
    position: 'relative',
    textAlign: 'center',
  },
  heroOverlay: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: '60px 20px',
    borderRadius: '12px',
    maxWidth: '800px',
    margin: '0 auto',
  },
  title: {
    fontSize: '48px',
    fontWeight: 'bold',
    marginBottom: '20px',
  },
  subtitle: {
    fontSize: '20px',
    maxWidth: '600px',
    margin: '0 auto 30px',
  },
  button: {
    backgroundColor: '#fff',
    color: '#2575fc',
    padding: '12px 24px',
    fontSize: '18px',
    fontWeight: 'bold',
    borderRadius: '8px',
    textDecoration: 'none',
    display: 'inline-block',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  },
  connectSection: {
    padding: '50px 20px',
    backgroundColor: '#f8f9fa',
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: '28px',
    fontWeight: '700',
    marginBottom: '40px',
    color: '#333',
  },
  connectContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '40px',
  },
  contactBox: {
    flex: '1 1 300px',
    backgroundColor: '#f4f6f8',
    padding: '20px',
    borderRadius: '10px',
    textAlign: 'left',
    boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
  },
  feedbackBox: {
    flex: '1 1 300px',
    backgroundColor: '#ffffff',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
  },
  subTitle: {
    fontSize: '20px',
    fontWeight: '600',
    marginBottom: '15px',
    color: '#444',
  },
  input: {
    width: '100%',
    padding: '10px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    marginBottom: '15px',
    fontSize: '16px',
  },
  textarea: {
    width: '100%',
    padding: '10px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    height: '100px',
    marginBottom: '15px',
    fontSize: '16px',
  },
  submitButton: {
    backgroundColor: '#25D366',
    color: 'white',
    padding: '12px 20px',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    cursor: 'pointer',
    fontWeight: '600',
  },
};

export default Home;

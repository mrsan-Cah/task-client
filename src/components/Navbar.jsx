import React, { useContext, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import { MdDashboard, MdHome, MdLogout, MdMenu, MdClose } from "react-icons/md";

const Navbar = () => {
  const { user, logout } = useContext(UserContext);
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [hoveredLink, setHoveredLink] = useState(null);
  const [logoutHover, setLogoutHover] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Resize listener
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const styles = {
    nav: {
      backgroundColor: "#0f4c5c",
      color: "#a7e3d0",
      padding: "12px 24px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      position: "sticky",
      top: 0,
      zIndex: 1000,
      boxShadow: "0 2px 6px rgba(0,0,0,0.25)",
    },
    logo: {
      fontSize: "1.6rem",
      fontWeight: "700",
      color: "#a7e3d0",
      textDecoration: "none",
    },
    menu: {
      display: "flex",
      gap: "20px",
      alignItems: "center",
    },
    link: {
      color: "#a7e3d0",
      textDecoration: "none",
      fontWeight: "600",
      fontSize: "1rem",
      padding: "6px 10px",
      borderRadius: "6px",
      transition: "background-color 0.3s ease",
      cursor: "pointer",
      userSelect: "none",
      display: "flex",
      alignItems: "center",
      gap: "6px",
    },
    linkHover: {
      backgroundColor: "#66c0ba",
      color: "#0f4c5c",
    },
    username: {
      color: "#a7e3d0",
      fontWeight: "700",
      marginRight: "10px",
      fontSize: "1rem",
    },
    logoutBtn: {
      backgroundColor: "#e63946",
      color: "#fff",
      border: "none",
      padding: "6px 14px",
      fontWeight: "700",
      borderRadius: "6px",
      cursor: "pointer",
      transition: "background-color 0.3s ease",
      userSelect: "none",
      display: "flex",
      alignItems: "center",
      gap: "6px",
      fontSize: "1rem",
    },
    logoutBtnHover: {
      backgroundColor: "#b12a34",
    },
    hamburgerBtn: {
      display: "flex",
      background: "transparent",
      border: "none",
      color: "#a7e3d0",
      fontSize: "1.8rem",
      cursor: "pointer",
      zIndex: 1100,
    },
    mobileMenu: {
      display: "flex",
      flexDirection: "column",
      position: "absolute",
      top: "60px",
      right: "24px",
      backgroundColor: "#0f4c5c",
      borderRadius: "8px",
      padding: "10px 15px",
      boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
      gap: "10px",
      zIndex: 1050,
      minWidth: "160px",
    },
  };

  const links = user
    ? [
        { to: "/home", label: "Home", icon: <MdHome /> },
        { to: "/dashboard", label: "Dashboard", icon: <MdDashboard /> },
      ]
    : [
        { to: "/login", label: "Login" },
        { to: "/register", label: "Register" },
      ];

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logo}>
        ProjectManager
      </Link>

      {/* Mobile Hamburger Icon */}
      {isMobile && (
        <button onClick={() => setMenuOpen(!menuOpen)} style={styles.hamburgerBtn}>
          {menuOpen ? <MdClose /> : <MdMenu />}
        </button>
      )}

      {/* Mobile Dropdown Menu */}
      {isMobile && menuOpen && (
        <div style={styles.mobileMenu}>
          {user && (
            <div style={{ color: "#a7e3d0", fontWeight: "700", textAlign: "center" }}>
              👋 Hi, {user.username}
            </div>
          )}
          {links.map(({ to, label, icon }) => (
            <Link
              key={to}
              to={to}
              style={{
                ...styles.link,
                ...(hoveredLink === label ? styles.linkHover : {}),
              }}
              onClick={() => setMenuOpen(false)}
              onMouseEnter={() => setHoveredLink(label)}
              onMouseLeave={() => setHoveredLink(null)}
            >
              {icon}
              {label}
            </Link>
          ))}
          {user && (
            <button
              style={
                logoutHover
                  ? { ...styles.logoutBtn, ...styles.logoutBtnHover }
                  : styles.logoutBtn
              }
              onClick={() => {
                handleLogout();
                setMenuOpen(false);
              }}
              onMouseEnter={() => setLogoutHover(true)}
              onMouseLeave={() => setLogoutHover(false)}
            >
              <MdLogout />
              Logout
            </button>
          )}
        </div>
      )}

      {/* Desktop Menu */}
      {!isMobile && (
        <div style={styles.menu}>
          {user && <span style={styles.username}>👋 Hi, {user.username}</span>}
          {links.map(({ to, label, icon }) => (
            <Link
              key={to}
              to={to}
              style={{
                ...styles.link,
                ...(hoveredLink === label ? styles.linkHover : {}),
              }}
              onMouseEnter={() => setHoveredLink(label)}
              onMouseLeave={() => setHoveredLink(null)}
            >
              {icon}
              {label}
            </Link>
          ))}
          {user && (
            <button
              style={
                logoutHover
                  ? { ...styles.logoutBtn, ...styles.logoutBtnHover }
                  : styles.logoutBtn
              }
              onClick={handleLogout}
              onMouseEnter={() => setLogoutHover(true)}
              onMouseLeave={() => setLogoutHover(false)}
            >
              <MdLogout />
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;

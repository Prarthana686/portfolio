import { useState } from "react";
import {
  RiMoonLine,
  RiSunLine,
  RiMenuLine,
  RiCloseLine,
} from "react-icons/ri";

const navItems = [
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Education",
  "Certificates",
  "Contact",
];

export default function Navbar({ theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header style={styles.header}>
      <div style={styles.logo}>P.</div>

      <nav style={styles.nav}>
        {navItems.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            style={styles.navLink}
            onMouseEnter={(e) => (e.target.style.color = "var(--accent)")}
            onMouseLeave={(e) => (e.target.style.color = "var(--muted)")}
          >
            {item}
          </a>
        ))}
      </nav>

      <div style={styles.right}>
        <button onClick={toggleTheme} style={styles.iconBtn}>
          {theme === "dark" ? (
            <RiSunLine size={20} />
          ) : (
            <RiMoonLine size={20} />
          )}
        </button>

        <a href="#contact" style={styles.hireBtn}>
          Hire Me
        </a>

        <button
          style={styles.iconBtn}
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <RiCloseLine size={22} /> : <RiMenuLine size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div style={styles.mobileMenu}>
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              style={styles.mobileLink}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

const styles = {
  header: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1.2rem 4rem",
    background: "rgba(10,10,10,0.85)",
    backdropFilter: "blur(10px)",
    borderBottom: "1px solid var(--border)",
  },

  logo: {
    fontSize: "1.8rem",
    fontWeight: "bold",
    color: "var(--accent)",
    letterSpacing: "2px",
  },

  nav: {
    display: "flex",
    alignItems: "center",
    gap: "1.6rem",
  },

  navLink: {
    color: "var(--muted)",
    fontSize: "0.78rem",
    letterSpacing: "1px",
    textTransform: "uppercase",
    transition: "color 0.3s",
    cursor: "pointer",
    whiteSpace: "nowrap",
  },

  right: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
  },

  iconBtn: {
    background: "none",
    border: "none",
    color: "var(--text)",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    padding: "4px",
  },

  hireBtn: {
    padding: "0.7rem 1.6rem",
    background: "var(--accent)",
    color: "#fff",
    fontSize: "0.82rem",
    fontWeight: "bold",
    letterSpacing: "1px",
    textTransform: "uppercase",
    border: "1px solid var(--accent)",
    transition: "0.3s",
  },

  mobileMenu: {
    position: "absolute",
    top: "100%",
    left: 0,
    right: 0,
    background: "var(--bg2)",
    borderBottom: "1px solid var(--border)",
    display: "flex",
    flexDirection: "column",
    padding: "2rem",
    gap: "1.2rem",
  },

  mobileLink: {
    color: "var(--text)",
    fontSize: "1rem",
    letterSpacing: "1px",
    textTransform: "uppercase",
  },
};
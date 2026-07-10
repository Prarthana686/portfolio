import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section id="experience" style={styles.section}>
      <div style={styles.dotGrid}></div>

      <div style={styles.inner}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p style={styles.label}>04 — EXPERIENCE</p>

          <h2 style={styles.heading}>
            Where I've Worked
            <span style={styles.dot}>.</span>
          </h2>
        </motion.div>

        <motion.div
          style={styles.card}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          whileHover={{
            y: -6,
            boxShadow: "0 20px 40px rgba(168,85,247,0.15)",
          }}
        >
          <div style={styles.header}>
            <div>
              <h3 style={styles.role}>Web Development Intern</h3>

              <p style={styles.company}>
                Luisant Software Solutions
              </p>
            </div>

            <span style={styles.duration}>
              June 2026 – September 2026
            </span>
          </div>

          <div style={styles.line}></div>

          <ul style={styles.list}>
            <li>Developed responsive web applications.</li>
            <li>Worked with React, Node.js and MongoDB.</li>
            <li>Integrated frontend and backend APIs.</li>
            <li>Improved UI with modern animations.</li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

const styles = {
  section: {
  padding: "6rem 0",
  background: "var(--bg)",
  position: "relative",
  overflow: "hidden",
  borderTop: "1px solid var(--border)",
},

  dotGrid: {
    position: "absolute",
    inset: 0,
    backgroundImage:
      "radial-gradient(circle, rgba(168,85,247,0.25) 1px, transparent 1px)",
    backgroundSize: "28px 28px",
    zIndex: 0,
  },

  inner: {
    position: "relative",
    zIndex: 1,
    padding: "0 4rem",
  },

  label: {
    fontSize: "0.8rem",
    letterSpacing: "4px",
    textTransform: "uppercase",
    color: "var(--accent)",
    marginBottom: "0.5rem",
  },

  heading: {
    fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
    marginBottom: "3rem",
    fontFamily: "Georgia, serif",
    color: "var(--text)",
    fontWeight: "bold",
    lineHeight: 1,
  },

  dot: {
    color: "var(--accent)",
  },

  // ✅ Transparent card
  card: {
  border: "1px solid var(--border)",
  borderLeft: "3px solid var(--accent)",
  padding: "2rem",
  background: "transparent",
  backdropFilter: "none",
  transition: "0.3s ease",
},

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "1rem",
    flexWrap: "wrap",
  },

  role: {
    fontSize: "2rem",
    color: "var(--text)",
    marginBottom: "0.5rem",
  },

  company: {
    color: "var(--accent)",
    fontSize: "1.1rem",
    letterSpacing: "1px",
    marginTop: "0.3rem",
  },

  duration: {
    color: "var(--muted)",
    fontSize: "0.95rem",
    whiteSpace: "nowrap",
  },

  line: {
    width: "100%",
    height: "1px",
    background: "var(--border)",
    margin: "1.8rem 0",
  },

  list: {
    color: "var(--muted)",
    lineHeight: "2",
    paddingLeft: "1.2rem",
    fontSize: "1rem",
  },
};
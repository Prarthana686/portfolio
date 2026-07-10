import { motion } from "framer-motion";

export default function Education() {
  return (
    <section id="education" style={styles.section}>
      <div style={styles.dotGrid}></div>

      <div style={styles.inner}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p style={styles.label}>05 — EDUCATION</p>

          <h2 style={styles.heading}>
            My Education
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
              <h3 style={styles.degree}>
                Bachelor of Engineering
              </h3>

              <p style={styles.branch}>
                Computer Science and Engineering
              </p>

              <p style={styles.college}>
                SNS College of Engineering
              </p>
            </div>

            <span style={styles.year}>
              2024 – 2028
            </span>
          </div>

          <div style={styles.line}></div>

          <div style={styles.info}>
            <div>
              <p style={styles.infoTitle}>Current CGPA</p>
              <h3 style={styles.cgpa}>8.34</h3>
            </div>

            <div>
              <p style={styles.infoTitle}>Status</p>
              <h3 style={styles.status}>Pursuing</h3>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const styles = {
  section: {
  padding: "6rem 0",
  background: "var(--bg2)",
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

  card: {
    border: "1px solid var(--border)",
    borderLeft: "3px solid var(--accent)",
    padding: "2rem",
    background: "rgba(10,10,10,0.7)",
    backdropFilter: "blur(10px)",
    transition: "0.3s ease",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "1rem",
    flexWrap: "wrap",
  },

  degree: {
    fontSize: "2rem",
    color: "var(--text)",
    marginBottom: "0.5rem",
  },

  branch: {
    color: "var(--accent)",
    fontSize: "1.1rem",
    marginBottom: "0.6rem",
  },

  college: {
    color: "var(--muted)",
    fontSize: "1rem",
  },

  year: {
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

  info: {
    display: "flex",
    gap: "5rem",
    flexWrap: "wrap",
  },

  infoTitle: {
    color: "var(--muted)",
    fontSize: "0.85rem",
    marginBottom: "0.5rem",
    textTransform: "uppercase",
    letterSpacing: "2px",
  },

  cgpa: {
    color: "var(--accent)",
    fontSize: "2rem",
    fontWeight: "700",
  },

  status: {
    color: "var(--text)",
    fontSize: "1.4rem",
    fontWeight: "600",
  },
};
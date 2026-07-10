import { motion } from "framer-motion";

const certificates = [
  {
    title: "Programming in Python",
    organization: "ByteXL",
    description:
      "Successfully completed a certification in Python programming covering fundamentals, OOP concepts, functions, data structures, and problem solving.",
  },
  {
    title: "Digital Marketing",
    organization: "ByteXL",
    description:
      "Completed a certification in Digital Marketing covering SEO, social media marketing, content strategy, and online advertising.",
  },
];

export default function Certificates() {
  return (
    <section id="certificates" style={styles.section}>
      <div style={styles.dotGrid}></div>

      <div style={styles.inner}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p style={styles.label}>06 — CERTIFICATIONS</p>

          <h2 style={styles.heading}>
            Certifications
            <span style={styles.dot}>.</span>
          </h2>
        </motion.div>

        <div style={styles.grid}>
          {certificates.map((certificate, index) => (
            <motion.div
              key={certificate.title}
              style={styles.card}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
                boxShadow: "0 20px 40px rgba(168,85,247,0.15)",
              }}
            >
              <div style={styles.badge}>Certificate</div>

              <h3 style={styles.title}>{certificate.title}</h3>

              <p style={styles.organization}>
                {certificate.organization}
              </p>

              <div style={styles.line}></div>

              <p style={styles.description}>
                {certificate.description}
              </p>
            </motion.div>
          ))}
        </div>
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

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
    gap: "2rem",
  },

  card: {
    border: "1px solid var(--border)",
    borderLeft: "3px solid var(--accent)",
    padding: "2rem",
    background: "rgba(10,10,10,0.7)",
    backdropFilter: "blur(10px)",
    transition: "0.3s ease",
    cursor: "default",
  },

  badge: {
    display: "inline-block",
    border: "1px solid var(--accent)",
    color: "var(--accent)",
    padding: "0.25rem 0.8rem",
    fontSize: "0.75rem",
    textTransform: "uppercase",
    letterSpacing: "2px",
    marginBottom: "1.5rem",
  },

  title: {
    fontSize: "1.8rem",
    color: "var(--text)",
    marginBottom: "0.5rem",
  },

  organization: {
    color: "var(--accent)",
    fontSize: "1rem",
    letterSpacing: "1px",
  },

  line: {
    width: "100%",
    height: "1px",
    background: "var(--border)",
    margin: "1.5rem 0",
  },

  description: {
    color: "var(--muted)",
    lineHeight: "1.8",
    fontSize: "0.95rem",
  },
};
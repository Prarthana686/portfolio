import { motion } from "framer-motion";

const projects = [
  {
    title: "Portfolio Website",
    desc: "A responsive personal portfolio built from scratch with React and Framer Motion. Features dark/light mode and smooth animations.",
    tags: ["React", "CSS", "Framer Motion"],
  },
  {
    title: "Music Artist Fan Page",
    desc: "A creative responsive fan page with animations, modern design and immersive UI.",
    tags: ["HTML", "CSS", "JS"],
  },
  {
    title: "Spotify Clone",
    desc: "A frontend clone of Spotify with a music player UI, playlist view and responsive layout.",
    tags: ["React", "CSS"],
  },
  {
    title: "Fictional Brand Website",
    desc: "A bold landing page for a fictional brand with animations, hero section and modern typography.",
    tags: ["HTML", "CSS", "JS"],
  },
];

export default function Projects() {
  return (
    <section id="projects" style={styles.section}>
      <div style={styles.dotGrid} />

      <div style={styles.inner}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p style={styles.label}>03 — Projects</p>

          <h2 style={styles.h2}>
            Things I've built
            <span style={styles.dot}>.</span>
          </h2>
        </motion.div>

        <div style={styles.grid}>
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              style={styles.card}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.15 }}
              viewport={{ once: true }}
              whileHover={{
                y: -6,
                boxShadow: "0 20px 40px rgba(168,85,247,0.15)",
              }}
            >
              <div style={styles.tags}>
                {project.tags.map((tag) => (
                  <span key={tag} style={styles.tag}>
                    {tag}
                  </span>
                ))}
              </div>

              <h3 style={styles.cardTitle}>{project.title}</h3>

              <p style={styles.cardDesc}>{project.desc}</p>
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
    background: "var(--bg2)",
    position: "relative",
    overflow: "hidden",
    borderTop: "1px solid var(--border)",
    borderBottom: "1px solid var(--border)",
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

  h2: {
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
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "1.5rem",
  },

  card: {
    border: "1px solid var(--border)",
    borderLeft: "3px solid var(--accent)",
    padding: "2rem",
    background: "rgba(10,10,10,0.7)",
    backdropFilter: "blur(10px)",
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    transition: "all 0.3s",
    cursor: "default",
  },

  tags: {
    display: "flex",
    gap: "0.5rem",
    flexWrap: "wrap",
  },

  tag: {
    fontSize: "0.7rem",
    color: "var(--accent)",
    letterSpacing: "1px",
    textTransform: "uppercase",
    border: "1px solid var(--accent)",
    padding: "0.2rem 0.6rem",
  },

  cardTitle: {
    fontSize: "1.8rem",
    color: "var(--text)",
    fontWeight: "700",
  },

  cardDesc: {
    color: "var(--muted)",
    fontSize: "0.95rem",
    lineHeight: 1.8,
  },
};
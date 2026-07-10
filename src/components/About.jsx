import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id='about' style={styles.section}>
      <div style={styles.dotGrid} />
      <div style={styles.inner}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p style={styles.label}>01 — About</p>
          <h2 style={styles.h2}>Who I am<span style={styles.dot}>.</span></h2>
        </motion.div>
        <div style={styles.grid}>
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <p style={styles.p}>CSE student turning ideas into websites. I build responsive websites with clean code and bring a creative perspective to everything I work on — because I care about how every pixel lands.</p>
            <p style={styles.p}>Currently in my third year, focused on frontend development and always looking to build something that is both functional and beautiful.</p>
            <div style={styles.badge}>B.E. CSE · Third Year · 2024 – 2028</div>
          </motion.div>
          <motion.div
            style={styles.stats}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <div style={styles.stat}>
              <span style={styles.statNum}>3rd</span>
              <p style={styles.statLabel}>Year of CSE</p>
            </div>
            <div style={styles.stat}>
              <span style={styles.statNum}>5+</span>
              <p style={styles.statLabel}>Technologies</p>
            </div>
            <div style={styles.stat}>
              <span style={styles.statNum}>∞</span>
              <p style={styles.statLabel}>Things to learn</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

const styles = {
  section: {
    padding: '6rem 0',
    background: 'var(--bg2)',
    position: 'relative',
    overflow: 'hidden',
    borderTop: '1px solid var(--border)',
    borderBottom: '1px solid var(--border)',
  },
  dotGrid: {
    position: 'absolute',
    inset: 0,
    backgroundImage: 'radial-gradient(circle, rgba(168,85,247,0.25) 1px, transparent 1px)',
    backgroundSize: '28px 28px',
    zIndex: 0,
  },
  inner: {
    position: 'relative',
    zIndex: 1,
    padding: '0 4rem',
  },
  label: {
    fontSize: '0.8rem',
    letterSpacing: '4px',
    textTransform: 'uppercase',
    color: 'var(--accent)',
    marginBottom: '0.5rem',
  },
  h2: {
    fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
    marginBottom: '3rem',
    fontFamily: 'Georgia, serif',
    color: 'var(--text)',
    fontWeight: 'bold',
    lineHeight: 1,
  },
  dot: {
    color: 'var(--accent)',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2.5rem',
    alignItems: 'start',
  },
  p: {
    color: 'var(--muted)',
    fontSize: '1.05rem',
    lineHeight: 1.9,
    marginBottom: '1rem',
  },
  badge: {
    display: 'inline-block',
    marginTop: '1rem',
    padding: '0.5rem 1.2rem',
    border: '1px solid var(--accent)',
    color: 'var(--accent)',
    fontSize: '0.8rem',
    letterSpacing: '1px',
  },
  stats: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
  },
  stat: {
    borderLeft: '2px solid var(--accent)',
    paddingLeft: '1.5rem',
  },
  statNum: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    color: 'var(--accent)',
    display: 'block',
    lineHeight: 1,
  },
  statLabel: {
    color: 'var(--muted)',
    fontSize: '0.9rem',
    marginTop: '0.3rem',
  },
}
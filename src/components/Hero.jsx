import { motion } from 'framer-motion'
import RepulsionCanvas from './RepulsionCanvas'
import ThreeBackground from './ThreeBackground'

export default function Hero() {
  return (
    <section style={styles.section}>
      <motion.div
        style={styles.content}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <p style={styles.tag}>— frontend developer</p>
        <h1 style={styles.h1}>
          Hi, I'm <span style={styles.accent}>Prarthana</span>
        </h1>
        <p style={styles.sub}>
          CSE student turning ideas into websites. I build responsive websites with clean code and bring a creative perspective to everything I work on — because I care about how every pixel lands.
        </p>
        <div style={styles.btns}>
          <a href='#projects' style={styles.btnPrimary}>See My Work</a>
          <a href='#contact' style={styles.btnSecondary}>Get In Touch</a>
        </div>
      </motion.div>

      <RepulsionCanvas />
      <div style={styles.decoration}>
        <div style={styles.c1}></div>
        <div style={styles.c2}></div>
        <div style={styles.c3}></div>
      </div>
    </section>
  )
}

const styles = {
  section: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    padding: '8rem 4rem 4rem',
    position: 'relative',
    overflow: 'hidden',
    background: 'var(--bg)',
  },
  content: {
    maxWidth: '700px',
    zIndex: 2,
    position: 'relative',
  },
  tag: {
    color: 'var(--accent)',
    fontSize: '0.95rem',
    letterSpacing: '3px',
    textTransform: 'uppercase',
    marginBottom: '1.5rem',
  },
  h1: {
    fontSize: 'clamp(3rem, 8vw, 6rem)',
    lineHeight: 1.05,
    marginBottom: '1.5rem',
    fontFamily: 'Georgia, serif',
    color: 'var(--text)',
  },
  accent: {
    color: 'var(--accent)',
  },
  sub: {
    color: 'var(--muted)',
    fontSize: '1.1rem',
    maxWidth: '540px',
    marginBottom: '2.5rem',
    lineHeight: 1.8,
  },
  btns: {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap',
  },
  btnPrimary: {
    display: 'inline-block',
    padding: '0.9rem 2.2rem',
    background: 'var(--accent)',
    color: '#fff',
    fontSize: '0.9rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    textTransform: 'uppercase',
    transition: 'opacity 0.3s',
  },
  btnSecondary: {
    display: 'inline-block',
    padding: '0.9rem 2.2rem',
    border: '1px solid var(--accent)',
    color: 'var(--accent)',
    fontSize: '0.9rem',
    letterSpacing: '1px',
    textTransform: 'uppercase',
    transition: 'all 0.3s',
  },
  decoration: {
    position: 'absolute',
    right: 0,
    top: 0,
    width: '50%',
    height: '100%',
    zIndex: 1,
  },
  c1: {
    position: 'absolute',
    width: '500px',
    height: '500px',
    borderRadius: '50%',
    border: '1px solid #a855f720',
    top: '10%',
    right: '-100px',
  },
  c2: {
    position: 'absolute',
    width: '350px',
    height: '350px',
    borderRadius: '50%',
    border: '1px solid #a855f730',
    top: '25%',
    right: '50px',
    animation: 'rotate 20s linear infinite',
  },
  c3: {
    position: 'absolute',
    width: '200px',
    height: '200px',
    borderRadius: '50%',
    border: '1px solid #a855f740',
    background: 'radial-gradient(circle, #a855f715, transparent)',
    top: '38%',
    right: '175px',
  },
}
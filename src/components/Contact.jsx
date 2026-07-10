import { motion } from 'framer-motion'
import { useState } from 'react'
import { FiMail } from 'react-icons/fi'
import { FaLinkedinIn, FaGithub } from 'react-icons/fa'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = e => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id='contact' style={styles.section}>
      <div style={styles.dotGrid} />
      <motion.div
        style={{ position: 'relative', zIndex: 1 }}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <p style={styles.label}>04 — Contact</p>
        <h2 style={styles.h2}>Let's connect<span style={styles.dot}>.</span></h2>
        <div style={styles.grid}>
          <div>
            <p style={styles.sub}>I'm always open to new opportunities, collaborations, or just a good conversation.</p>
            <div style={styles.links}>
              <a href='mailto:prarthanabharathiraja@gmail.com' style={styles.item}>
                <span style={styles.icon}><FiMail size={18} /></span>
                <span>prarthanabharathiraja@gmail.com</span>
              </a>
              <a href='https://www.linkedin.com/in/prarthana-bharathiraja/' target='_blank' style={styles.item}>
                <span style={styles.icon}><FaLinkedinIn size={18} /></span>
                <span>linkedin.com/in/prarthana-bharathiraja</span>
              </a>
              <a href='https://github.com/Prarthana686' target='_blank' style={styles.item}>
                <span style={styles.icon}><FaGithub size={18} /></span>
                <span>github.com/Prarthana686</span>
              </a>
            </div>
          </div>
          <div>
            {sent ? (
              <motion.div
                style={styles.successBox}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <p style={{ color: '#4ade80', fontSize: '1.1rem' }}>✓ Message sent!</p>
                <p style={{ color: 'var(--muted)', marginTop: '0.5rem' }}>Thanks for reaching out. I'll get back to you soon.</p>
              </motion.div>
            ) : (
              <div style={styles.form}>
                <input
                  name='name'
                  placeholder='Your Name'
                  value={form.name}
                  onChange={handleChange}
                  style={styles.input}
                />
                <input
                  name='email'
                  placeholder='Your Email'
                  value={form.email}
                  onChange={handleChange}
                  style={styles.input}
                />
                <textarea
                  name='message'
                  placeholder='Your Message'
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  style={{ ...styles.input, resize: 'vertical' }}
                />
                <motion.button
                  onClick={handleSubmit}
                  style={styles.btn}
                  whileHover={{ background: '#9333ea' }}
                  whileTap={{ scale: 0.97 }}
                >
                  Send Message →
                </motion.button>
              </div>
            )}
          </div>
        </div>
      </motion.div>
      <footer style={styles.footer}>
        <p>Designed and built by Prarthana · 2026</p>
      </footer>
    </section>
  )
}

const styles = {
  section: {
    padding: '6rem 4rem 0',
    background: 'var(--bg)',
    position: 'relative',
    overflow: 'hidden',
  },
  dotGrid: {
    position: 'absolute',
    inset: 0,
    backgroundImage: 'radial-gradient(circle, rgba(168,85,247,0.35) 1px, transparent 1px)',
    backgroundSize: '28px 28px',
    zIndex: 0,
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
    gap: '4rem',
    alignItems: 'start',
  },
  sub: {
    color: 'var(--muted)',
    fontSize: '1rem',
    marginBottom: '2rem',
    lineHeight: 1.8,
  },
  links: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
  },
  item: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    color: 'var(--muted)',
    fontSize: '0.95rem',
    transition: 'color 0.3s',
    width: 'fit-content',
  },
  icon: {
    width: '36px',
    height: '36px',
    border: '1px solid var(--accent)',
    color: 'var(--accent)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  input: {
    padding: '0.9rem 1.2rem',
    background: 'var(--bg2)',
    border: '1px solid var(--border)',
    color: 'var(--text)',
    fontSize: '0.95rem',
    outline: 'none',
    width: '100%',
    fontFamily: 'inherit',
  },
  btn: {
    padding: '0.9rem 2rem',
    background: 'var(--accent)',
    color: '#fff',
    border: 'none',
    fontSize: '0.95rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    cursor: 'pointer',
    textAlign: 'left',
    transition: 'background 0.3s',
  },
  successBox: {
    padding: '2rem',
    border: '1px solid #4ade80',
    background: 'rgba(74,222,128,0.05)',
  },
  footer: {
    borderTop: '1px solid var(--border)',
    padding: '2rem 0',
    marginTop: '4rem',
    color: 'var(--muted)',
    fontSize: '0.85rem',
    letterSpacing: '1px',
  },
}
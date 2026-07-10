import { motion } from 'framer-motion'
import { FaHtml5, FaCss3Alt, FaReact, FaPython, FaGitAlt } from 'react-icons/fa'
import { SiJavascript, SiFramer } from 'react-icons/si'
import { MdDevices } from 'react-icons/md'

const skills = [
  { name: 'HTML', icon: FaHtml5, color: '#e34f26', level: 85 },
  { name: 'CSS', icon: FaCss3Alt, color: '#1572b6', level: 80 },
  { name: 'JavaScript', icon: SiJavascript, color: '#f7df1e', level: 70 },
  { name: 'React', icon: FaReact, color: '#61dafb', level: 70 },
  { name: 'Python', icon: FaPython, color: '#3776ab', level: 65 },
  { name: 'Git', icon: FaGitAlt, color: '#f05032', level: 75 },
  { name: 'Responsive Design', icon: MdDevices, color: '#a855f7', level: 80 },
  { name: 'Framer Motion', icon: SiFramer, color: '#ffffff', level: 60 },
]

export default function Skills() {
  return (
    <section id='skills' style={styles.section}>
      <div style={styles.dotGrid} />
      <div style={styles.inner}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p style={styles.label}>02 — Skills</p>
          <h2 style={styles.h2}>What I work with<span style={styles.dot}>.</span></h2>
        </motion.div>
        <div style={styles.grid}>
          {skills.map((skill, i) => {
            const Icon = skill.icon
            return (
              <motion.div
                key={skill.name}
                style={styles.card}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                viewport={{ once: true }}
              >
                <div style={styles.cardTop}>
                  <Icon size={32} color={skill.color} />
                  <span style={styles.name}>{skill.name}</span>
                  <span style={styles.percent}>{skill.level}%</span>
                </div>
                <div style={styles.barBg}>
                  <motion.div
                    style={{ ...styles.barFill, background: skill.color }}
                    initial={{ width: 0 }}
                    whileInView={{ width: skill.level + '%' }}
                    transition={{ duration: 1, delay: i * 0.08, ease: 'easeOut' }}
                    viewport={{ once: true }}
                  />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

const styles = {
  section: {
    padding: '6rem 0',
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
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '1.2rem',
  },
  card: {
    padding: '1.5rem',
    border: '1px solid var(--border)',
    background: 'rgba(10,10,10,0.7)',
    backdropFilter: 'blur(10px)',
  },
  cardTop: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.8rem',
    marginBottom: '1rem',
  },
  name: {
    fontSize: '0.95rem',
    letterSpacing: '1px',
    color: 'var(--text)',
    flex: 1,
  },
  percent: {
    fontSize: '0.85rem',
    color: 'var(--muted)',
  },
  barBg: {
    height: '4px',
    background: 'var(--border)',
    borderRadius: '2px',
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: '2px',
  },
}
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Preloader({ onComplete }) {
  const [show, setShow] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false)
      setTimeout(onComplete, 800)
    }, 2500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          style={styles.overlay}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            style={styles.name}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            Prarthana
          </motion.h1>
          <motion.div
            style={styles.line}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: 'easeInOut' }}
          />
          <motion.p
            style={styles.sub}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            Frontend Developer
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}  

const styles = {
  overlay: {
    position: 'fixed',
    inset: 0,
    background: '#0a0a0a',
    zIndex: 9999,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '1rem',
  },
  name: {
    fontSize: 'clamp(3rem, 10vw, 7rem)',
    color: '#a855f7',
    fontFamily: 'Georgia, serif',
    letterSpacing: '4px',
  },
  line: {
    width: '200px',
    height: '2px',
    background: '#a855f7',
    transformOrigin: 'left',
  },
  sub: {
    fontSize: '1rem',
    color: '#888',
    letterSpacing: '6px',
    textTransform: 'uppercase',
  },
}
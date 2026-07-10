import { useEffect, useRef } from 'react'

export default function GlowCursor() {
  const cursorRef = useRef(null)
  const dotRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const dot = dotRef.current
    let mouseX = 0, mouseY = 0
    let curX = 0, curY = 0

    const handleMouseMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      dot.style.left = mouseX + 'px'
      dot.style.top = mouseY + 'px'
    }

    window.addEventListener('mousemove', handleMouseMove)

    const animate = () => {
      curX += (mouseX - curX) * 0.12
      curY += (mouseY - curY) * 0.12
      cursor.style.left = curX + 'px'
      cursor.style.top = curY + 'px'
      requestAnimationFrame(animate)
    }
    animate()

    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <>
      <div ref={cursorRef} style={styles.cursor} />
      <div ref={dotRef} style={styles.dot} />
    </>
  )
}  

const styles = {
  cursor: {
    position: 'fixed',
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    border: '1px solid rgba(168,85,247,0.8)',
    pointerEvents: 'none',
    zIndex: 99999,
    transform: 'translate(-50%, -50%)',
    transition: 'border-color 0.3s',
    boxShadow: '0 0 10px rgba(168,85,247,0.3)',
  },
  dot: {
    position: 'fixed',
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    background: 'rgba(168,85,247,1)',
    pointerEvents: 'none',
    zIndex: 99999,
    transform: 'translate(-50%, -50%)',
    boxShadow: '0 0 8px rgba(168,85,247,0.8)',
  },
}
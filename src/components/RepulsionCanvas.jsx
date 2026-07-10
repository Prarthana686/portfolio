import { useEffect, useRef } from 'react'

export default function RepulsionCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let width = canvas.width = window.innerWidth
    let height = canvas.height = window.innerHeight
    let mouse = { x: -1000, y: -1000 }

    const PARTICLE_COUNT = 120
    const REPULSION_RADIUS = 120
    const REPULSION_STRENGTH = 5

    class Particle {
      constructor() {
        this.reset()
      }
      reset() {
        this.ox = Math.random() * width
        this.oy = Math.random() * height
        this.x = this.ox
        this.y = this.oy
        this.vx = 0
        this.vy = 0
      }
      update() {
        const dx = this.x - mouse.x
        const dy = this.y - mouse.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < REPULSION_RADIUS) {
          const force = (REPULSION_RADIUS - dist) / REPULSION_RADIUS
          this.vx += (dx / dist) * force * REPULSION_STRENGTH
          this.vy += (dy / dist) * force * REPULSION_STRENGTH
        }
        this.vx += (this.ox - this.x) * 0.05
        this.vy += (this.oy - this.y) * 0.05
        this.vx *= 0.85
        this.vy *= 0.85
        this.x += this.vx
        this.y += this.vy
      }
    }

    const particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle())

    const handleMouseMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    const handleMouseLeave = () => {
      mouse.x = -1000
      mouse.y = -1000
    }
    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
      particles.forEach(p => p.reset())
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseleave', handleMouseLeave)
    window.addEventListener('resize', handleResize)

    let animId
    const animate = () => {
      animId = requestAnimationFrame(animate)
      ctx.clearRect(0, 0, width, height)
      particles.forEach(p => {
        p.update()
        ctx.beginPath()
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(168, 85, 247, 0.7)'
        ctx.fill()
      })
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 150) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = 'rgba(168, 85, 247, ' + (1 - dist / 150) * 0.3 + ')'
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  )
}
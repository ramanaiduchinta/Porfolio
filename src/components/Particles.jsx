import { useRef, useEffect } from 'react'
import './Particles.css'

function Particles() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initStars()
    }

    class Star {
      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 1.5 + 0.2
        this.baseAlpha = Math.random() * 0.5 + 0.1
        this.alpha = this.baseAlpha
        this.speedX = (Math.random() - 0.5) * 0.1
        this.speedY = Math.random() * -0.1 - 0.05 // Drift upwards slightly
        this.pulseSpeed = Math.random() * 0.02 + 0.005
        this.pulse = Math.random() * Math.PI * 2
      }
      update() {
        this.x += this.speedX
        this.y += this.speedY
        this.pulse += this.pulseSpeed
        this.alpha = this.baseAlpha + Math.sin(this.pulse) * (this.baseAlpha * 0.5)

        if (this.x < 0) this.x = canvas.width
        if (this.x > canvas.width) this.x = 0
        if (this.y < 0) this.y = canvas.height
        if (this.y > canvas.height) this.y = 0
      }
      draw() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha})`
        ctx.fill()
      }
    }

    let stars = []
    function initStars() {
      stars = []
      const count = Math.min((canvas.width * canvas.height) / 8000, 150)
      for (let i = 0; i < count; i++) {
        stars.push(new Star())
      }
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      stars.forEach(s => { s.update(); s.draw() })
      animId = requestAnimationFrame(animate)
    }

    resize()
    animate()
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="particles-canvas" />
}

export default Particles

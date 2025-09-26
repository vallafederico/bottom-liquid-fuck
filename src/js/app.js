console.log("App script")

// Random Canvas Pattern Generator
class RandomCanvasPattern {
  constructor(canvas) {
    this.canvas = canvas
    this.ctx = canvas.getContext("2d")
    this.animationId = null
    this.particles = []
    this.time = 0

    this.init()
  }

  init() {
    this.resizeCanvas()
    this.createParticles()
    this.animate()

    window.addEventListener("resize", () => this.resizeCanvas())
  }

  resizeCanvas() {
    this.canvas.width = window.innerWidth
    this.canvas.height = window.innerHeight
  }

  createParticles() {
    this.particles = []
    const particleCount = Math.random() * 50 + 30

    for (let i = 0; i < particleCount; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        size: Math.random() * 20 + 5,
        color: this.getRandomColor(),
        shape: Math.random() > 0.5 ? "circle" : "square",
        rotation: 0,
        rotationSpeed: (Math.random() - 0.5) * 0.1,
        opacity: Math.random() * 0.8 + 0.2,
      })
    }
  }

  getRandomColor() {
    const colors = [
      "#FF6B6B",
      "#4ECDC4",
      "#45B7D1",
      "#96CEB4",
      "#FFEAA7",
      "#DDA0DD",
      "#98D8C8",
      "#F7DC6F",
      "#BB8FCE",
      "#85C1E9",
      "#F8C471",
      "#82E0AA",
      "#F1948A",
      "#85C1E9",
      "#D7BDE2",
    ]
    return colors[Math.floor(Math.random() * colors.length)]
  }

  drawParticle(particle) {
    this.ctx.save()
    this.ctx.globalAlpha = particle.opacity
    this.ctx.fillStyle = particle.color
    this.ctx.translate(particle.x, particle.y)
    this.ctx.rotate(particle.rotation)

    if (particle.shape === "circle") {
      this.ctx.beginPath()
      this.ctx.arc(0, 0, particle.size / 2, 0, Math.PI * 2)
      this.ctx.fill()
    } else {
      this.ctx.fillRect(
        -particle.size / 2,
        -particle.size / 2,
        particle.size,
        particle.size
      )
    }

    this.ctx.restore()
  }

  drawConnections() {
    this.ctx.strokeStyle = "rgba(255, 255, 255, 0.1)"
    this.ctx.lineWidth = 1

    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const dx = this.particles[i].x - this.particles[j].x
        const dy = this.particles[i].y - this.particles[j].y
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance < 150) {
          this.ctx.beginPath()
          this.ctx.moveTo(this.particles[i].x, this.particles[i].y)
          this.ctx.lineTo(this.particles[j].x, this.particles[j].y)
          this.ctx.stroke()
        }
      }
    }
  }

  drawRandomShapes() {
    // Draw some random background shapes
    for (let i = 0; i < 5; i++) {
      this.ctx.save()
      this.ctx.globalAlpha = 0.1
      this.ctx.fillStyle = this.getRandomColor()

      const x = Math.random() * this.canvas.width
      const y = Math.random() * this.canvas.height
      const size = Math.random() * 200 + 50

      this.ctx.beginPath()
      this.ctx.arc(x, y, size, 0, Math.PI * 2)
      this.ctx.fill()
      this.ctx.restore()
    }
  }

  updateParticles() {
    this.particles.forEach(particle => {
      particle.x += particle.vx
      particle.y += particle.vy
      particle.rotation += particle.rotationSpeed

      // Bounce off edges
      if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1
      if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1

      // Keep particles in bounds
      particle.x = Math.max(0, Math.min(this.canvas.width, particle.x))
      particle.y = Math.max(0, Math.min(this.canvas.height, particle.y))
    })
  }

  animate() {
    // Clear canvas with solid background
    this.ctx.fillStyle = "#1a1a1a"
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height)

    // Draw background shapes
    this.drawRandomShapes()

    // Draw connections
    this.drawConnections()

    // Update and draw particles
    this.updateParticles()
    this.particles.forEach(particle => this.drawParticle(particle))

    this.time += 0.01

    // Occasionally change colors
    if (Math.random() < 0.001) {
      this.particles.forEach(particle => {
        particle.color = this.getRandomColor()
      })
    }

    this.animationId = requestAnimationFrame(() => this.animate())
  }

  destroy() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId)
    }
  }
}

// Initialize the pattern when the page loads
document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.querySelector("canvas")
  if (canvas) {
    new RandomCanvasPattern(canvas)
  }
})

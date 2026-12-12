import { useEffect, useRef } from 'react'

// Configurable performance & visual settings
const DEFAULT_CONFIG = {
  maxParticlesLow: 110,
  maxParticlesHigh: 180,
  spawnRate: 2, // particles per interpolated step
  minLife: 0.4,
  maxLife: 0.85,
  maxDpr: 1.5,
  glowIntensity: 1.0,
}

// Warm editorial palette complementing #F5F5F4, #111111, and #EF4B23
const PALETTE = [
  '#EF4B23', // Vibrant Orange
  '#111111', // Deep Black
  '#269B55', // Status Green
  '#D97706', // Warm Amber
  '#DB2777', // Magenta
  '#1D4ED8', // Electric Blue
  '#777777', // Muted Grey
]

const SPRITE_SIZE = 64
const SPRITE_HALF = SPRITE_SIZE / 2

function drawFourPointStar(ctx, radius) {
  const inner = radius * 0.24
  ctx.beginPath()
  ctx.moveTo(0, -radius)
  ctx.quadraticCurveTo(inner * 0.4, -inner * 0.4, radius, 0)
  ctx.quadraticCurveTo(inner * 0.4, inner * 0.4, 0, radius)
  ctx.quadraticCurveTo(-inner * 0.4, inner * 0.4, -radius, 0)
  ctx.quadraticCurveTo(-inner * 0.4, -inner * 0.4, 0, -radius)
  ctx.closePath()
  ctx.fill()
}

/**
 * Pre-renders each (color, shape) combination once onto an offscreen canvas.
 * Eliminates per-frame shadowBlur and createRadialGradient calls.
 */
function buildSpriteCache(glowIntensity) {
  const sprites = new Array(PALETTE.length * 4)
  const baseRadius = 14

  for (let c = 0; c < PALETTE.length; c++) {
    const color = PALETTE[c]

    for (let shape = 0; shape < 4; shape++) {
      const off = document.createElement('canvas')
      off.width = SPRITE_SIZE
      off.height = SPRITE_SIZE
      const octx = off.getContext('2d')
      if (!octx) continue

      octx.translate(SPRITE_HALF, SPRITE_HALF)
      octx.shadowColor = color
      octx.shadowBlur = 12 * glowIntensity
      octx.fillStyle = color
      octx.strokeStyle = color

      if (shape === 0) {
        // Luminous circle with radial gradient
        const grad = octx.createRadialGradient(0, 0, 0, 0, 0, baseRadius)
        grad.addColorStop(0, '#FFFFFF')
        grad.addColorStop(0.35, color)
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)')
        octx.fillStyle = grad
        octx.beginPath()
        octx.arc(0, 0, baseRadius, 0, Math.PI * 2)
        octx.fill()
      } else if (shape === 1) {
        // Four-point sparkling star
        drawFourPointStar(octx, baseRadius)
        octx.fillStyle = '#FFFFFF'
        octx.beginPath()
        octx.arc(0, 0, baseRadius * 0.2, 0, Math.PI * 2)
        octx.fill()
      } else if (shape === 2) {
        // Sparkle (star + diagonal micro-rays)
        drawFourPointStar(octx, baseRadius)
        const diag = baseRadius * 0.55
        octx.beginPath()
        octx.moveTo(-diag, -diag)
        octx.lineTo(diag, diag)
        octx.moveTo(diag, -diag)
        octx.lineTo(-diag, diag)
        octx.lineWidth = 1.8
        octx.stroke()
        octx.fillStyle = '#FFFFFF'
        octx.beginPath()
        octx.arc(0, 0, baseRadius * 0.18, 0, Math.PI * 2)
        octx.fill()
      } else {
        // Tiny glowing dot
        octx.beginPath()
        octx.arc(0, 0, baseRadius * 0.55, 0, Math.PI * 2)
        octx.fill()
      }

      sprites[c * 4 + shape] = off
    }
  }

  return sprites
}

export default function ParticleCursor({ config = DEFAULT_CONFIG }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const coarsePointer = window.matchMedia('(pointer: coarse)')
    if (reducedMotion.matches || coarsePointer.matches) return

    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    const cores = navigator.hardwareConcurrency || 4
    const maxParticles =
      cores <= 4 ? config.maxParticlesLow : config.maxParticlesHigh

    const sprites = buildSpriteCache(config.glowIntensity)

    // Pre-allocated particle pool (zero GC)
    const pool = Array.from({ length: maxParticles }, () => ({
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      age: 0,
      life: 1,
      scaleBase: 0.5,
      opacity: 1,
      rotation: 0,
      vr: 0,
      spriteIndex: 0,
      rotates: false,
    }))

    let writeIndex = 0
    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, config.maxDpr)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, config.maxDpr)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()

    const spawnParticle = (x, y, vx, vy, isNearCursor) => {
      const p = pool[writeIndex]
      writeIndex = (writeIndex + 1) % maxParticles

      const angle = Math.random() * Math.PI * 2
      const scatterRadius = isNearCursor
        ? Math.random() * 12
        : 5 + Math.random() * 20
      const scatterSpeed = 16 + Math.random() * 48

      const roll = Math.random()
      let shape = 0
      let scaleBase = 0.45 + Math.random() * 0.4

      if (roll < 0.28) {
        shape = 3 // Tiny glowing dot
        scaleBase = 0.25 + Math.random() * 0.25
      } else if (roll < 0.56) {
        shape = 0 // Luminous circle
        scaleBase = 0.4 + Math.random() * 0.45
      } else if (roll < 0.84) {
        shape = 1 // Four-point star
        const isHero = Math.random() > 0.8
        scaleBase = isHero
          ? 0.95 + Math.random() * 0.45
          : 0.5 + Math.random() * 0.4
      } else {
        shape = 2 // Sparkle
        scaleBase = 0.55 + Math.random() * 0.45
      }

      const colorIdx = Math.floor(Math.random() * PALETTE.length)

      p.active = true
      p.x = x + Math.cos(angle) * scatterRadius
      p.y = y + Math.sin(angle) * scatterRadius
      p.vx = vx * 0.16 + Math.cos(angle) * scatterSpeed
      p.vy = vy * 0.16 + Math.sin(angle) * scatterSpeed
      p.age = 0
      p.life =
        config.minLife + Math.random() * (config.maxLife - config.minLife)
      p.scaleBase = scaleBase
      p.opacity = 0.75 + Math.random() * 0.25
      p.rotation = Math.random() * Math.PI
      p.vr = (Math.random() - 0.5) * 2.0
      p.spriteIndex = colorIdx * 4 + shape
      p.rotates = shape === 1 || shape === 2
    }

    let rafId = null
    let lastTime = performance.now()
    let hasPointer = false
    let prevX = 0
    let prevY = 0

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)
      ctx.globalCompositeOperation = 'source-over'

      const damping = Math.pow(0.08, dt)
      let anyActive = false

      for (let i = 0; i < maxParticles; i++) {
        const p = pool[i]
        if (!p.active) continue

        p.age += dt
        if (p.age >= p.life) {
          p.active = false
          continue
        }

        anyActive = true
        const progress = p.age / p.life
        const alpha = p.opacity * (1 - progress) * (1 - progress)
        const scale = p.scaleBase * (1 - progress * 0.65)

        p.vx *= damping
        p.vy *= damping
        p.x += p.vx * dt + Math.sin(p.age * 5 + i) * 5 * dt
        p.y += p.vy * dt - 10 * dt

        const sprite = sprites[p.spriteIndex]
        if (!sprite) continue

        ctx.globalAlpha = alpha

        if (p.rotates) {
          p.rotation += p.vr * dt
          const cos = Math.cos(p.rotation) * scale * dpr
          const sin = Math.sin(p.rotation) * scale * dpr
          ctx.setTransform(cos, sin, -sin, cos, p.x * dpr, p.y * dpr)
          ctx.drawImage(sprite, -SPRITE_HALF, -SPRITE_HALF)
        } else {
          const drawSize = SPRITE_SIZE * scale
          const half = drawSize * 0.5
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
          ctx.drawImage(sprite, p.x - half, p.y - half, drawSize, drawSize)
        }
      }

      if (anyActive) {
        rafId = requestAnimationFrame(tick)
      } else {
        rafId = null
      }
    }

    const startLoop = () => {
      if (rafId === null) {
        lastTime = performance.now()
        rafId = requestAnimationFrame(tick)
      }
    }

    const handlePointerMove = (event) => {
      const x = event.clientX
      const y = event.clientY

      if (!hasPointer) {
        hasPointer = true
        prevX = x
        prevY = y
        for (let i = 0; i < 4; i++) {
          spawnParticle(x, y, 0, 0, true)
        }
        startLoop()
        return
      }

      const dx = x - prevX
      const dy = y - prevY
      const dist = Math.hypot(dx, dy)

      const steps = Math.min(Math.max(1, Math.floor(dist / 10)), 6)
      const vx = dx * 7
      const vy = dy * 7

      for (let s = 1; s <= steps; s++) {
        const t = (s - 0.5 + Math.random()) / steps
        const ix = prevX + dx * Math.min(1, Math.max(0, t))
        const iy = prevY + dy * Math.min(1, Math.max(0, t))
        const count = s === steps ? config.spawnRate : 1
        for (let k = 0; k < count; k++) {
          spawnParticle(ix, iy, vx, vy, s === steps)
        }
      }

      prevX = x
      prevY = y
      startLoop()
    }

    const handlePointerLeave = () => {
      hasPointer = false
    }

    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerleave', handlePointerLeave, { passive: true })

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [config])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50"
    />
  )
}

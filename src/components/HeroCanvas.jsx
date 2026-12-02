import { useEffect, useRef } from 'react'

export default function HeroCanvas({ active = true, pointerRef, theme = 'light' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const isDark = theme === 'dark'
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let dpr = 1
    let rafId = 0
    let inView = true
    let time = 1.6

    // Smoothed pointer state (normalized 0..1)
    const smoothPtr = { x: 0.54, y: 0.46, vx: 0, vy: 0 }

    // 4 painterly ink-stream ribbons adapting cleanly between Light paper & Dark obsidian night
    const ribbons = isDark
      ? [
          { baseY: 0.42, amp: 0.14, freq: 1.5, speed: 0.34, phase: 0.4, thickness: 56, color: 'rgba(243, 242, 238, 0.10)', blur: 18 },
          { baseY: 0.50, amp: 0.17, freq: 1.2, speed: 0.27, phase: 2.1, thickness: 38, color: 'rgba(232, 214, 178, 0.15)', blur: 10 },
          { baseY: 0.46, amp: 0.12, freq: 1.9, speed: 0.42, phase: 4.0, thickness: 22, color: 'rgba(255, 70, 31, 0.24)', blur: 14 },
          { baseY: 0.55, amp: 0.15, freq: 1.35, speed: 0.22, phase: 5.2, thickness: 14, color: 'rgba(243, 242, 238, 0.20)', blur: 4 },
        ]
      : [
          { baseY: 0.42, amp: 0.14, freq: 1.5, speed: 0.34, phase: 0.4, thickness: 56, color: 'rgba(17, 17, 16, 0.14)', blur: 18 },
          { baseY: 0.50, amp: 0.17, freq: 1.2, speed: 0.27, phase: 2.1, thickness: 38, color: 'rgba(17, 17, 16, 0.22)', blur: 10 },
          { baseY: 0.46, amp: 0.12, freq: 1.9, speed: 0.42, phase: 4.0, thickness: 22, color: 'rgba(224, 62, 26, 0.18)', blur: 14 },
          { baseY: 0.55, amp: 0.15, freq: 1.35, speed: 0.22, phase: 5.2, thickness: 14, color: 'rgba(17, 17, 16, 0.28)', blur: 4 },
        ]

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const drawFrame = (t) => {
      ctx.clearRect(0, 0, width, height)

      // Interpolate pointer smoothly
      const target = pointerRef?.current || { x: 0.54, y: 0.46, inside: false }
      const tx = target.inside ? target.x : 0.52 + Math.sin(t * 0.45) * 0.14
      const ty = target.inside ? target.y : 0.47 + Math.cos(t * 0.35) * 0.08
      smoothPtr.vx = (tx - smoothPtr.x) * 0.075
      smoothPtr.vy = (ty - smoothPtr.y) * 0.075
      smoothPtr.x += smoothPtr.vx
      smoothPtr.y += smoothPtr.vy

      const px = smoothPtr.x * width
      const py = smoothPtr.y * height

      // Subtle localized atmospheric bloom around smoothed pointer
      const bloomRadius = Math.min(width, height) * 0.34
      const bloom = ctx.createRadialGradient(px, py, 0, px, py, bloomRadius)
      if (isDark) {
        bloom.addColorStop(0, 'rgba(255, 70, 31, 0.13)')
        bloom.addColorStop(0.45, 'rgba(243, 242, 238, 0.05)')
        bloom.addColorStop(1, 'rgba(243, 242, 238, 0)')
      } else {
        bloom.addColorStop(0, 'rgba(224, 62, 26, 0.09)')
        bloom.addColorStop(0.45, 'rgba(17, 17, 16, 0.045)')
        bloom.addColorStop(1, 'rgba(17, 17, 16, 0)')
      }
      ctx.fillStyle = bloom
      ctx.fillRect(0, 0, width, height)

      // Draw flowing ink ribbons that bend organically around the pointer
      const steps = 42
      for (const r of ribbons) {
        ctx.save()
        ctx.beginPath()
        ctx.filter = `blur(${r.blur}px)`
        ctx.strokeStyle = r.color
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'
        ctx.lineWidth = Math.max(8, (r.thickness / 1440) * Math.max(width, 760))

        for (let i = 0; i <= steps; i++) {
          const u = i / steps
          const x = -width * 0.08 + u * width * 1.16

          const wave1 = Math.sin(u * Math.PI * r.freq + t * r.speed + r.phase) * height * r.amp
          const wave2 = Math.cos(u * Math.PI * (r.freq * 1.7) - t * r.speed * 0.8 + r.phase) * height * (r.amp * 0.38)
          let y = height * r.baseY + wave1 + wave2

          // Pointer magnetic swirl displacement
          const dx = x - px
          const dy = y - py
          const dist = Math.hypot(dx, dy)
          const influence = Math.max(0, 1 - dist / (Math.min(width, height) * 0.48))
          if (influence > 0) {
            const ease = influence * influence * (3 - 2 * influence)
            y += (py - y) * ease * 0.42 + Math.sin(dist * 0.015 - t * 2) * ease * 18
          }

          if (i === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }

        ctx.stroke()
        ctx.restore()
      }
    }

    resize()
    drawFrame(time)

    const onResize = () => {
      resize()
      drawFrame(time)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
      },
      { threshold: 0.01 },
    )
    observer.observe(canvas)

    const onVisChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId)
      } else if (active && !reducedMotion) {
        rafId = requestAnimationFrame(loop)
      }
    }

    let last = performance.now()
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (inView && active && !reducedMotion && !document.hidden) {
        time += dt
        drawFrame(time)
      }
      if (active && !reducedMotion) {
        rafId = requestAnimationFrame(loop)
      }
    }

    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisChange)

    if (active && !reducedMotion) {
      rafId = requestAnimationFrame(loop)
    }

    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisChange)
    }
  }, [active, pointerRef, theme])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}
